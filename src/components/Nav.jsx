import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { site } from '../data/content';
import SectionLink from '../lib/SectionLink';
import Magnetic from '../lib/Magnetic';
import { Arrow } from '../lib/icons';
import './Nav.css';

export default function Nav() {
  const { pathname } = useLocation();
  const [active, setActive] = useState('#top');
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const [pills, setPills] = useState({ active: { x: 0, w: 0, on: false }, hover: { x: 0, w: 0, on: false } });
  const linksRef = useRef(null);
  // On a project page, Projects stays marked.
  const current = pathname === '/' ? active : pathname.startsWith('/projects/') ? '#projects' : null;

  // Mark the section you're reading: the one that most recently started above the middle of the screen.
  // Worked out from the page itself on every scroll, so overlapping sections or a big jump can't leave it stale.
  // During a nav glide the target is marked straight away and the sections passed on the way are ignored.
  useEffect(() => {
    if (pathname !== '/') return undefined;
    const ids = site.nav.map((n) => n.href);
    let gliding = false;
    let raf = 0;
    const sync = () => {
      raf = 0;
      if (gliding) return;
      const line = window.innerHeight * 0.475;
      let here = null;
      let best = -Infinity;
      ids.forEach((id) => {
        const top = document.querySelector(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && top > best) { best = top; here = id; }
      });
      if (here) setActive(here);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(sync); };
    const onStart = (e) => { gliding = true; if (ids.includes(e.detail)) setActive(e.detail); };
    const onEnd = (e) => { gliding = false; if (e.detail?.cut) sync(); }; // cut short: mark where the page stopped
    sync();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    window.addEventListener('glidestart', onStart);
    window.addEventListener('glideend', onEnd);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      window.removeEventListener('glidestart', onStart);
      window.removeEventListener('glideend', onEnd);
    };
  }, [pathname]);

  useEffect(() => { setOpen(false); }, [pathname]);

  // A solid pill marks the section you're on; a softer one glides to whichever link you hover.
  useEffect(() => {
    const measure = (href, prev) => {
      const el = href && linksRef.current?.querySelector(`[data-href="${href}"]`);
      return el ? { x: el.offsetLeft, w: el.offsetWidth, on: true } : { ...prev, on: false };
    };
    const place = () => setPills((p) => ({ active: measure(current, p.active), hover: measure(hover, p.hover) }));
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [current, hover]);

  return (
    <header className={`nav ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner wrap">
        {/* From another page this goes home; on the home page it glides back up to the hero. */}
        <SectionLink hash="#top" className="nav__logo" onClick={() => setOpen(false)}>
          <img src="/images/nps-logo.webp" alt="" width="191" height="96" />
          <span className="sr-only">{site.name}</span>
        </SectionLink>

        <nav className="nav__links" aria-label="Sections" ref={linksRef} onMouseLeave={() => setHover(null)}>
          {['hover', 'active'].map((k) => (
            <span
              key={k}
              className={`nav__pill nav__pill--${k} ${pills[k].on ? 'is-on' : ''}`}
              style={{ transform: `translateX(${pills[k].x}px)`, width: pills[k].w }}
              aria-hidden="true"
            />
          ))}
          {site.nav.map((item) => (
            <SectionLink
              key={item.href}
              hash={item.href}
              data-href={item.href}
              onMouseEnter={() => setHover(item.href)}
              onFocus={() => setHover(item.href)}
              onBlur={() => setHover(null)}
              className={current === item.href ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </SectionLink>
          ))}
        </nav>

        <Magnetic>
          <SectionLink hash="#contact" className="btn btn--sm nav__cta">
            {site.navButton} <Arrow dir="right" />
          </SectionLink>
        </Magnetic>

        <button className="nav__toggle" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
