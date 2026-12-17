import { useEffect, useRef, useState } from 'react';
import { gsap, reducedMotion, useIsoLayoutEffect } from '../lib/motion';
import VeilLink from '../lib/VeilLink';
import { Link, Navigate, useParams } from 'react-router-dom';
import { projects, projectsSection as labels } from '../data/content';
import ProjectArt from '../components/ProjectArt';
import Magnetic from '../lib/Magnetic';
import { Arrow, GitHub } from '../lib/icons';
import './ProjectPage.css';

export default function ProjectPage({ openChat }) {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  // The description is a lead paragraph, then sections written as "### Title" + text, separated by blank lines.
  const [lead, ...rest] = (project?.description || '').split(/\n\s*\n/);
  const sections = rest.map((block) => {
    const m = block.match(/^###\s*(.+)\n([\s\S]*)$/);
    return m ? { title: m[1].trim(), text: m[2].trim() } : { title: '', text: block };
  });


  if (!project) return <Navigate to="/" replace />;


  // The title's last word takes the accent, like the mockup.
  const words = project.title.split(' ');
  const live = project.live;

  return (
    <main className="pp" key={slug}>
      <div className="wrap pp__top">
        <Link to="/#projects" className="pp__back rise" style={{ '--i': 0 }}><Arrow dir="left" /> {labels.backLink}</Link>
        <p className="label label--accent rise" style={{ '--i': 0 }}>{project.category}</p>
        <h1 className="pp__title rise" style={{ '--i': 1 }}>
          {words.slice(0, -1).join(' ')} <em className="accent">{words.at(-1)}</em>
        </h1>
        <p className="pp__tagline rise" style={{ '--i': 2 }}>{project.tagline}</p>
        {project.tech.length > 0 && (
          <ul className="pp__tech rise" style={{ '--i': 3 }}>{project.tech.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
        )}
        <div className="pp__actions rise" style={{ '--i': 4 }}>
          {project.github && (
            <Magnetic><a className="btn btn--ghost" href={project.github} target="_blank" rel="noopener noreferrer"><GitHub /> {labels.codeLabel}</a></Magnetic>
          )}
          {live === 'chatbot' && (
            <Magnetic><button type="button" className="btn" onClick={openChat}>{labels.liveLabel} <Arrow /></button></Magnetic>
          )}
          {live?.startsWith('/') && (
            <Magnetic><Link className="btn" to={live}>{labels.liveLabel} <Arrow /></Link></Magnetic>
          )}
          {live?.startsWith('http') && (
            <Magnetic><a className="btn" href={live} target="_blank" rel="noopener noreferrer">{labels.liveLabel} <Arrow /></a></Magnetic>
          )}
        </div>
      </div>

      <div className="wrap">
        <ProjectArt project={project} className="pp__hero-art rise" sizes="(max-width: 1320px) 92vw, 1240px" eager />
      </div>

      {project.description && (
        <section className="wrap pp__body section">
          {/* The first paragraph is the large lead; the sections after it form a clickable index. */}
          <div className="pp__about">
            <h2 className="pp__about-title">About the project</h2>
            <p className="pp__desc">{lead}</p>
          </div>
          {sections.length > 0 && (
            <StepIndex sections={sections} />
          )}
        </section>
      )}

      <nav className="wrap pp__next" aria-label="More projects">
        <div className="pp__next-box">
          <VeilLink to={`/projects/${prev.slug}`} className="pp__next-link pp__next-link--prev">
            <span className="pp__next-label">Previous project</span>
            <span className="pp__next-title"><Arrow dir="left" size={16} /> {prev.title}</span>
          </VeilLink>
          <VeilLink to={`/projects/${next.slug}`} className="pp__next-link pp__next-link--next">
            <span className="pp__next-label">Next project</span>
            <span className="pp__next-title">{next.title} <Arrow dir="right" size={16} /></span>
          </VeilLink>
        </div>
      </nav>
    </main>
  );
}

const ROMAN = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const roman = (n) => ROMAN.reduce((out, [v, r]) => { while (n >= v) { out += r; n -= v; } return out; }, '');

// An index of the project's sections: pick one on the left, read it on the right.
// The box grows or shrinks to fit whichever section is open, never shorter than the list itself.
function StepIndex({ sections }) {
  const [current, setCurrent] = useState(0);
  const box = useRef(null);
  const panels = useRef([]);
  const tabs = useRef([]);
  const fromHeight = useRef(null);

  const choose = (i) => {
    if (i === current) return;
    fromHeight.current = box.current?.offsetHeight ?? null;
    setCurrent(i);
  };

  useIsoLayoutEffect(() => {
    const from = fromHeight.current;
    fromHeight.current = null;
    if (from === null) return undefined;

    // On phones the list is a sideways row: keep the chosen chip in view.
    const tab = tabs.current[current];
    const row = tab?.parentElement;
    if (row && row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
    }
    if (reducedMotion()) return undefined;
    const to = box.current.offsetHeight;
    const el = panels.current[current];
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      .fromTo(box.current, { height: from }, { height: to, duration: 0.6, ease: 'power2.inOut', clearProps: 'height' }, 0)
      .from(el.querySelectorAll('.idx__text'), { y: 26, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.05);
    return () => tl.progress(1).kill();
  }, [current]);

  const onKey = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (current + step + sections.length) % sections.length;
    choose(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="idx" ref={box}>
      <div className="idx__list" role="tablist" onKeyDown={onKey}>
        {sections.map((sec, i) => (
          <button
            key={sec.title || i}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`idx-tab-${i}`}
            aria-selected={i === current}
            aria-controls={`idx-panel-${i}`}
            tabIndex={i === current ? 0 : -1}
            className={`idx__item ${i === current ? 'is-on' : ''}`}
            onClick={() => choose(i)}
          >
            <span className="idx__num">{roman(i + 1)}</span>
            <span className="idx__name">{sec.title || `Part ${roman(i + 1)}`}</span>
          </button>
        ))}
      </div>

      <div className="idx__stage">
        {sections.map((sec, i) => (
          <article
            key={sec.title || i}
            ref={(el) => { panels.current[i] = el; }}
            role="tabpanel"
            id={`idx-panel-${i}`}
            aria-labelledby={`idx-tab-${i}`}
            className={`idx__panel ${i === current ? 'is-on' : ''}`}
            aria-hidden={i !== current}
          >
            <p className="idx__text">{sec.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
