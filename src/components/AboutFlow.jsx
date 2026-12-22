import { useEffect, useRef, useState } from 'react';
import { about } from '../data/content';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/motion';
import './AboutFlow.css';

// "neil.workflow": the About text told as a 3D n8n-style canvas. Scrolling runs it: packets travel the wires,
// each node block rises and executes, the camera glides to it and a card opens beside it with that part of the story.
// Nothing moves on its own; scrolling back up rewinds it.
// Once a visitor has run it all the way through, it stays finished (all green) until the page is refreshed:
// the long scroll path collapses to one screen, so passing it again (by scrolling or from the nav) is quick.
let completed = false; // module scope: survives leaving and coming back to the home page, resets on refresh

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
  heart: (<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />),
  wrench: (<path d="M14.5 6.5a4 4 0 0 0 5 5L13 18a2.1 2.1 0 0 1-3-3l6.5-6.5zM14.5 6.5 17 4l3 3-2.5 2.5" />),
  compass: (<><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>),
  ball: (<><circle cx="12" cy="12" r="9" /><path d="m12 7 4 3-1.5 4.5h-5L8 10z" /><path d="M12 3v4M21 10.5l-5-.5M18 19l-3.5-4.5M6 19l3.5-4.5M3 10.5l5-.5" /></>),
};

// Canvas layout (world units): a straight left-to-right run with a gentle zigzag.
const GAP = 270, H = 64, MAXD = 40, FLAT = 4, LAYERS = 10;
const POS = Array.from({ length: STOPS.length + 1 }, (_, k) => [110 + k * GAP, k % 2 ? 230 : 390]);
const W = POS.at(-1)[0] + 110, HGT = 620;
// Stops whose card opens above the node instead of under it (Node 2 and Node 4; the rest open underneath).
const ABOVE = new Set([1, 3]);
const NODES = [{ icon: 'trigger', name: flow.trigger.name, trigger: true },
  ...STOPS.map((s) => ({ icon: s.icon, name: s.title }))];
// Wires leave a node's output handle and curve into the next node's input handle, like n8n.
const LEGS = POS.slice(1).map(([bx0, by], i) => {
  const [ax0, ay] = POS[i], ax = ax0 + H, bx = bx0 - H, k = (bx - ax) * 0.55;
  return `M ${ax} ${ay} C ${ax + k} ${ay} ${bx - k} ${by} ${bx} ${by}`;
});

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// Sine in-out: a soft start and finish without the sudden rush in the middle that a cubic curve has.
const ease = (t) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(t));
const mix = (a, b, t) => a + (b - a) * t;

