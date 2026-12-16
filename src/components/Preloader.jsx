import { useRef, useState } from 'react';
import { preloader } from '../data/content';
import { gsap, reducedMotion, useIsoLayoutEffect } from '../lib/motion';
import { finishIntro } from '../lib/intro';
import { fontsReady } from '../lib/fonts';
import './Preloader.css';

const SEEN = 'welcomed';

// Intro shown once per visit: "Welcome" fades in and out, then the screen slides up off the top
// (black, then a thin oxblood layer) while the hero rises in underneath.
export default function Preloader() {
  const scope = useRef(null);
  const [done, setDone] = useState(false); // rendered on the server too, so it starts visible

  useIsoLayoutEffect(() => {
    if (reducedMotion() || sessionStorage.getItem(SEEN)) { fontsReady.then(finishIntro); setDone(true); return undefined; }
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
        .from('.pre__meta', { autoAlpha: 0, duration: 0.8, stagger: 0.08 })
        .from('.pre__word', { autoAlpha: 0, y: 18, duration: 1.1 }, 0.15)
        .from('.pre__rule', { scaleX: 0, autoAlpha: 0, duration: 1.2, ease: 'expo.inOut' }, 0.3)
        // Out: a simple fade, then the screen slides up and away.
        .to(['.pre__center', '.pre__meta'], { autoAlpha: 0, duration: 0.6, ease: 'power2.inOut' }, 1.75)
        .to('.pre__curtain--black', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 2.2)
        .to('.pre__curtain--oxblood', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 2.32)
        .add(finishIntro, 2.55); // the hero rises in while the screen is still sliding away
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
          <p className="pre__word">{preloader.word}</p>
          <span className="pre__rule" />
        </div>
      </div>
    </div>
  );
}
