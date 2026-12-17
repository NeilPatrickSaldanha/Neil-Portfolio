import { useRef, useState } from 'react';
import { preloader } from '../data/content';
import { gsap, reducedMotion, useIsoLayoutEffect } from '../lib/motion';
import { finishIntro } from '../lib/intro';
import { fontsReady } from '../lib/fonts';
import './Preloader.css';

const SEEN = 'welcomed';

// Intro shown once per visit: the greeting rises in over a dark screen, then leaves in one of these ways:
//   door     - the camera zooms through the "o" of the greeting and steps into the site
//   dissolve - the greeting softly blurs away while the hero comes into focus
//   slide    - the original: the screen slides up off the top
// ?intro in the address forces the intro on every load, for previewing it; ?intro=door / ?intro=dissolve /
// ?intro=slide previews a particular exit.
const EXIT = 'door';
const forceIntro = () => typeof window !== 'undefined' && /[?&]intro\b/.test(window.location.search);
const exitStyle = () => (typeof window !== 'undefined' && window.location.search.match(/[?&]intro=(door|dissolve|slide)\b/)?.[1]) || EXIT;

// The greeting, with its "o" wrapped so the door exit knows where to zoom: the "o" of "on" if there is
// one, otherwise the first "o" (as in "Welcome"); with no "o" it zooms into the middle of the word.
const splitWord = (w) => {
  const on = w.search(/\bo(?=n\b)/i);
  const at = on >= 0 ? on : w.search(/o/i);
  return at < 0 ? w : <>{w.slice(0, at)}<span className="pre__door">{w[at]}</span>{w.slice(at + 1)}</>;
};

const EXITS = {
  // The camera zooms into the "o" until its centre fills the screen, then the site appears through it.
  door: (root) => {
    const curtain = root.querySelector('.pre__curtain--black');
    const o = root.querySelector('.pre__door') || root.querySelector('.pre__word');
    // Measured when the zoom starts (not when the timeline is built), so the text has settled into place.
    // A letter's box includes spacing around the ink, so the ink itself is measured to find the ring's true
    // centre, and the zoom is sized so the ring's opening ends up larger than the screen.
    let zoom = 70;
    const aim = () => {
      const r = o.getBoundingClientRect();
      const cs = getComputedStyle(o);
      const ctx2 = document.createElement('canvas').getContext('2d');
      ctx2.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = ctx2.measureText(o.textContent);
      const baseline = r.top + m.fontBoundingBoxAscent;
      const x = r.left + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
      const y = baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
      const ink = m.actualBoundingBoxRight + m.actualBoundingBoxLeft || r.width;
      zoom = Math.max(40, (Math.hypot(innerWidth, innerHeight) / (ink * 0.42)) * 1.25);
      gsap.set(curtain, { transformOrigin: `${x}px ${y}px` });
    };
    return gsap.timeline()
      .set('.pre__curtain--oxblood', { autoAlpha: 0 })
      .to(['.pre__meta', '.pre__rule'], { autoAlpha: 0, duration: 0.4, ease: 'power2.out' }, 0)
      .call(aim, null, 0.14)
      .to(curtain, { scale: () => zoom, duration: 1.35, ease: 'expo.in', force3D: true }, 0.15)
      .add(finishIntro, 1.2) // the hero starts rising in just as we pass through
      .to(curtain, { autoAlpha: 0, duration: 0.45, ease: 'power1.out' }, 1.3);
  },
  // The greeting blurs and drifts apart while the screen fades and the hero sharpens into focus.
  dissolve: () => {
    const hero = document.querySelector('.hero__inner');
    const tl = gsap.timeline()
      .set('.pre__curtain--oxblood', { autoAlpha: 0 })
      .to('.pre__meta', { autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, 0)
      .to('.pre__center', { autoAlpha: 0, scale: 1.06, filter: 'blur(14px)', duration: 1.1, ease: 'power2.inOut' }, 0)
      .to('.pre__curtain--black', { autoAlpha: 0, duration: 1.2, ease: 'power2.inOut' }, 0.45)
      .add(finishIntro, 0.5);
    if (hero) tl.fromTo(hero, { filter: 'blur(14px)' }, { filter: 'blur(0px)', duration: 1.4, ease: 'power2.out', clearProps: 'filter' }, 0.45);
    return tl;
  },
  // The original: a simple fade, then the screen slides up and away.
  slide: () => gsap.timeline()
    .to(['.pre__center', '.pre__meta'], { autoAlpha: 0, duration: 0.6, ease: 'power2.inOut' }, 0)
    .to('.pre__curtain--black', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 0.45)
    .to('.pre__curtain--oxblood', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 0.57)
    .add(finishIntro, 0.8), // the hero rises in while the screen is still sliding away
};

export default function Preloader() {
  const scope = useRef(null);
  const [done, setDone] = useState(false); // rendered on the server too, so it starts visible

  useIsoLayoutEffect(() => {
    if (reducedMotion() || (sessionStorage.getItem(SEEN) && !forceIntro())) { fontsReady.then(finishIntro); setDone(true); return undefined; }
    const root = scope.current;
    if (!root) return undefined; // already finished (e.g. after a hot reload)
    const html = document.documentElement;
    html.style.overflow = 'hidden';

    const ctx = gsap.context(() => {}, root);
    let cancelled = false;
    // Start once the real font is in, so the word never swaps typeface mid-fade.
    fontsReady.then(() => !cancelled && ctx.add(() => {
      gsap.set('.pre__word', { opacity: 1 }); // hidden by CSS until now, so it never flashes before rising in
      gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          sessionStorage.setItem(SEEN, '1');
          html.style.overflow = '';
          setDone(true);
        },
      })
        .fromTo('.pre__meta', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, stagger: 0.08 })
        .from('.pre__word', { autoAlpha: 0, y: 18, duration: 1.1 }, 0.15)
        .fromTo('.pre__rule', { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 1.2, ease: 'expo.inOut' }, 0.3)
        .add(EXITS[exitStyle()](root), 1.75);
    }));

    return () => { cancelled = true; ctx.revert(); html.style.overflow = ''; };
  }, []);

  if (done) return null;

  return (
    <div className="pre" ref={scope} aria-hidden="true">
      <div className="pre__curtain pre__curtain--oxblood" />
      <div className="pre__curtain pre__curtain--black">
        <p className="pre__meta pre__meta--tl label">{preloader.label}</p>
        <p className="pre__meta pre__meta--tr label">{preloader.sub}</p>
        <div className="pre__center">
          <p className="pre__word">{splitWord(preloader.word)}</p>
          <span className="pre__rule" />
        </div>
      </div>
    </div>
  );
}
