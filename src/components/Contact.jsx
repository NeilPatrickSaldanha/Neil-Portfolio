import { useRef, useState } from 'react';
import { contact } from '../data/content';
import Accent from '../lib/Accent';
import { Arrow, socialIcon } from '../lib/icons';
import { gsap, useGsap } from '../lib/motion';
import './Contact.css';

// What each field accepts. Anything else is dropped as it's typed or pasted, with a short hint,
// and every field is checked again before the form sends.
const EMAIL = /^[A-Za-z0-9](?:[A-Za-z0-9._+-]*[A-Za-z0-9_+-])?@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;
const FIELDS = {
  name: {
    allowed: /[^\p{L}\p{M} .'’-]/gu, max: 60,
    valid: (v) => /^\p{L}[\p{L}\p{M} .'’-]*$/u.test(v) && (v.match(/\p{L}/gu) || []).length >= 2 && !/\.\.|--|''/.test(v),
    hint: 'Names can use letters, spaces, hyphens and apostrophes.',
    error: 'Please enter your name, using letters only.',
  },
  email: {
    allowed: /[^A-Za-z0-9._+@-]/g, max: 254, // the characters every email provider accepts
    valid: (v) => EMAIL.test(v) && !/\.\./.test(v),
    hint: 'Emails can only use letters, numbers and . _ + - @',
    error: 'Please enter a valid email, like name@example.com.',
  },
  subject: {
    allowed: /[^\p{L}\p{M}\p{N} .,!?'’&()/:#-]/gu, max: 120,
    valid: (v) => (v.match(/[\p{L}\p{N}]/gu) || []).length >= 2,
    hint: 'Subjects can use letters, numbers and basic punctuation.',
    error: 'Please add a short subject.',
  },
  message: {
    allowed: null, max: 3000, // anything goes in the message
    valid: (v) => v.length > 0,
    hint: '',
    error: 'Please write a message.',
  },
};
const clean = (name, v) => {
  let out = FIELDS[name].allowed ? v.replace(FIELDS[name].allowed, '') : v;
  if (name === 'email') {
    out = out.replace(/@/g, (m, i) => (i === out.indexOf('@') ? m : '')); // only one @
    let [user, domain] = out.split('@');
    user = user.replace(/^[._+-]+/, '').replace(/([._+-])[._+-]+/g, '$1'); // starts with a letter or number, no symbols in a row
    if (domain !== undefined) {
      user = user.replace(/[._+-]+$/, ''); // no symbol right before the @
      domain = domain.replace(/[_+]/g, '').replace(/^[.-]+/, '').replace(/([.-])[.-]+/g, '$1'); // domain: letters, numbers, dots, hyphens
    }
    out = domain === undefined ? user : `${user}@${domain}`;
  }
  if (name !== 'message') out = out.replace(/ {2,}/g, ' ').replace(/^ +/, ''); // no double or leading spaces
  return out.slice(0, FIELDS[name].max);
};

export default function Contact() {
  const scope = useRef(null);
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const blank = { name: '', email: '', subject: '', message: '' };
  const [values, setValues] = useState(blank);
  const [hints, setHints] = useState({}); // field -> true while showing "that character isn't allowed"
  const [errors, setErrors] = useState({}); // field -> true once a check has failed
  const hintTimers = useRef({});

  const change = (name) => (e) => {
    const raw = e.target.value;
    const next = clean(name, raw);
    setValues((v) => ({ ...v, [name]: next }));
    if (next !== raw && raw.length <= FIELDS[name].max) { // something was blocked: explain briefly
      setHints((h) => ({ ...h, [name]: true }));
      clearTimeout(hintTimers.current[name]);
      hintTimers.current[name] = setTimeout(() => setHints((h) => ({ ...h, [name]: false })), 2600);
    }
    if (errors[name] && FIELDS[name].valid(next.trim())) setErrors((er) => ({ ...er, [name]: false }));
    if (state === 'sent' || state === 'error') setState('idle'); // starting a new message clears the old status
  };
  const blur = (name) => () => {
    const v = values[name].trim();
    if (v && !FIELDS[name].valid(v)) setErrors((er) => ({ ...er, [name]: true }));
  };
  const f = contact.form;

  useGsap(scope, (root) => {
    // The call to action simply fades in (it used to rise letter by letter, which briefly overlapped the form box).
    gsap.from('.contact__cta-title', {
      autoAlpha: 0, duration: 1.2, ease: 'power2.out',
      scrollTrigger: { trigger: '.contact__cta', start: 'top 75%', once: true },
    });
    gsap.from('.contact__panel > *', {
      y: 40, autoAlpha: 0, duration: 1, stagger: 0.1, ease: 'expo.out',
      scrollTrigger: { trigger: '.contact__panel', start: 'top 80%', once: true },
    });
  });

  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]));
    const bad = Object.keys(FIELDS).filter((k) => !FIELDS[k].valid(data[k]));
    if (bad.length) {
      setErrors(Object.fromEntries(bad.map((k) => [k, true])));
      setState('idle');
      e.currentTarget.querySelector(`[name="${bad[0]}"]`)?.focus();
      return;
    }
    setState('sending');
    try {
      const res = await fetch(f.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Form submission failed');
      setValues(blank);
      setErrors({});
      setState('sent');
    } catch {
      setState('error');
    }
  };

  return (
    <section className="contact" id="contact" ref={scope}>
      <div className="contact__cta">
        <div className="wrap contact__cta-inner">
          <Accent as="h2" className="contact__cta-title" text={contact.ctaHeadline} />
          {contact.availability && <p className="contact__avail">{contact.availability}</p>}
        </div>
      </div>

      <div className="contact__main">
        <div className="wrap"><div className="contact__panel">
          <div className="contact__details">
            <h3>{contact.heading}</h3>
            <dl>
              <dt className="label">Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
              <dt className="label">Phone</dt><dd><a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>{contact.phone}</a></dd>
              <dt className="label">Location</dt><dd>{contact.location}</dd>
            </dl>
            <p className="label">{contact.socialsHeading}</p>
            <div className="contact__socials">
              {contact.socials.map(({ label, href }) => {
                const Icon = socialIcon[label];
                return (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon /></a>
                );
              })}
            </div>
          </div>

          <form className="contact__form" onSubmit={submit} noValidate>
            {[['name', f.name, 'text'], ['email', f.email, 'email'], ['subject', f.subject, 'text'], ['message', f.message]].map(([name, label, type]) => {
              const note = errors[name] ? FIELDS[name].error : hints[name] ? FIELDS[name].hint : '';
              const props = {
                name, id: `contact-${name}`, value: values[name], onChange: change(name), onBlur: blur(name),
                maxLength: FIELDS[name].max, required: true,
                'aria-invalid': errors[name] || undefined, 'aria-describedby': `contact-${name}-note`,
              };
              return (
                <label key={name} className="field">
                  <span>{label}</span>
                  {name === 'message'
                    ? <textarea {...props} rows="5" />
                    : <input {...props} type={type} inputMode={name === 'email' ? 'email' : undefined}
                        autoComplete={name === 'subject' ? 'off' : name} spellCheck={name === 'subject' ? undefined : false}
                        autoCapitalize={name === 'email' ? 'off' : name === 'name' ? 'words' : undefined} />}
                  <small id={`contact-${name}-note`} className={`field__note ${errors[name] ? 'is-error' : ''}`} aria-live="polite">{note}</small>
                </label>
              );
            })}
            <button className="btn" type="submit" disabled={state === 'sending'}>
              {state === 'sending' ? f.sending : f.send} <Arrow dir="right" />
            </button>
            <p className="contact__status" role="status">
              {state === 'sent' && f.success}
              {state === 'error' && f.error}
            </p>
          </form>
        </div></div>
      </div>
    </section>
  );
}
