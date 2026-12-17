import { useEffect, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrollToPlugin);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText };

// Scroll-linked animations follow the finger exactly on touch screens (no catch-up after you stop, which read
// as things moving on their own); with a mouse a little smoothing (seconds) makes wheel steps feel fluid.
export const scrub = (seconds) => (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches ? true : seconds);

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
// It moves about twice as fast as a steady hand scroll. (It used to also speed up GSAP's global clock while
// gliding; changing that clock made the next glide skip straight to the end, so nav clicks sometimes jumped.)
const NAV_PACE = 2600; // pixels per second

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

  // Tell the nav where we're headed, so it doesn't flash every section the glide passes on the way.
  window.dispatchEvent(new CustomEvent('glidestart', { detail: hash }));
  const end = (cut = false) => window.dispatchEvent(new CustomEvent('glideend', { detail: { cut } }));
  if (instant || reducedMotion()) {
    gsap.set(window, { scrollTo: y });
    requestAnimationFrame(() => end());
    return;
  }
  const seconds = gsap.utils.clamp(0.7, 2.6, distance / NAV_PACE);
  gsap.to(window, {
    scrollTo: { y, autoKill: true, onAutoKill: () => end(true) }, // the visitor scrolling takes over
    duration: seconds,
    ease: 'power2.inOut',
    overwrite: true,
    onComplete: () => end(),
  });
}

// Swap pages behind a veil the colour of the background: fade the veil in, change page (and jump to the top)
// while nothing shows, then fade it out. The nav stays visible above it throughout.
let veilRun = 0; // only the latest page change counts if two links are tapped quickly
export function veilNavigate(change) {
  if (reducedMotion()) { change(); return; }
  const run = ++veilRun;
  document.querySelectorAll('.page-veil').forEach((v) => v.remove()); // a quick second click starts fresh
  const veil = document.createElement('div');
  veil.className = 'page-veil';
  document.body.appendChild(veil);
  const once = (fn) => { let done = false; return () => { if (!done) { done = true; fn(); } }; };
  const remove = () => { gsap.killTweensOf(veil); veil.remove(); };
  const reveal = once(() => {
    gsap.to(veil, { opacity: 0, duration: 0.6, ease: 'power2.out', delay: 0.05, overwrite: true, onComplete: remove });
    setTimeout(remove, 1200); // if the fade itself is held up, take the cover away anyway
  });
  const swap = once(() => {
    if (run !== veilRun) return; // a newer tap took over
    change();
    // Give the new page a couple of frames to render and reach the top, but never wait long for them.
    requestAnimationFrame(() => requestAnimationFrame(reveal));
    setTimeout(reveal, 250);
  });
  gsap.fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.inOut', onComplete: swap });
  setTimeout(swap, 700); // in case the fade-in is held up (e.g. a background tab)
  setTimeout(remove, 3000); // the cover can never be left behind
}
