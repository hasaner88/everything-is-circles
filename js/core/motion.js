// Smooth scrolling (Lenis) driven by the GSAP ticker so ScrollTrigger stays in sync.
// Disabled entirely for prefers-reduced-motion: native scrolling only.
import Lenis from 'lenis';
import { state } from './settings.js';

let lenis = null;

export function initMotion() {
  const gsap = window.gsap;
  if (gsap && window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  if (state.reducedMotion || !gsap) return;
  lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    // let engaged instruments keep their own wheel / touch gestures
    prevent: (node) => !!node.closest?.('[data-engaged], [data-lenis-prevent]'),
  });
  lenis.on('scroll', () => window.ScrollTrigger?.update());
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/** Scroll to an element, respecting reduced motion. */
export function scrollToTarget(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset: 0, duration: 1.1, easing: (x) => 1 - Math.pow(1 - x, 4) });
  } else {
    el.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
}

export function getLenis() { return lenis; }
