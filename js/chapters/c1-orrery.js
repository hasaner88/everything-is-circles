// Chapter I — the hero orrery.
//  - OrbitControls drive a hidden "user" camera; the rendered camera blends from that pose
//    to a straight top-down view as the hero scrolls away (bridge to chapter II's 2D diagram),
//    while every arm except the first folds away.
//  - Wheel zoom only after the view is engaged (click / focus) — shared rule for all views.
//  - Page-load moment: arms swing out one after another, the trace starts, the title draws in.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { getRenderer, observeSlot, mount } from '../world/renderer.js';
import { createOrrery, DEFAULT_FIGURE } from '../world/orrery.js';
import { addTask } from '../core/loop.js';
import { makeEngageable } from '../core/view-controls.js';
import { state, on } from '../core/settings.js';

const FOV = 35;
const PERIOD = 60;                   // seconds for one full period of the default figure
const DRAWING_PERIOD = 24;           // a visitor's drawing loops faster, so it appears while they watch
let period = PERIOD;
const DEFAULT_PHI = THREE.MathUtils.degToRad(40);    // from vertical
const DEFAULT_THETA = THREE.MathUtils.degToRad(24);
const TARGET = new THREE.Vector3(0, 0.35, 0);
const FIT_R = 5.75;                  // plate radius + a little air

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let api = null;   // set once the orrery exists; used by chapter IV's "Send to the orrery"

/** Load a new figure (DFT terms) into the hero machine. Returns false if 3D is unavailable. */
export function loadFigure(terms) {
  if (!api) return false;
  api.load(terms);
  return true;
}

