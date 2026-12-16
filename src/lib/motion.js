import { useEffect, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrollToPlugin);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText };

// Dev only: lets the browser console inspect and time animations.
if (import.meta.env.DEV) window.gsap = gsap;

// Motion is skipped for visitors who ask for less of it, or with ?static in the URL (handy for screenshots).
// useLayoutEffect in the browser, useEffect during the build-time render (where neither runs).
export const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(window.location.search).has('static');

// Runs a GSAP setup scoped to a ref and reverts it on unmount. Skipped when the visitor prefers less motion.
export function useGsap(scope, setup, deps = []) {
  useIsoLayoutEffect(() => {
    if (!scope.current || reducedMotion()) return undefined;
    const ctx = gsap.context(() => setup(scope.current), scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

// Lines rise out of a mask as the element scrolls in.
export function revealLines(el, opts = {}) {
  const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' });
  // Give each mask room below the baseline so descenders (j, g, y) aren't clipped.
  gsap.set(split.masks, { paddingBottom: '0.18em', marginBottom: '-0.18em' });
  gsap.from(split.lines, {
    yPercent: 110,
    duration: 1.1,
    ease: 'expo.out',
    stagger: 0.08,
    scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    ...opts,
  });
  return split;
}

// Simple fade-up for groups of elements.
export function revealUp(targets, trigger, opts = {}) {
  gsap.from(targets, {
    y: 40,
    autoAlpha: 0,
    duration: 1,
    ease: 'expo.out',
    stagger: 0.08,
    scrollTrigger: { trigger, start: 'top 82%', once: true },
    ...opts,
  });
}

// Glides the page to a section so every scroll animation on the way plays, instead of jumping there.
// It moves about twice as fast as a steady hand scroll, and every animation on the way runs faster too,
// so a nav click feels like a quick scroll-through rather than a wait.
const NAV_PACE = 2600; // pixels per second
const NAV_BOOST = 1.7; // animation speed-up while gliding

export function scrollToSection(hash, { instant = false } = {}) {
  const target = hash === '#top' ? 0 : document.querySelector(hash);
  if (target === null) return;
  // Land so the section's first content sits a clear gap below the fixed nav, whatever the section's own top padding.
  const NAV_GAP = 48;
  const y = target === 0 ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY
    + parseFloat(getComputedStyle(target).paddingTop) - ((document.querySelector('.nav')?.offsetHeight || 0) + NAV_GAP));
  const distance = Math.abs(y - window.scrollY);
  // Keep the address bar clean (no #about), so a refresh always opens at the top of the page.
  window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);

  if (instant || reducedMotion()) {
    gsap.set(window, { scrollTo: y });
    return;
  }
  const seconds = gsap.utils.clamp(0.7, 2.6, distance / NAV_PACE);
  const restore = () => gsap.globalTimeline.timeScale(1);
  gsap.globalTimeline.timeScale(NAV_BOOST);
  gsap.to(window, {
    scrollTo: { y, autoKill: true, onAutoKill: restore }, // the visitor scrolling takes over
    duration: seconds * NAV_BOOST, // the global speed-up applies to this tween too, so it still takes `seconds`
    ease: 'power2.inOut',
    overwrite: true,
    onComplete: restore,
    onInterrupt: restore,
  });
}
