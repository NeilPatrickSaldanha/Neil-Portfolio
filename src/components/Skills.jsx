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

const IDLE = { vx: 0.0012, vy: 0.0028 }; // gentle spin; its direction follows the side the cursor is on
const LEAN = { x: 0.55, y: 0.9 };        // how far (radians) the sphere turns toward the cursor
const FAST = { x: 0.01, y: 0.024 };      // extra spin with the cursor at the far edge: about a quarter turn a second sideways, never more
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
    let bx = 0.3, by = 0;            // slow drift angle
    let vx = IDLE.vx, vy = IDLE.vy;  // current drift speed
    let drift = { ...IDLE };         // drift speed asked for (direction set by the cursor's side)
    let ox = 0, oy = 0, lean = { x: 0, y: 0 }; // turn toward the cursor: current and target
    let ax = bx, ay = by;            // rotation drawn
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
      vx += (drift.vx * slow - vx) * ease;
      vy += (drift.vy * slow - vy) * ease;
      bx += vx * dt; by += vy * dt;
      const follow = 1 - Math.pow(0.94, dt);
      ox += (lean.x - ox) * follow; oy += (lean.y - oy) * follow;
      ax = bx + ox; ay = by + oy;
      draw();
      if (visible) frame = requestAnimationFrame(tick);
    };

    // Attract: the front of the sphere turns toward the cursor and keeps spinning its way, faster the further away it is.
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const dx = gsap.utils.clamp(-1, 1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2));
      const dy = gsap.utils.clamp(-1, 1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2));
      lean = { x: -dy * LEAN.x, y: dx * LEAN.y };
      // The further away the cursor, the faster it spins its way; the curve keeps it gentle near the sphere and capped at the edge.
      const fx = Math.pow(Math.abs(dx), 1.4), fy = Math.pow(Math.abs(dy), 1.4);
      drift = { vx: -Math.sign(dy || 1) * (IDLE.vx * Math.min(1, Math.abs(dy) * 4) + fy * FAST.x), vy: Math.sign(dx || 1) * (IDLE.vy + fx * FAST.y) };
    };
    const leave = () => { lean = { x: 0, y: 0 }; drift = { ...IDLE }; };

    // On phones, a sideways swipe across the sphere spins it (vertical swipes still scroll the page).
    let dragX = null;
    const down = (e) => { if (e.pointerType !== 'mouse') dragX = e.clientX; };
    const drag = (e) => {
      if (dragX === null) return;
      by += (e.clientX - dragX) * 0.006; // the swipe turns it directly, in the swipe's direction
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

  useGsap(scope, (root) => {
    revealLines(root.querySelector('.skills__title'));
    // Phones: the sphere starts full size and shrinks as you scroll down into the list (and grows back as you
    // scroll up), ending small and pinned under the nav so a tapped group's skills light up in view.
    // The sphere scales (its tags shrink with it) and its frosted strip's height follows, all tied to the scroll.
    gsap.matchMedia(root).add('(max-width: 900px) and (pointer: coarse), (max-width: 600px)', () => {
      const stage = root.querySelector('.skills__stage');
      const sphere = stage.querySelector('.sphere');
      const pad = () => { const cs = getComputedStyle(stage); return parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom); };
      const big = () => sphere.offsetWidth; // its full, unscaled size
      const small = () => Math.min(innerWidth * 0.6, innerHeight * 0.28, 260);
      const scroll = { trigger: stage, start: 'top 26%', end: 'top -240px', scrub: true, invalidateOnRefresh: true }; // full size on arrival, shrinks over the next stretch of scrolling
      gsap.fromTo(sphere, { scale: 1 }, { scale: () => small() / big(), transformOrigin: '50% 0%', ease: 'none', scrollTrigger: scroll });
      gsap.fromTo(stage, { height: () => big() + pad() }, { height: () => small() + pad(), ease: 'none', scrollTrigger: { ...scroll } });
    });
  });

  // A tap focuses the button and then clicks it. The focus already turns the group on, so a click that
  // lands right after that focus must not toggle it straight back off (that made phones need two taps).
  const focused = useRef({ i: -1, t: 0 });
  const groupProps = (i) => ({
    onPointerEnter: (e) => { if (e.pointerType === 'mouse') { setActive([i]); setHot(null); } },
    onPointerLeave: (e) => e.pointerType === 'mouse' && setActive(null),
    onFocus: () => { setActive([i]); focused.current = { i, t: performance.now() }; },
    onBlur: () => setActive(null),
    onClick: () => {
      setHot(null);
      const justFocused = focused.current.i === i && performance.now() - focused.current.t < 500;
      if (justFocused) { setActive([i]); return; } // first tap: on
      setActive((a) => (a && a.length === 1 && a[0] === i ? null : [i])); // tap again: off
    },
  });

  return (
    <section className="skills section" id="skills" ref={scope}>
      <div className="wrap skills__grid">
        <div className="skills__head">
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
