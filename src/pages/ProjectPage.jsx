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
          {/* The first paragraph is the large lead; each section after it is a titled card. */}
          <p className="pp__desc">{lead}</p>
          {sections.length > 0 && (
            <div className="pp__sections">
              {sections.map((sec, i) => (
                <article key={sec.title || i} className="pp__section">
                  <p className="counter">{String(i + 1).padStart(2, '0')}</p>
                  {sec.title && <h3>{sec.title}</h3>}
                  <p className="pp__section-text">{sec.text}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      <p className="wrap pp__next">
        Next project:{' '}
        <Link to={`/projects/${next.slug}`} className="pp__next-link">{next.title} <Arrow size={14} /></Link>
      </p>
    </main>
  );
}