export default function AboutFlow() {
  const scene = useRef(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (reducedMotion()) { setStill(true); return undefined; }
    const root = scene.current;
    const world = root.querySelector('.flow__world');
    const blocks = [...root.querySelectorAll('.flow__node')];
    // One path per wire: an SVG dash pattern restarts on every separate line of a shared path, so a single
    // shared path would fill all five wires at once.
    const lit = [...root.querySelectorAll('.flow__lit')];
    const legs = [...root.querySelectorAll('.flow__leg')].map((path) => ({ path, len: path.getTotalLength() }));
    const packets = [...root.querySelectorAll('.flow__packet')];
    const cards = [...root.querySelectorAll('.flow__out')];
    let finished = completed; // the finished, one-screen version is showing
    let pick = -1; // finished version: the card opened by clicking a node
    const n = STOPS.length, intro = 0.08, outro = innerWidth > 900 ? 0.12 : 0.04; // the last part of the scroll pulls the camera back out (short on phones, where the overview is tiny)

    // Where the card for stop k hangs: just under its node's name, or just above the block for ABOVE stops.
    const place = (k) => {
      const el = cards[k];
      const name = blocks[k + 1].querySelector('.flow__name').getBoundingClientRect();
      const block = blocks[k + 1].querySelector('.flow__top').getBoundingClientRect();
      // Measured on screen, then made relative to the card layer: while the workflow runs that layer fills the
      // screen, but in the finished version it scrolls with the page, so the screen position alone would be off.
      const box = el.parentElement.getBoundingClientRect();
      const half = el.offsetWidth / 2, x = (name.left + name.right) / 2, cx = clamp(x, half + 12, innerWidth - half - 12);
      // An above card that would run off the top of the screen (the small finished overview on phones) opens underneath.
      const up = ABOVE.has(k) && block.top - 20 - el.offsetHeight >= 72;
      el.classList.toggle('flow__out--up', up);
      el.style.left = `${cx - box.left}px`;
      el.style.top = `${(up ? block.top - 20 - el.offsetHeight : name.bottom + 14) - box.top}px`;
      // The notch points at the node even when the card is pushed in from the screen edge.
      el.style.setProperty('--notch', `${clamp(x - cx + half, 24, 2 * half - 24)}px`);
    };

    function frame(p) {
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

      // Each wire fills green behind the packet as it travels, so it turns green gradually.
      legs.forEach((l, k) => {
        const f = legDone(k);
        lit[k].style.strokeDasharray = `${l.len * f} ${l.len * 2}`;
        lit[k].style.opacity = f > 0 ? 1 : 0; // a zero-length dash would still draw a round dot
        [0, 0.08, 0.16].forEach((lag, j) => {
          const dot = packets[k * 3 + j], s = clamp(f - lag);
          const pt = l.path.getPointAtLength(l.len * ease(s));
          dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
          dot.style.opacity = k === i && f > 0 && f < 1 && s > 0 ? 1 - j * 0.25 : 0;
        });
      });

      blocks.forEach((el, k) => {
        let d = FLAT, state = '';
        if (k === 0) { d = mix(FLAT, MAXD, trig); state = trig >= 1 ? 'done' : started ? 'run' : ''; }
        else if (k - 1 < i) { d = MAXD; state = 'done'; }
        else if (k - 1 === i && running) { d = mix(FLAT, MAXD, rise); if (rise > 0) state = back > 0.3 || (i === n - 1 && t > 0.97) ? 'done' : 'run'; }
        el.style.setProperty('--d', `${d}px`);
        el.classList.toggle('is-run', state === 'run'); el.classList.toggle('is-done', state === 'done');
      });

      // Finish: once the last node has finished, the sides of every block turn green too (see .is-complete in the CSS).
      root.classList.toggle('is-complete', blocks[blocks.length - 1].classList.contains('is-done'));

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

      const c = finished ? 0 : running ? clamp((t - 0.42) / 0.08) - (i < n - 1 ? clamp((t - 0.84) / 0.06) : clamp(out * 2.5)) : 0;
      const open = finished ? pick : i, show = finished ? 1 : c;
      cards.forEach((el, k) => {
        const v = k === open ? show : 0;
        el.style.opacity = v;
        el.style.visibility = v > 0.01 ? 'visible' : 'hidden';
        el.style.setProperty('--in', v);
        if (v > 0) place(k);
      });
    }

    // Collapse the long scroll path to the finished one-screen version, once the workflow is off screen and no
    // nav glide is under way. If the visitor is below it, the page shifts up by the same amount, so nothing moves.
    let gliding = false;
    const collapse = () => {
      if (!completed || finished || gliding) return;
      const r = root.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) return;
      const page = document.documentElement, before = page.scrollHeight, y = scrollY;
      finished = true;
      root.classList.add('flow--done');
      const shrink = before - page.scrollHeight; // height and margins both change, so measure the whole page
      frame(1);
      ScrollTrigger.refresh(); // re-measures the sections below (it scrolls to the top and back while it does)
      if (r.bottom <= 0 && shrink > 0) window.scrollTo(0, y - shrink);
    };
    const onGlideStart = () => { gliding = true; };
    const onGlideEnd = () => { gliding = false; collapse(); };
    addEventListener('glidestart', onGlideStart);
    addEventListener('glideend', onGlideEnd);

    // Click a node: glide the page to the point where that node's card is open. The workflow is driven by
    // scroll, so going forward runs every earlier node in order on the way, and going back un-runs (and
    // un-greens) the nodes after it. The glide is paced by how many nodes it crosses, so none are skipped.
    const progressAt = (k) => (k === 0 ? intro : intro + ((k - 1 + 0.62) / n) * (1 - intro - outro));
    const segAt = (p) => (clamp((p - intro) / (1 - intro - outro)) * n);
    const jump = (k) => {
      if (finished) { // finished version: clicking a node opens (or closes) its card instead
        pick = k === 0 || pick === k - 1 ? -1 : k - 1;
        frame(1);
        return;
      }
      const top = root.getBoundingClientRect().top + scrollY;
      const span = root.offsetHeight - innerHeight;
      const now = clamp(-root.getBoundingClientRect().top / span);
      const target = progressAt(k);
      const nodes = Math.abs(segAt(target) - segAt(now));
      gsap.to(window, {
        scrollTo: { y: top + target * span, autoKill: true }, // the visitor scrolling takes over
        duration: clamp(0.6 + nodes * 0.6, 0.7, 4),
        ease: 'power1.inOut',
        overwrite: true,
      });
    };
    const clicks = blocks.map((el, k) => { const on = () => jump(k); el.addEventListener('click', on); return [el, on]; });
    // Finished version: a click anywhere except a node closes the open card.
    const away = (e) => { if (finished && pick >= 0 && !e.target.closest('.flow__node')) { pick = -1; frame(1); } };
    addEventListener('click', away);

    // Smooth like water: the workflow doesn't snap to the scroll position, it glides after it, closing most of
    // the gap within a fraction of a second. Fast flicks and the bursts of a mouse wheel come out as one even motion.
    const TAU = 0.16; // seconds
    const target = () => { const r = root.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
    let cur = null, prev = null, last = 0, raf = 0;
    const step = (now) => {
      raf = 0;
      if (finished) { frame(1); return; }
      const goal = target();
      // Finished only by scrolling through to the end: a jump from far away (a nav link) doesn't count.
      if (goal >= 0.995 && prev !== null && prev >= 0.8) completed = true;
      prev = goal;
      if (cur === null) cur = goal;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      cur += (goal - cur) * (1 - Math.exp(-dt / TAU));
      if (Math.abs(goal - cur) < 0.0003) cur = goal;
      frame(cur);
      if (cur !== goal) raf = requestAnimationFrame(step);
    };
    const queue = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { cur = null; prev = null; addEventListener('scroll', queue, { passive: true }); queue(); }
      else { removeEventListener('scroll', queue); pick = -1; collapse(); }
    }, { rootMargin: '20% 0px' });
    io.observe(root);
    addEventListener('resize', queue);
    if (finished) frame(1); else { cur = target(); frame(cur); }
    return () => {
      io.disconnect(); removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(raf);
      removeEventListener('glidestart', onGlideStart); removeEventListener('click', away); removeEventListener('glideend', onGlideEnd);
      clicks.forEach(([el, on]) => el.removeEventListener('click', on));
    };
  }, []);

  return (
    <div className={`flow${still ? ' flow--still' : ''}${completed && !still ? ' flow--done' : ''}`} ref={scene} style={{ '--stops': STOPS.length }}>
      <div className="flow__stage">
        <div className="flow__world" aria-hidden="true" style={{ width: W, height: HGT }}>
          <div className="flow__grid" />
          <svg viewBox={`0 0 ${W} ${HGT}`}>
            <path className="flow__wire" d={LEGS.join(' ')} />
            {LEGS.map((d) => <path key={d} className="flow__lit" d={d} />)}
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
              <span className="flow__name">{node.name}</span>
            </div>
          ))}
        </div>
        <div className="flow__cards" aria-hidden="true">
          {STOPS.map((s, k) => (
            <div key={s.title} className={`flow__out${ABOVE.has(k) ? ' flow__out--up' : ''}`}>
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
