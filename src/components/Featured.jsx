import { useRef } from 'react';
import VeilLink from '../lib/VeilLink';
import { projects, projectsSection } from '../data/content';
import Accent from '../lib/Accent';
import ProjectArt from './ProjectArt';
import { Arrow } from '../lib/icons';
import { gsap, ScrollTrigger, revealLines, reducedMotion, scrub, useIsoLayoutEffect } from '../lib/motion';
import './Featured.css';

const featured = projects.filter((p) => p.featured);

export default function Featured() {
  const scope = useRef(null);

  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root || reducedMotion()) return undefined;
    const mm = gsap.matchMedia(root);
    const track = root.querySelector('.featured__track');
    const viewport = root.querySelector('.featured__viewport');
    // How far the track must travel for the last card to sit fully on screen (the viewport's left padding is not usable width).
    const distance = () => {
      const padLeft = parseFloat(getComputedStyle(viewport).paddingLeft);
      return Math.max(0, track.scrollWidth - (viewport.clientWidth - padLeft));
    };
    // Vertical scrolling slides the cards sideways until the last card is fully in view, then holds there for a
    // while (HOLD) so the last project gets a proper look before the page moves on.
    const HOLD = 0.5; // extra scroll on the last card, as a share of the slide's own scroll length
    const travel = () => distance() * 1.3 * (1 + HOLD); // 1.3: a little extra so the slide feels unhurried

    // Phones: one finger-length of scroll per card's worth of slide, and only a short hold at the end.
    const PHONE_HOLD = 0.15;
    const phoneTravel = () => distance() * (1 + PHONE_HOLD);
    // Browsers that can tie an animation to the scroll position themselves (Safari 26+, Chrome) move the cards
    // off the main thread, in step with the finger. Older ones fall back to GSAP moving them from scroll events.
    const cssTimeline = typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');

    // Phones and tablets: scrolling down slides the cards sideways, held in place with native CSS sticky instead
    // of pinning. The heading and cards stick just under the nav while an empty runway (--travel tall) scrolls
    // past underneath; that runway's scroll slides the cards.
    mm.add('(max-width: 900px)', () => {
      revealLines(root.querySelector('.featured__title'));
      root.classList.add('is-sticky-slide');
      if (cssTimeline) root.classList.add('is-css-slide');
      const setTravel = () => root.style.setProperty('--travel', `${phoneTravel()}px`);
      setTravel();
      ScrollTrigger.addEventListener('refreshInit', setTravel);
      // The CSS animation runs between these two page scroll positions, measured on every layout refresh.
      const setRange = (self) => {
        root.style.setProperty('--slide-from', `${self.start}px`);
        root.style.setProperty('--slide-to', `${self.start + distance()}px`);
        root.style.setProperty('--slide-x', `${-distance()}px`);
      };
      const trigger = { trigger: root, start: 'top 72px', end: () => `+=${phoneTravel()}`, invalidateOnRefresh: true };
      const st = cssTimeline
        ? ScrollTrigger.create({ ...trigger, onRefresh: setRange })
        : gsap.timeline({ scrollTrigger: { ...trigger, scrub: scrub(0.3) } })
          .to(track, { x: () => -distance(), ease: 'none', duration: 1 })
          .to({}, { duration: PHONE_HOLD }).scrollTrigger;
      if (cssTimeline) setRange(st);

      // Sideways swipes over the cards. On their own they would only scroll the page by the finger's small
      // up-and-down wobble, which nudges the cards back and forth (a shake). Instead a mostly sideways swipe
      // moves the cards with the finger (one pixel of slide is one pixel of page scroll) and glides on release.
      let sx = 0, sy = 0, lx = 0, lt = 0, v = 0, axis = null;
      const start = (e) => {
        const t = e.touches[0];
        sx = lx = t.clientX; sy = t.clientY; lt = e.timeStamp; v = 0; axis = null;
        gsap.killTweensOf(window, 'scrollTo');
      };
      const move = (e) => {
        const t = e.touches[0];
        if (!axis) {
          const ax = Math.abs(t.clientX - sx), ay = Math.abs(t.clientY - sy);
          if (ax < 6 && ay < 6) return;
          axis = ax > ay && st.isActive ? 'x' : 'y';
        }
        if (axis !== 'x') return;
        e.preventDefault();
        const dx = t.clientX - lx, dt = Math.max(1, e.timeStamp - lt);
        v = 0.8 * (dx / dt) + 0.2 * v;
        lx = t.clientX; lt = e.timeStamp;
        window.scrollBy(0, -dx);
      };
      const end = () => {
        if (axis !== 'x') return;
        const y = gsap.utils.clamp(st.start, st.end, scrollY - v * 260);
        if (Math.abs(y - scrollY) > 2) gsap.to(window, { scrollTo: { y, autoKill: true }, duration: 0.7, ease: 'power3.out' });
      };
      viewport.addEventListener('touchstart', start, { passive: true });
      viewport.addEventListener('touchmove', move, { passive: false });
      viewport.addEventListener('touchend', end);
      return () => {
        viewport.removeEventListener('touchstart', start);
        viewport.removeEventListener('touchmove', move);
        viewport.removeEventListener('touchend', end);
        gsap.killTweensOf(window, 'scrollTo');
        ScrollTrigger.removeEventListener('refreshInit', setTravel);
        root.classList.remove('is-sticky-slide', 'is-css-slide');
        ['--travel', '--slide-from', '--slide-to', '--slide-x'].forEach((k) => root.style.removeProperty(k));
      };
    });

    // Bigger screens: the section pins and vertical scrolling slides the cards sideways.
    mm.add('(min-width: 901px)', () => {
      revealLines(root.querySelector('.featured__title'));
      const slide = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${travel()}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })
        .to(track, { x: () => -distance(), ease: 'none', duration: 1 })
        .to({}, { duration: HOLD });

      // Sideways trackpad swipes over the track move it too, by scrolling the page.
      const wheel = (e) => {
        const st = slide.scrollTrigger;
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || !st.isActive) return;
        e.preventDefault();
        window.scrollBy(0, e.deltaX);
      };
      root.addEventListener('wheel', wheel, { passive: false });
      return () => root.removeEventListener('wheel', wheel);
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="featured" id="projects" ref={scope}>
      <div className="featured__sticky">
      <div className="featured__head wrap">
        <div className="featured__heading">
          <Accent as="h2" className="h2 featured__title" text={projectsSection.featuredHeading} />
        </div>

      </div>

      <div className="featured__viewport">
        <ol className="featured__track">
          {featured.map((p, i) => (
            <li key={p.slug} className="featured__card">
              <VeilLink to={`/projects/${p.slug}`} className="featured__link" data-cursor>
                <ProjectArt project={p} thumb />
                <div className="featured__body">
                  <h3>{p.title}</h3>
                  <p className="muted">{p.tagline}</p>
                  <span className="featured__go" aria-hidden="true"><Arrow /></span>
                </div>
              </VeilLink>
            </li>
          ))}
        </ol>
      </div>
      </div>
      <div className="featured__runway" aria-hidden="true" />
    </section>
  );
}
