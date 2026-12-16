import { useEffect, useMemo, useRef, useState } from 'react';
import { skills } from '../data/content';
import Accent from '../lib/Accent';
import { gsap, useGsap, revealLines, reducedMotion } from '../lib/motion';
import './Skills.css';

// Every unique skill, with the groups it belongs to.
function useSkillIndex() {
  return useMemo(() => {
    const map = new Map();
    skills.groups.forEach((g, gi) => g.items.forEach((name) => {
      if (!map.has(name)) map.set(name, new Set());
      map.get(name).add(gi);
    }));
    return [...map].map(([name, groups]) => ({ name, groups }));
  }, []);
}

// Spreads n points evenly over a unit sphere.
const fibonacciSphere = (n) =>
  Array.from({ length: n }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const t = Math.PI * (3 - Math.sqrt(5)) * i;
    return [Math.cos(t) * r, y, Math.sin(t) * r];
  });

const IDLE = { vx: 0.0012, vy: 0.0028 }; // gentle spin when nothing steers it
const STEER = { x: 0.022, y: 0.035 };   // how strongly the cursor's position speeds it up
const READING = 0.08;                   // speed multiplier while a skill or group is highlighted

function Sphere({ items, activeGroups, hotSkill, onHover, onHot }) {
  const stage = useRef(null);
  const tags = useRef([]);
  const reading = useRef(false);
  reading.current = activeGroups !== null; // read by the animation loop without restarting it

  useEffect(() => {
    const el = stage.current;
    const points = fibonacciSphere(items.length);
    let radius = el.clientWidth * 0.42;
    let ax = 0.3, ay = 0;            // current rotation
    let vx = IDLE.vx, vy = IDLE.vy;  // current speed
    let steer = { ...IDLE };         // speed the cursor asks for
    let visible = true, frame;
    const still = reducedMotion();

    const draw = () => {
      const [sx, cx, sy, cy] = [Math.sin(ax), Math.cos(ax), Math.sin(ay), Math.cos(ay)];
      points.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy;            // rotate around Y
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;           // rotate around X
        const z2 = y * sx + z1 * cx;
        const depth = (z2 + 1) / 2;            // 0 = back, 1 = front
        const node = tags.current[i];
        if (!node) return;
        node.style.transform = `translate(-50%, -50%) translate3d(${x1 * radius}px, ${y2 * radius}px, 0) scale(${0.55 + depth * 0.65})`;
        node.style.setProperty('--depth', depth.toFixed(3));
        node.style.zIndex = Math.round(depth * 100);
      });
    };

    // Speeds are per 60fps frame; scaling by elapsed time keeps the spin the same on 60Hz and 120Hz screens.
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last) / (1000 / 60), 4);
      last = now;
      // While a skill or group is highlighted the sphere almost stops, so its names can be read.
      const slow = reading.current ? READING : 1;
      const ease = 1 - Math.pow(reading.current ? 0.86 : 0.92, dt);
      vx += (steer.vx * slow - vx) * ease;
      vy += (steer.vy * slow - vy) * ease;
      ax += vx * dt; ay += vy * dt;
      draw();
      if (visible) frame = requestAnimationFrame(tick);
    };

    // A mouse steers the spin from anywhere on the page: the further left/right (or up/down)
    // of the sphere it sits, the faster it turns that way.
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const dx = gsap.utils.clamp(-1, 1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2));
      const dy = gsap.utils.clamp(-1, 1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2));
      steer = { vx: IDLE.vx - dy * STEER.x, vy: IDLE.vy + dx * STEER.y };
    };
    const leave = () => { steer = { ...IDLE }; };

    // On phones, a sideways swipe across the sphere spins it (vertical swipes still scroll the page).
    let dragX = null;
    const down = (e) => { if (e.pointerType !== 'mouse') dragX = e.clientX; };
    const drag = (e) => {
      if (dragX === null) return;
      vy += (e.clientX - dragX) * 0.0009;
      dragX = e.clientX;
    };
    const up = () => { dragX = null; };

    const resize = () => { radius = el.clientWidth * 0.42; draw(); };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !still) { last = performance.now(); frame = requestAnimationFrame(tick); }
    });

    draw();
    io.observe(el);
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', drag, { passive: true });
    window.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', drag);
      window.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      window.removeEventListener('resize', resize);
    };
  }, [items]);

  return (
    <div
      className={`sphere ${activeGroups !== null ? 'is-reading' : ''}`} ref={stage} data-cursor aria-hidden="true"
      style={{ '--fit': Math.max(0.82, Math.min(1, Math.sqrt(40 / items.length))).toFixed(2) }} // more skills, smaller tags
    >
      <div className="sphere__glow" />
      {items.map((s, i) => {
        const lit = activeGroups !== null && activeGroups.some((g) => s.groups.has(g));
        const state = hotSkill === s.name ? 'is-hot' : lit ? 'is-lit' : activeGroups !== null ? 'is-dim' : '';
        const pick = () => { onHover([...s.groups]); onHot(s.name); }; // every group this skill belongs to
        const clear = () => { onHover(null); onHot(null); };
        return (
          <span
            key={s.name}
            ref={(n) => { tags.current[i] = n; }}
            className={`sphere__tag ${state}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && pick()}
            onPointerLeave={(e) => e.pointerType === 'mouse' && clear()}
            onClick={() => (hotSkill === s.name ? clear() : pick())} // tap on phones
          >
            {s.name.replace(/\s*\(.*\)$/, '') /* notes like "(coursework)" stay in the list, not on the sphere */}
          </span>
        );
      })}
    </div>
  );
}

export default function Skills() {
  const scope = useRef(null);
  const items = useSkillIndex();
  const [active, setActive] = useState(null); // indexes of the highlighted groups, or null
  const [hot, setHot] = useState(null);
  const shown = active ? active.map((i) => skills.groups[i]) : [];
  const isOn = (i) => active !== null && active.includes(i);

  useGsap(scope, (root) => revealLines(root.querySelector('.skills__title')));

  const groupProps = (i) => ({
    onPointerEnter: (e) => { if (e.pointerType === 'mouse') { setActive([i]); setHot(null); } },
    onPointerLeave: (e) => e.pointerType === 'mouse' && setActive(null),
    onFocus: () => setActive([i]),
    onBlur: () => setActive(null),
    onClick: () => { setHot(null); setActive((a) => (a && a.length === 1 && a[0] === i ? null : [i])); }, // tap on phones toggles
  });

  return (
    <section className="skills section" id="skills" ref={scope}>
      <div className="wrap skills__grid">
        <div className="skills__head">
          <p className="label label--rule">{skills.label}</p>
          <Accent as="h2" className="h2 skills__title" text={skills.heading} />
          <p className="muted skills__hint">{skills.hint}</p>
        </div>

        <ul className={`skills__groups ${active !== null ? 'has-active' : ''}`}>
          {skills.groups.map((g, i) => (
            <li key={g.title} className={isOn(i) ? 'is-active' : ''}>
              <button type="button" aria-pressed={isOn(i)} {...groupProps(i)}>
                <span className="counter">{String(i + 1).padStart(2, '0')}</span>
                <span className="skills__group-name">{g.title}</span>
              </button>
              <p className="skills__items">{g.items.join(' · ')}</p>
            </li>
          ))}
        </ul>

        <div className="skills__stage">
          <Sphere items={items} activeGroups={active} hotSkill={hot} onHover={setActive} onHot={setHot} />
          <div className="skills__detail" aria-live="polite">
            {shown.length === 1 && (
              <>
                <h3>{shown[0].title}</h3>
                {shown[0].text && <p className="muted">{shown[0].text}</p>}
                <p className="skills__detail-items">{shown[0].items.join(' · ')}</p>
              </>
            )}
            {shown.length > 1 && (
              <>
                <h3>{hot}</h3>
                <p className="muted">Used across {shown.length} areas</p>
                <p className="skills__detail-items">{shown.map((g) => g.title).join(' · ')}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
