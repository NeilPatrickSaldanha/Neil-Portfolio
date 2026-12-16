import { useEffect, useState } from 'react';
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

  // Underline whichever section is in the middle of the screen.
  useEffect(() => {
    if (pathname !== '/') return undefined;
    const ids = site.nav.map((n) => n.href);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => { const el = document.querySelector(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className={`nav ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner wrap">
        {/* From another page this goes home; on the home page it glides back up to the hero. */}
        <SectionLink hash="#top" className="nav__logo" onClick={() => setOpen(false)}>
          <img src="/images/nps-logo.webp" alt="" width="191" height="96" />
          <span className="sr-only">{site.name}</span>
        </SectionLink>

        <nav className="nav__links" aria-label="Sections">
          {site.nav.map((item) => (
            <SectionLink
              key={item.href}
              hash={item.href}
              className={pathname === '/' && active === item.href ? 'is-active' : ''}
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
