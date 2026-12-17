import { useRef } from 'react';
import { hero } from '../data/content';
import Accent from '../lib/Accent';
import Magnetic from '../lib/Magnetic';
import SectionLink from '../lib/SectionLink';
import { Arrow } from '../lib/icons';
import { gsap, SplitText, useGsap, scrub } from '../lib/motion';
import { introReady } from '../lib/intro';
import './Hero.css';

export default function Hero() {
  const scope = useRef(null);

  useGsap(scope, (root) => {
    const title = root.querySelector('.hero__title');
    const split = SplitText.create(title, { type: 'words,chars', mask: 'words' });

    // Intro: letters roll up inside their word masks, then everything else settles in.
    // Intro and scroll animations touch different elements, so scrolling back always lands exactly where the intro left off.
    const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
      .from(split.chars, { yPercent: 120, rotate: 8, duration: 1.3, stagger: 0.022 })
      .from('.hero__photo', { yPercent: 14, duration: 1.6 }, 0.1)
      .from('.hero__aura', { scale: 0.5, autoAlpha: 0, duration: 2.4, ease: 'power2.out' }, 0)
      .from('.hero__fade', { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.5);
    gsap.set('.hero__inner', { visibility: 'visible' }); // start states are applied, safe to show
    introReady.then(() => { // after the welcome screen and the fonts
      gsap.set('.hero__text', { visibility: 'visible' });
      intro.play();
    });

    // Scroll (desktop): the whole text block and the photo lift away together, while the aura swells and fades.
    // The text moves as one piece so its lines can never slide into each other. Fully reversible.
    // On phones the hero just scrolls normally: the text sits below the photo, so a lift only gets in the way.
    const scrolled = { trigger: root, start: 'top top', end: 'bottom top', scrub: scrub(0.6) };
    gsap.matchMedia().add('(min-width: 901px)', () => {
      gsap.fromTo('.hero__text', { y: 0, opacity: 1 }, {
        y: -90, opacity: 0.08, ease: 'none', immediateRender: false, scrollTrigger: scrolled,
      });
      gsap.fromTo('.hero__visual', { y: 0 }, { y: -120, ease: 'none', immediateRender: false, scrollTrigger: scrolled });
    });
    gsap.fromTo('.hero__aura-drift', { scale: 1, opacity: 1 }, { scale: 1.35, opacity: 0.35, ease: 'none', immediateRender: false, scrollTrigger: scrolled });
  });

  return (
    <section className="hero" id="top" ref={scope}>
      <div className="hero__inner wrap">
        <div className="hero__text">
          <p className="label label--accent hero__fade">{hero.label}</p>
          <Accent as="h1" className="hero__title" text={hero.headline} />
          {hero.tagline && <Accent as="p" className="hero__tagline hero__fade" text={hero.tagline} />}
          <div className="hero__copy">
            <p className="hero__intro hero__fade">{hero.intro}</p>
            <div className="hero__actions hero__fade">
              <Magnetic>
                <SectionLink hash={hero.primary.href} className="btn">{hero.primary.label} <Arrow dir="right" /></SectionLink>
              </Magnetic>
              <Magnetic>
                <SectionLink hash={hero.secondary.href} className="btn btn--ghost">{hero.secondary.label}</SectionLink>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__aura"><div className="hero__aura-drift"><span /><span /><span /></div></div>
          <img className="hero__photo" src={hero.photo} srcSet={`${hero.photoSmall} 600w, ${hero.photo} 957w`} sizes="(max-width: 900px) 70vw, 560px" alt="" width="957" height="1150" fetchpriority="high" />
        </div>
      </div>

      <SectionLink hash="#about" className="hero__scroll" aria-label="Scroll to about me">
        <Arrow dir="down" size={16} />
      </SectionLink>
    </section>
  );
}
