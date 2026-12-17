import { useEffect, useRef, useState } from 'react';
import VeilLink from '../lib/VeilLink';
import { analyzer as a, projectsSection } from '../data/content';
import Accent from '../lib/Accent';
import { Arrow } from '../lib/icons';
import { gsap } from '../lib/motion';
import './AnalyzerPage.css';

const toList = (v) => {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string') { try { const p = JSON.parse(v); return Array.isArray(p) ? p : []; } catch { return []; } }
  return [];
};
const show = (v, fallback = 'N/A') => (v === null || v === undefined || v === '' ? fallback : v);

function Score({ value }) {
  const ref = useRef(null);
  useEffect(() => {
    const obj = { n: 0 };
    const tween = gsap.to(obj, { n: Number(value) || 0, duration: 1.6, ease: 'expo.out', onUpdate: () => { if (ref.current) ref.current.textContent = Math.round(obj.n); } });
    return () => tween.kill();
  }, [value]);
  return <span ref={ref}>0</span>;
}

export default function AnalyzerPage() {
  const [form, setForm] = useState({ post_content: '', industry: a.form.industries[0], target_audience: a.form.audiences[0], timezone: a.form.timezones[0][0] });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);


  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const copy = (text) => navigator.clipboard?.writeText(text);

  const analyze = async (e) => {
    e.preventDefault();
    if (!form.post_content.trim()) return setError(a.form.emptyError);
    setBusy(true); setError(''); setResult(null);
    try {
      const res = await fetch('/api/linkedin-analyzer', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (typeof data.ai_analysis === 'string') { try { data.ai_analysis = JSON.parse(data.ai_analysis); } catch { /* keep as is */ } }
      setResult(data);
    } catch {
      setError(a.form.networkError);
    } finally {
      setBusy(false);
    }
  };

  const download = () => {
    const blob = new Blob([JSON.stringify({ analysis: result, generated: new Date().toISOString() }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    Object.assign(document.createElement('a'), { href: url, download: `linkedin-analysis-${Date.now()}.json` }).click();
    URL.revokeObjectURL(url);
  };

  const ai = result?.ai_analysis || {};
  const suggestions = toList(ai.improvement_suggestions);
  const hashtags = toList(ai.hashtag_suggestions);

  return (
    <main className="an">
      <div className="wrap an__head">
        <VeilLink to="/projects/linkedin-content-analyzer" className="pp__back rise" style={{ '--i': 0 }}><Arrow dir="left" /> {projectsSection.backLink}</VeilLink>
        <Accent as="h1" className="h2 rise" style={{ '--i': 1 }} text={a.title} />
        <p className="muted an__sub rise" style={{ '--i': 2 }}>{a.subtitle}</p>
      </div>

      <div className="wrap an__grid">
        <aside className="an__how rise" style={{ '--i': 3 }}>
          <h2>{a.howHeading}</h2>
          <p className="muted">{a.howText}</p>
          <ol>
            {a.steps.map(([title, text]) => <li key={title}><strong>{title}</strong><span className="muted">{text}</span></li>)}
          </ol>
          <ul className="an__tags">{a.tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
        </aside>

        <div className="an__work">
          <form className="an__form rise" style={{ '--i': 4 }} onSubmit={analyze}>
            <label className="field">
              <span>{a.form.postLabel}</span>
              <textarea name="post_content" rows="8" value={form.post_content} onChange={change} placeholder={a.form.postPlaceholder} />
            </label>
            <div className="an__selects">
              <label className="field"><span>{a.form.industryLabel}</span>
                <select name="industry" value={form.industry} onChange={change}>{a.form.industries.map((o) => <option key={o}>{o}</option>)}</select>
              </label>
              <label className="field"><span>{a.form.audienceLabel}</span>
                <select name="target_audience" value={form.target_audience} onChange={change}>{a.form.audiences.map((o) => <option key={o}>{o}</option>)}</select>
              </label>
              <label className="field"><span>{a.form.timezoneLabel}</span>
                <select name="timezone" value={form.timezone} onChange={change}>{a.form.timezones.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              </label>
            </div>
            <button className="btn" type="submit" disabled={busy}>{busy ? a.form.buttonBusy : a.form.button} <Arrow dir="right" /></button>
            {error && <p className="contact__status" role="alert">{error}</p>}
          </form>

          {busy && (
            <div className="an__loading" role="status">
              <h3>{a.loading.heading}</h3>
              <p className="muted">{a.loading.text}</p>
              <ul>{a.loading.steps.map((s, i) => <li key={s} style={{ animationDelay: `${i * 0.6}s` }}>{s}</li>)}</ul>
            </div>
          )}

          {result && (
            <div className="an__results">
              <div className="an__score">
                <p className="label">{a.results.overall}</p>
                <p className="an__score-num"><Score value={result.overall_score ?? ai.overall_score} /><span>/100</span></p>
              </div>
              <dl className="an__metrics">
                {a.results.metrics.map(([key, label]) => (
                  <div key={key}><dt className="label">{label}</dt><dd>{show(ai[key])}</dd></div>
                ))}
              </dl>
              <section>
                <h3>{a.results.suggestions}</h3>
                <ul className="an__list">{(suggestions.length ? suggestions : [show(ai.improvement_suggestions, a.results.suggestionsEmpty)]).map((s, i) => <li key={i}>{s}</li>)}</ul>
              </section>
              <section>
                <h3>{a.results.hashtags}</h3>
                <div className="an__hashtags">
                  {hashtags.length
                    ? hashtags.map((h) => <button key={h} type="button" className="tag" title={a.results.copyHint} onClick={() => copy(h)}>{h.startsWith('#') ? h : `#${h}`}</button>)
                    : <span className="tag">{show(ai.hashtag_suggestions, a.results.hashtagsEmpty)}</span>}
                </div>
              </section>
              <section>
                <h3>{a.results.timing}</h3>
                <p><strong>{show(ai.posting_time_recommendation, a.results.timingDefault)}</strong></p>
              </section>
              <div className="an__actions">
                <button type="button" className="btn btn--ghost" onClick={() => copy(JSON.stringify(result, null, 2))}>{a.results.copy}</button>
                <button type="button" className="btn" onClick={download}>{a.results.download} <Arrow dir="down" /></button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
