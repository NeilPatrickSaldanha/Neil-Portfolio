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

    // Phones and tablets: the same sideways slide, but held in place with native CSS sticky instead of pinning.
    // The heading and cards stick just under the nav while an empty runway (--travel tall) scrolls past
    // underneath; that runway's scroll slides the cards. The page keeps scrolling normally the whole time
    // (no hand-off to jolt), and the sticky block is only as tall as its content, so there is no dead space.
    mm.add('(max-width: 900px)', () => {
      revealLines(root.querySelector('.featured__title'));
      root.classList.add('is-sticky-slide');
      const setTravel = () => root.style.setProperty('--travel', `${phoneTravel()}px`);
      setTravel();
      ScrollTrigger.addEventListener('refreshInit', setTravel);
      gsap.timeline({
        scrollTrigger: { trigger: root, start: 'top 72px', end: () => `+=${phoneTravel()}`, scrub: scrub(0.3), invalidateOnRefresh: true },
      })
        .to(track, { x: () => -distance(), ease: 'none', duration: 1 })
        .to({}, { duration: PHONE_HOLD });
      return () => {
        ScrollTrigger.removeEventListener('refreshInit', setTravel);
        root.classList.remove('is-sticky-slide');
        root.style.removeProperty('--travel');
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
