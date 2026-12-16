import { useRef, useState } from 'react';
import { contact } from '../data/content';
import Accent from '../lib/Accent';
import { Arrow, socialIcon } from '../lib/icons';
import { gsap, SplitText, useGsap } from '../lib/motion';
import './Contact.css';

export default function Contact() {
  const scope = useRef(null);
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const f = contact.form;

  useGsap(scope, (root) => {
    // The call to action stretches open as it scrolls in.
    const split = SplitText.create(root.querySelector('.contact__cta-title'), { type: 'words,chars', mask: 'lines' } /* words keep letters of one word together */);
    gsap.set(split.masks, { paddingBottom: '0.18em', marginBottom: '-0.18em' }); // keep descenders (g, y, p) visible
    gsap.from(split.chars, {
      yPercent: 100, rotateX: -80, transformOrigin: '50% 100%', stagger: 0.015, ease: 'expo.out', duration: 1.2,
      scrollTrigger: { trigger: '.contact__cta', start: 'top 75%', once: true },
    });
    gsap.from('.contact__panel > *', {
      y: 40, autoAlpha: 0, duration: 1, stagger: 0.1, ease: 'expo.out',
      scrollTrigger: { trigger: '.contact__panel', start: 'top 80%', once: true },
    });
  });

  const submit = async (e) => {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch(f.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      if (!res.ok) throw new Error('Form submission failed');
      e.target.reset();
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

          <form className="contact__form" onSubmit={submit}>
            {[['name', f.name, 'text'], ['email', f.email, 'email'], ['subject', f.subject, 'text']].map(([name, label, type]) => (
              <label key={name} className="field">
                <span>{label}</span>
                <input name={name} type={type} required autoComplete={name === 'subject' ? 'off' : name} />
              </label>
            ))}
            <label className="field">
              <span>{f.message}</span>
              <textarea name="message" rows="5" required />
            </label>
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
