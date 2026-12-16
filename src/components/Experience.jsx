import { useRef } from 'react';
import { experience, site } from '../data/content';
import Accent from '../lib/Accent';
import Magnetic from '../lib/Magnetic';
import { Arrow } from '../lib/icons';
import { gsap, useGsap, revealLines } from '../lib/motion';
import './Experience.css';

const groups = [experience.work, experience.education, experience.volunteer];

export default function Experience() {
  const scope = useRef(null);

  useGsap(scope, (root) => {
    revealLines(root.querySelector('.exp__title'));
    // The rail draws itself as you scroll, and each entry's dot fills when the rail reaches it.
    gsap.fromTo('.exp__rail-fill', { scaleY: 0 }, {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '.exp__list', start: 'top 70%', end: 'bottom 70%', scrub: true },
    });
    gsap.utils.toArray('.exp__item').forEach((item) => {
      gsap.from(item, { autoAlpha: 0, y: 40, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: item, start: 'top 85%', once: true } });
      gsap.to(item.querySelector('.exp__dot'), {
        backgroundColor: '#7a3438', borderColor: '#d9a3a5',
        scrollTrigger: { trigger: item, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    });
  });

  return (
    <section className="exp section" id="experience" ref={scope}>
      <div className="wrap">
        <div className="exp__head">
          <div>
            <p className="label label--rule">{experience.label}</p>
            <Accent as="h2" className="h2 exp__title" text={experience.heading} />
            <p className="muted exp__sub">{experience.subheading}</p>
          </div>
          <Magnetic>
            <a href={site.resume} className="btn" download>{experience.button} <Arrow dir="down" /></a>
          </Magnetic>
        </div>

        <div className="exp__list">
          <div className="exp__rail" aria-hidden="true"><div className="exp__rail-fill" /></div>
          {groups.map((g) => (
            <div key={g.heading} className="exp__group">
              <h3 className="exp__group-title label">{g.heading}</h3>
              {g.items.map((item) => (
                <article key={item.role + item.dates} className="exp__item">
                  <span className="exp__dot" aria-hidden="true" />
                  <p className="exp__dates counter">{item.dates}</p>
                  <div className="exp__body">
                    <h4>{item.role}</h4>
                    <p className="muted">{item.org}</p>
                    {item.points.length > 0 && (
                      <ul>{item.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
