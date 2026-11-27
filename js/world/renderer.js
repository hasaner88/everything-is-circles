// One WebGL renderer for the whole page.
// Only one 3D view is on screen at a time (hero orrery, later the waterfall), so the
// renderer's canvas is moved into whichever slot is drawing. That keeps one GL context,
// and the canvas scrolls with the page natively (no fixed-canvas lag behind Lenis).
import * as THREE from 'three';
import { state } from '../core/settings.js';

let renderer = null;
let failed = false;
let current = null;
const sizes = new WeakMap();
const ro = new ResizeObserver((entries) => {
  for (const e of entries) {
    const box = e.contentRect;
    sizes.set(e.target, { w: Math.max(1, Math.round(box.width)), h: Math.max(1, Math.round(box.height)), dirty: true });
  }
});

export const DPR_CAP = () => Math.min(window.devicePixelRatio || 1, state.coarse ? 1.25 : 1.5);

/** Returns the shared renderer, or null when WebGL is not available. */
export function getRenderer() {
  if (renderer || failed) return renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    console.warn('WebGL unavailable, keeping the poster image.', err);
    failed = true;
    return null;
  }
  renderer.setPixelRatio(DPR_CAP());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(0x000000, 0);
  const cv = renderer.domElement;
  cv.setAttribute('aria-hidden', 'true');
  cv.className = 'stage__canvas';
  return renderer;
}

/** Start tracking a slot's size. */
export function observeSlot(slot) {
  const r = slot.getBoundingClientRect();
  sizes.set(slot, { w: Math.max(1, Math.round(r.width)), h: Math.max(1, Math.round(r.height)), dirty: true });
  ro.observe(slot);
}

/**
 * Put the canvas in `slot` and size it. Returns {w, h, resized} in CSS pixels.
 * Call at the start of each frame of the view that is drawing.
 */
export function mount(slot) {
  const size = sizes.get(slot);
  let resized = false;
  if (renderer.domElement.parentElement !== slot) {
    slot.appendChild(renderer.domElement);
    current = slot;
    size.dirty = true;
  }
  if (size.dirty) {
    renderer.setPixelRatio(DPR_CAP());
    renderer.setSize(size.w, size.h, true);
    size.dirty = false;
    resized = true;
  }
  return { w: size.w, h: size.h, resized };
}

export function currentSlot() { return current; }