export function init(section) {
  const stage = section.querySelector('.hero__stage');
  const slot = stage.querySelector('[data-world-slot]');
  const btnRotate = stage.querySelector('[data-action="autorotate"]');
  const btnReset = stage.querySelector('[data-action="reset"]');
  const reveal = () => section.classList.add('is-revealed');

  const renderer = getRenderer();
  if (!renderer) {
    stage.classList.add('is-fallback');
    reveal();
    return;
  }
  observeSlot(slot);

  const orrery = createOrrery(renderer);
  orrery.setTerms(DEFAULT_FIGURE);

  const userCam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);
  const cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);
  let aspect = 1;

  // distance that fits the plate for the current aspect ratio
  const fitDistance = (phi) => {
    const v = THREE.MathUtils.degToRad(FOV) / 2;
    const h = Math.atan(Math.tan(v) * aspect);
    const halfW = FIT_R;
    const halfH = FIT_R * Math.cos(phi) + 1.2 * Math.sin(phi);  // tilted plate + machinery height
    return Math.max(halfW / Math.tan(h), halfH / Math.tan(v)) + FIT_R * Math.sin(phi) * 0.25;
  };
  const defaultPose = () => {
    const pos = new THREE.Vector3().setFromSphericalCoords(fitDistance(DEFAULT_PHI), DEFAULT_PHI, DEFAULT_THETA);
    return { pos: pos.add(TARGET), target: TARGET.clone() };
  };

  // ── controls ──
  const controls = new OrbitControls(userCam, slot);
  slot.style.touchAction = 'pan-y';            // vertical swipes keep scrolling the page
  controls.enableDamping = true;
  controls.dampingFactor = 0.14;   // short glide; lower values feel like lag on slower frame rates
  controls.enableZoom = false;                 // turned on while the view is engaged
  controls.zoomSpeed = 0.8;
  controls.rotateSpeed = 0.7;
  controls.screenSpacePanning = true;
  controls.minDistance = 6;
  controls.maxDistance = 40;
  controls.maxPolarAngle = THREE.MathUtils.degToRad(80);
  controls.autoRotateSpeed = 0.6;
  controls.autoRotate = !state.reducedMotion;
  btnRotate.setAttribute('aria-pressed', String(controls.autoRotate));
  let interacted = false;
  controls.addEventListener('start', () => { interacted = true; });
  controls.addEventListener('change', () => task?.invalidate());

  const engage = makeEngageable(slot, { onEngageChange: (v) => { controls.enableZoom = v; } });
  slot.addEventListener('wheel', (e) => { if (!engage.engaged && !e.ctrlKey && !e.metaKey) engage.accepts(e); }, { passive: true });

  const stopMomentum = () => {
    controls._sphericalDelta?.set(0, 0, 0);
    controls._panOffset?.set(0, 0, 0);
  };
  const applyPose = (p) => {
    userCam.position.copy(p.pos);
    controls.target.copy(p.target);
    stopMomentum();
    controls.update();
  };
  let resetTween = null;
  const reset = () => {
    interacted = false;
    const to = defaultPose();
    resetTween?.kill();
    if (state.reducedMotion || !window.gsap) { applyPose(to); task.invalidate(); return; }
    const from = { pos: userCam.position.clone(), target: controls.target.clone() };
    const k = { t: 0 };
    stopMomentum();
    resetTween = window.gsap.to(k, {
      t: 1, duration: 0.42, ease: 'power3.out',
      onUpdate: () => {
        userCam.position.lerpVectors(from.pos, to.pos, k.t);
        controls.target.lerpVectors(from.target, to.target, k.t);
        stopMomentum();
        controls.update();
        task.invalidate();
      },
    });
  };
  btnReset.addEventListener('click', reset);
  slot.addEventListener('dblclick', (e) => { e.preventDefault(); reset(); });
  btnRotate.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    btnRotate.setAttribute('aria-pressed', String(controls.autoRotate));
    task.invalidate();
  });
  slot.addEventListener('keydown', (e) => {
    const step = THREE.MathUtils.degToRad(8);
    let handled = true;
    switch (e.key) {
      case 'ArrowLeft': controls._rotateLeft(-step); break;
      case 'ArrowRight': controls._rotateLeft(step); break;
      case 'ArrowUp': controls._rotateUp(-step * 0.75); break;
      case 'ArrowDown': controls._rotateUp(step * 0.75); break;
      case '+': case '=': controls._dollyOut(1.15); break;
      case '-': case '_': controls._dollyIn(1.15); break;
      case '0': case 'Home': reset(); break;
      default: handled = false;
    }
    if (handled) { e.preventDefault(); interacted = true; controls.update(); task.invalidate(); }
  });

  // ── scroll bridge to chapter II ──
  let scrollP = 0;
  if (window.ScrollTrigger && !state.reducedMotion) {
    window.ScrollTrigger.create({
      trigger: section, start: 'top top', end: 'bottom top',
      onUpdate: (self) => { scrollP = self.progress; task?.invalidate(); },
    });
  }

  // ── opening sequence ──
  // traceAt: machine time at which θ = 0 (start of the curve). The intro timeline starts on the
  // first frame, so 0.95 s ≈ its 0.2 s delay + 0.75 s, when the chain has mostly opened.
  const intro = { swing: DEFAULT_FIGURE.map(() => 0), traceAt: 0.95, done: false };
  let clock = 0;                      // seconds of machine time (stops when paused / off screen)
  const skipIntro = state.reducedMotion || state.paused || !window.gsap;
  if (skipIntro) {
    intro.swing.fill(1);
    intro.traceAt = 0;
    intro.done = true;
    reveal();
  }

  const sph = new THREE.Spherical();
  const off = new THREE.Vector3();
  const tgt = new THREE.Vector3();
  const TOP_TARGET = new THREE.Vector3(0, 0.3, 0);
  let first = true;
  let started = false;

  const task = addTask({
    el: slot,
    animated: true,
    update(dt) {
      const { w, h, resized } = mount(slot);
      if (resized) {
        aspect = w / h;
        userCam.aspect = cam.aspect = aspect;
        userCam.updateProjectionMatrix();
        cam.updateProjectionMatrix();
        orrery.setResolution(w, h);
        if (!interacted) applyPose(defaultPose());
      }
      if (!started) { started = true; if (!skipIntro) startIntro(); }
      clock += dt;
      controls.update(dt);

      // blend user pose → top-down as the hero scrolls away
      const s = easeInOut(smooth(0, 0.6, scrollP));
      off.copy(userCam.position).sub(controls.target);
      sph.setFromVector3(off);
      let dTheta = -sph.theta;
      dTheta = Math.atan2(Math.sin(dTheta), Math.cos(dTheta));     // shortest way round to θ = 0
      const topR = FIT_R / Math.tan(Math.min(THREE.MathUtils.degToRad(FOV) / 2, Math.atan(Math.tan(THREE.MathUtils.degToRad(FOV) / 2) * aspect)));
      sph.theta += dTheta * s;
      sph.phi = THREE.MathUtils.lerp(sph.phi, 0.0001, s);
      sph.radius = THREE.MathUtils.lerp(sph.radius, topR, s);
      tgt.lerpVectors(controls.target, TOP_TARGET, s);
      cam.position.setFromSpherical(sph).add(tgt);
      cam.lookAt(tgt);

      const traceT = clock - intro.traceAt;
      const theta = (traceT * Math.PI * 2) / period;
      orrery.pose({
        theta,
        swing: intro.swing,
        collapse: smooth(0.25, 0.7, scrollP),
        drawn: traceT > 0 ? traceT / period : 0,
        trace: 1 - smooth(0.3, 0.65, scrollP),
      });
      renderer.render(orrery.scene, cam);
      if (first) { first = false; stage.classList.add('is-live'); }
    },
  });

  function startIntro() {
    const gsap = window.gsap;
    const tl = gsap.timeline({ delay: 0.2, onUpdate: () => task.invalidate(), onComplete: () => { intro.done = true; } });
    // arms swing out from the hub, the big ones first
    intro.swing.forEach((_, i) => {
      tl.to(intro.swing, { [i]: 1, duration: 1.05, ease: 'expo.out' }, i * 0.11);
    });
    tl.call(reveal, null, 0.55);
  }

  // clicking "pause all" mid-intro: jump to the final frame
  on('pausechange', (paused) => {
    if (paused && !intro.done) {
      window.gsap?.killTweensOf(intro.swing);
      intro.swing.fill(1); intro.done = true; reveal(); task.invalidate();
    }
  });

  renderer.domElement.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    stage.classList.remove('is-live');
    stage.classList.add('is-fallback');
  });

  // ?debug: developer aid, exposes a time skip
  if (new URLSearchParams(location.search).has('debug')) {
    window.__orrery = { skip(sec) { clock += sec; task.invalidate(); }, get clock() { return clock; } };
  }

  const btnRestore = stage.querySelector('[data-action="restore"]');
  btnRestore.addEventListener('click', () => { api.load(DEFAULT_FIGURE); btnRestore.hidden = true; });

  api = {
    load(terms) {
      btnRestore.hidden = terms === DEFAULT_FIGURE;
      period = terms === DEFAULT_FIGURE ? PERIOD : DRAWING_PERIOD;
      orrery.setTerms(terms);
      intro.swing = terms.map(() => 1);
      intro.traceAt = clock;
      orrery.setResolution(slot.clientWidth, slot.clientHeight);
      task.invalidate();
    },
  };
}
