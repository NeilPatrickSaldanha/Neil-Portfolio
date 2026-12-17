import { useRef } from 'react';
import { about } from '../data/content';
import Accent from '../lib/Accent';
import { gsap, useGsap, revealLines, scrub } from '../lib/motion';
import AboutFlow from './AboutFlow';
import './About.css';

// About: the heading, then the About text told as a 3D workflow you scroll through.
export default function About() {
  const scope = useRef(null);
  useGsap(scope, (root) => {
    revealLines(root.querySelector('.about__title'));
    // The heading scrolls up as normal and fades out over the next 160px once it reaches the nav (the About link lands it just above that, fully visible); scrolling up fades it back in.
    gsap.to(root.querySelector('.about__head'), {
      opacity: 0, ease: 'none',
      scrollTrigger: { trigger: root.querySelector('.about__head'), start: 'top 120px', end: 'top -40px', scrub: scrub(0.2) },
    });
  });

  return (
    <section className="about section" id="about" ref={scope}>
      <div className="wrap about__head">
        <Accent as="h2" className="h2 about__title" text={about.headline} />
        <p className="label about__line">{about.label}</p>
      </div>
      <AboutFlow />
    </section>
  );
}
