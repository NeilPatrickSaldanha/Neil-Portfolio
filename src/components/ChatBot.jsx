import { useEffect, useRef, useState } from 'react';
import { chatbot } from '../data/content';
import { Arrow, Chat, Close } from '../lib/icons';
import { reply } from '../lib/chatBrain';
import { Link } from 'react-router-dom';
import './ChatBot.css';

// Turns links and email addresses in a reply into real links. Links to this site open in place
// (closing the chat so the page shows); everything else opens in a new tab. Shown without "https://www." to stay short.
const LINKS = /(https?:\/\/[^\s]+|www\.[^\s]+|[\w.+-]+@[\w-]+\.[\w.]+)/g;
const SITE = /^https?:\/\/(www\.)?neilpatricksaldanha\.xyz/i;
function linkify(text, onSiteLink) {
  return text.split(LINKS).map((part, i) => {
    if (i % 2 === 0) return part;
    const trail = part.match(/[.,!?)]+$/)?.[0] || '';
    const raw = trail ? part.slice(0, -trail.length) : part;
    const label = raw.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
    let link;
    if (raw.includes('@') && !raw.startsWith('http')) link = <a href={`mailto:${raw}`}>{raw}</a>;
    else if (SITE.test(raw)) link = <Link to={raw.replace(SITE, '') || '/'} onClick={onSiteLink}>{label}</Link>;
    else link = <a href={raw.startsWith('http') ? raw : `https://${raw}`} target="_blank" rel="noreferrer">{label}</a>;
    return <span key={i}>{link}{trail}</span>;
  });
}

export default function ChatBot({ open, setOpen }) {
  const [messages, setMessages] = useState([{ role: 'assistant', text: chatbot.greeting }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [tip, setTip] = useState(0);
  const [quiet, setQuiet] = useState(false);
  const end = useRef(null);
  const field = useRef(null);
  const root = useRef(null);

  // The label rotates through a few lines; starts on a random one (after hydration, so server and client agree).
  useEffect(() => {
    const n = chatbot.prompts.length;
    setTip(Math.floor(Math.random() * n));
    const id = setInterval(() => setTip((t) => (t + 1) % n), 7000);
    return () => clearInterval(id);
  }, []);

  // Near the bottom of the page the button rises with the footer instead of covering it.
  useEffect(() => {
    const foot = document.querySelector('.footer');
    if (!foot) return undefined;
    let raf = 0;
    const place = () => {
      raf = 0;
      const overlap = Math.max(0, window.innerHeight - foot.getBoundingClientRect().top);
      root.current?.style.setProperty('--lift', `${-overlap}px`);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(place); };
    place();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); cancelAnimationFrame(raf); };
  }, []);

  // On phones the label covers part of the page, so it steps aside while the contact form or a project's
  // previous/next links are on screen, or while someone is typing in a field outside the chat. The button stays.
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 600px)');
    let typing = false;
    let raf = 0;
    const update = () => {
      raf = 0;
      const busy = [...document.querySelectorAll('.contact__panel, .pp__next')].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < window.innerHeight && r.bottom > 0;
      });
      setQuiet(phone.matches && (busy || typing));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    const isField = (t) => t instanceof HTMLElement && t.matches('input, textarea, select') && !root.current?.contains(t);
    const focusIn = (e) => { if (isField(e.target)) { typing = true; update(); } };
    const focusOut = (e) => { if (isField(e.target)) { typing = false; update(); } };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    document.addEventListener('focusin', focusIn);
    document.addEventListener('focusout', focusOut);
    phone.addEventListener('change', queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      document.removeEventListener('focusin', focusIn);
      document.removeEventListener('focusout', focusOut);
      phone.removeEventListener('change', queue);
    };
  }, []);

  // Keep the newest message in view without scrolling the page itself.
  useEffect(() => { const box = end.current; if (box) box.scrollTop = box.scrollHeight; }, [messages, busy]);
  useEffect(() => { if (open) field.current?.focus(); }, [open]);

  const send = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const history = messages.slice(1).map((m) => ({ role: m.role, content: m.text })); // skip the canned greeting
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setBusy(true);
    // Common questions and guardrails are handled right here, with no network call.
    // Only questions the local answers can't cover go to the AI.
    const local = reply(text);
    if (local) {
      await new Promise((r) => setTimeout(r, 350 + Math.min(local.text.length * 2, 600))); // a short, natural pause
      setMessages((m) => [...m, { role: 'assistant', text: local.text }]);
      setBusy(false);
      return;
    }
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chatInput: text, conversationHistory: history }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMessages((m) => [...m, { role: 'assistant', text: data.text || chatbot.fallback }]);
    } catch {
      setMessages((m) => [...m, { role: 'assistant', text: chatbot.error }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div ref={root} className={`chat ${open ? 'chat--open' : ''}`}>
      <section className="chat__panel" aria-label={chatbot.title} aria-hidden={!open}>
        <header className="chat__head">
          <div>
            <p className="chat__title">{chatbot.title}</p>
            <p className="chat__status">{chatbot.status}</p>
          </div>
          <button type="button" className="chat__icon" onClick={() => setOpen(false)} aria-label="Close chat" tabIndex={open ? 0 : -1}><Close /></button>
        </header>
        <div className="chat__messages" ref={end}>
          {messages.map((m, i) => <p key={i} className={`chat__msg chat__msg--${m.role}`}>{m.role === 'assistant' ? linkify(m.text, () => setOpen(false)) : m.text}</p>)}
          {busy && <p className="chat__msg chat__msg--assistant chat__typing" role="status"><span /><span /><span /><span className="sr-only">Typing</span></p>}
        </div>
        <form className="chat__form" onSubmit={send}>
          <input ref={field} value={input} onChange={(e) => setInput(e.target.value)} placeholder={chatbot.placeholder} aria-label={chatbot.placeholder} maxLength={1000} tabIndex={open ? 0 : -1} />
          <button type="submit" className="chat__send" disabled={busy || !input.trim()} aria-label="Send" tabIndex={open ? 0 : -1}><Arrow dir="right" /></button>
        </form>
      </section>

      {!open && (
        <button type="button" className={`chat__prompt ${quiet ? 'is-quiet' : ''}`} onClick={() => setOpen(true)} tabIndex={quiet ? -1 : 0} aria-hidden={quiet}>
          <span className="chat__prompt-text" key={tip}>
            <strong>{chatbot.prompts[tip].title}</strong>
            <span>{chatbot.prompts[tip].sub}</span>
          </span>
        </button>
      )}
      <button type="button" className="chat__launcher" onClick={() => setOpen(!open)} aria-label={open ? 'Close chat' : `Open ${chatbot.title}`} aria-expanded={open}>
        {open ? <Close /> : <Chat />}
      </button>
    </div>
  );
}
