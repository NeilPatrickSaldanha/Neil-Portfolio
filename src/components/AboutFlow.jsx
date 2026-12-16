import { useEffect, useRef, useState } from 'react';
import { about } from '../data/content';
import { reducedMotion } from '../lib/motion';
import './AboutFlow.css';

// "neil.workflow": the About text told as a 3D n8n-style canvas. Scrolling runs it: packets travel the wires,
// each node block rises and executes, the camera glides to it and a card opens beside it with that part of the story.
// Nothing moves on its own; scrolling back up rewinds it.

const { flow } = about;
const STOPS = flow.nodes;

// Highlight phrases (from content.js) shown in rose inside the cards.
const pattern = new RegExp(`(${about.highlights.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
const highlight = (text) => text.split(pattern).map((part, i) => (about.highlights.includes(part) ? <mark key={i}>{part}</mark> : part));

const ICONS = {
  trigger: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  cap: (<><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>),
  briefcase: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18" /></>),
  build: (<><circle cx="5" cy="12" r="2.5" /><circle cx="19" cy="6" r="2.5" /><circle cx="19" cy="18" r="2.5" /><path d="M7.5 12h4l5-6M11.5 12l5 6" /></>),
  bulb: (<><path d="M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3z" /><path d="M9.5 20.5h5" /></>),
  ball: (<><circle cx="12" cy="12" r="9" /><path d="m12 7 4 3-1.5 4.5h-5L8 10z" /><path d="M12 3v4M21 10.5l-5-.5M18 19l-3.5-4.5M6 19l3.5-4.5M3 10.5l5-.5" /></>),
};
const Check = () => <svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>;

// Canvas layout (world units): a straight left-to-right run with a gentle zigzag.
const GAP = 270, H = 64, MAXD = 40, FLAT = 4, LAYERS = 10;
const POS = Array.from({ length: STOPS.length + 1 }, (_, k) => [110 + k * GAP, k % 2 ? 230 : 390]);
const W = POS.at(-1)[0] + 110, HGT = 620;
// Stops whose card opens above the node instead of under it (Node 2 and Node 4; the rest open underneath).
const ABOVE = new Set([1, 3]);
const NODES = [{ icon: 'trigger', name: flow.trigger.name, sub: flow.trigger.sub, trigger: true },
  ...STOPS.map((s, i) => ({ icon: s.icon, name: s.title, sub: `Node ${i + 1}` }))];
// Wires leave a node's output handle and curve into the next node's input handle, like n8n.
const LEGS = POS.slice(1).map(([bx0, by], i) => {
  const [ax0, ay] = POS[i], ax = ax0 + H, bx = bx0 - H, k = (bx - ax) * 0.55;
  return `M ${ax} ${ay} C ${ax + k} ${ay} ${bx - k} ${by} ${bx} ${by}`;
});

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a, b, t) => a + (b - a) * t;

export default function AboutFlow() {
  const scene = useRef(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (reducedMotion()) { setStill(true); return undefined; }
    const root = scene.current;
    const world = root.querySelector('.flow__world');
    const blocks = [...root.querySelectorAll('.flow__node')];
    const lit = root.querySelector('.flow__lit');
    const legs = [...root.querySelectorAll('.flow__leg')].map((path) => ({ path, len: path.getTotalLength() }));
    const total = legs.reduce((s, l) => s + l.len, 0);
    const packets = [...root.querySelectorAll('.flow__packet')];
    const cards = [...root.querySelectorAll('.flow__out')];
    const hint = root.querySelector('.flow__hint');
    const n = STOPS.length, intro = 0.08, outro = 0.12; // the last 12% of the scroll pulls the camera back out

    function frame() {
      const r = root.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - innerHeight));
      const q = clamp((p - intro) / (1 - intro - outro)), seg = q * n, i = Math.min(n - 1, Math.floor(seg)), t = seg - i;
      const started = p > intro * 0.3, running = p > intro;
      const trig = ease(clamp(p / intro));
      // Per node: packets travel (0-.35), block rises and runs (.28-.48), card holds (.45-.85), camera eases back (.85-1).
      // After the last node the whole canvas pulls back to the overview (the `outro` share of the scroll).
      const travel = clamp(t / 0.35), rise = ease(clamp((t - 0.28) / 0.2));
      // Between nodes the camera eases back a little; after the last node it eases all the way out to the overview.
      const out = ease(clamp((p - (1 - outro)) / outro));
      const back = i < n - 1 ? ease(clamp((t - 0.85) / 0.15)) : out;
      const legDone = (k) => (k < i ? 1 : k === i && running ? travel : 0);

      let litLen = 0;
      legs.forEach((l, k) => {
        const f = legDone(k);
        litLen += l.len * f;
        [0, 0.08, 0.16].forEach((lag, j) => {
          const dot = packets[k * 3 + j], s = clamp(f - lag);
          const pt = l.path.getPointAtLength(l.len * ease(s));
          dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
          dot.style.opacity = k === i && f > 0 && f < 1 && s > 0 ? 1 - j * 0.25 : 0;
        });
      });
      lit.style.strokeDasharray = `${litLen} ${total * 2}`;

      blocks.forEach((el, k) => {
        let d = FLAT, state = '';
        if (k === 0) { d = mix(FLAT, MAXD, trig); state = trig >= 1 ? 'done' : started ? 'run' : ''; }
        else if (k - 1 < i) { d = MAXD; state = 'done'; }
        else if (k - 1 === i && running) { d = mix(FLAT, MAXD, rise); if (rise > 0) state = back > 0.3 || (i === n - 1 && t > 0.97) ? 'done' : 'run'; }
        el.style.setProperty('--d', `${d}px`);
        el.classList.toggle('is-run', state === 'run'); el.classList.toggle('is-done', state === 'done');
      });

      // Camera. Every value below is continuous across node boundaries, so the zoom never jumps:
      // `focus` runs 0 -> 1 while gliding in, eases to 0.6 at the end of a node, and starts the next node from 0.6.
      const [px, py] = POS[i], [nx, ny] = POS[i + 1];
      const glide = running ? ease(clamp(t / 0.42)) : 0;
      const into = i === 0 ? glide : mix(0.6, 1, glide);
      const focus = running ? mix(into, i < n - 1 ? 0.6 : 0, back) : 0; // 0 = the overview you see on entering
      const cx = mix(W / 2, mix(px, nx, glide), focus), cy = mix(HGT / 2, mix(py, ny, glide), focus);
      const wide = innerWidth > 900;
      // Pulled back: the overview uses about three quarters of the width instead of all of it.
      const fit = Math.min(0.85, (innerWidth * 0.76) / (W + 80), (innerHeight - 160) / (HGT + 200));
      const near = Math.max(fit * 1.4, wide ? Math.min(1.05, innerHeight / 720) : Math.min(1.05, innerWidth / 520));
      const z = mix(fit, near, focus);
      const tilt = mix(32, 24, focus); // gentle tilt: reads nearly straight-on, still shows the blocks' depth
      // Lift the node into the upper part of the screen so its card fits right underneath it.
      const ox = 0;
      // The overview sits a little high so it reads right under the heading; zoomed in, the node rises to make room for its card.
      // Card under the node: the node rises. Card above it: the node sinks. Blended with the glide so it never jumps.
      const lift = Math.min(wide ? 135 : 190, innerHeight * (wide ? 0.17 : 0.24));
      const liftFor = (k) => (ABOVE.has(k) ? lift * 1.15 : -lift);
      const oy = mix(-innerHeight * 0.06, mix(liftFor(Math.max(0, i - 1)), liftFor(i), glide), focus);
      world.style.setProperty('--tilt', `${tilt}deg`);
      world.style.transformOrigin = `${cx}px ${cy}px`;
      world.style.transform = `translate(${-cx + ox}px, ${-cy + oy}px) scale(${z}) rotateX(${tilt}deg)`;

      hint.style.opacity = 1 - clamp(p / intro);

      const c = running ? clamp((t - 0.42) / 0.08) - (i < n - 1 ? clamp((t - 0.84) / 0.06) : clamp(out * 2.5)) : 0;
      // The open card hangs just under its node's name (or just above the block for ABOVE stops), centred and kept on screen.
      const name = blocks[i + 1].querySelector('.flow__name').getBoundingClientRect();
      const block = blocks[i + 1].querySelector('.flow__top').getBoundingClientRect();
      cards.forEach((el, k) => {
        const v = k === i ? c : 0;
        el.style.opacity = v;
        el.style.visibility = v > 0.01 ? 'visible' : 'hidden';
        el.style.setProperty('--in', v);
        if (k === i && v > 0) {
          const half = el.offsetWidth / 2, x = (name.left + name.right) / 2;
          el.style.left = `${clamp(x, half + 12, innerWidth - half - 12)}px`;
          el.style.top = ABOVE.has(k) ? `${block.top - 20 - el.offsetHeight}px` : `${name.bottom + 14}px`;
        }
      });
    }

    // Only listen to scroll while the scene is on screen.
    let raf = 0;
    const queue = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; frame(); }); };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { addEventListener('scroll', queue, { passive: true }); frame(); }
      else removeEventListener('scroll', queue);
    }, { rootMargin: '20% 0px' });
    io.observe(root);
    addEventListener('resize', queue);
    frame();
    return () => { io.disconnect(); removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className={`flow${still ? ' flow--still' : ''}`} ref={scene} style={{ '--stops': STOPS.length }}>
      <div className="flow__stage">
        <span className="flow__hint" aria-hidden="true">{flow.hint}</span>
        <div className="flow__world" aria-hidden="true" style={{ width: W, height: HGT }}>
          <div className="flow__grid" />
          <svg viewBox={`0 0 ${W} ${HGT}`}>
            <path className="flow__wire" d={LEGS.join(' ')} />
            <path className="flow__lit" d={LEGS.join(' ')} />
            {LEGS.map((d) => <path key={d} className="flow__leg" d={d} />)}
            {LEGS.map((d) => [5, 4, 3].map((rad) => <circle key={d + rad} className="flow__packet" r={rad} />))}
          </svg>
          {NODES.map((node, k) => (
            <div key={node.name} className={`flow__node${node.trigger ? ' is-trigger' : ''}`} style={{ left: POS[k][0], top: POS[k][1] }}>
              <div className="flow__shadow" />
              {/* The block's body: rounded layers stacked up to its height, so it looks solid from every angle */}
              {Array.from({ length: LAYERS }, (_, l) => <div key={l} className="flow__layer" style={{ '--k': l / LAYERS }} />)}
              <div className="flow__top"><svg viewBox="0 0 24 24">{ICONS[node.icon]}</svg></div>
              <span className="flow__h flow__h--in" /><span className="flow__h flow__h--out" />
              <span className="flow__ok"><Check /></span>
              <span className="flow__name">{node.name}<small>{node.sub}</small></span>
            </div>
          ))}
        </div>
        <div className="flow__cards" aria-hidden="true">
          {STOPS.map((s, k) => (
            <div key={s.title} className={`flow__out${ABOVE.has(k) ? ' flow__out--up' : ''}`}>
              <span className="flow__no">Node {String(k + 1).padStart(2, '0')} / {String(STOPS.length).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{highlight(s.text)}</p>
            </div>
          ))}
        </div>
      </div>
      {/* The same text for screen readers, and shown as cards when motion is reduced */}
      <ol className="flow__list">
        {STOPS.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{highlight(s.text)}</p></li>)}
      </ol>
    </div>
  );
}
