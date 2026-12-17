import { useRef } from 'react';
import VeilLink from '../lib/VeilLink';
import { projects, projectsSection } from '../data/content';
import { Arrow } from '../lib/icons';
import { useGsap, revealUp } from '../lib/motion';
import './ProjectList.css';

const rest = projects.filter((p) => !p.featured);

// Each row ends in a small copy of the project's thumbnail, framed like the featured cards.
export default function ProjectList() {
  const scope = useRef(null);

  useGsap(scope, (root) => {
    revealUp(root.querySelectorAll('.plist__row'), root, { stagger: 0.05 });
  });

  return (
    <section className="plist wrap" ref={scope}>
      <div className="plist__head">
        <h2 className="plist__title">{projectsSection.moreHeading}</h2>
      </div>

      <ul className="plist__rows">
        {rest.map((p, i) => (
          <li key={p.slug}>
            <VeilLink to={`/projects/${p.slug}`} className="plist__row">
              <span className="counter">{String(i + projects.length - rest.length + 1).padStart(2, '0')}</span>
              <span className="plist__name">{p.title}</span>
              <span className="plist__tag muted">{p.tagline}</span>
              <span className="plist__thumb" aria-hidden="true">
                {p.thumb && <img src={p.thumb.small} width={p.thumb.w} height={p.thumb.h} alt="" loading="lazy" decoding="async" />}
              </span>
              <span className="plist__go"><Arrow /></span>
            </VeilLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
