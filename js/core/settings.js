// Small persistent settings store + app-wide events.
const PREFIX = 'eic:';
const listeners = new Map();

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch { return fallback; }
}
export function save(key, value) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* private mode: ignore */ }
}

export function on(name, fn) {
  if (!listeners.has(name)) listeners.set(name, new Set());
  listeners.get(name).add(fn);
  return () => listeners.get(name).delete(fn);
}
export function emit(name, detail) {
  listeners.get(name)?.forEach((fn) => fn(detail));
}

const rmQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
// ?motion=full ignores the OS "reduce motion" setting (for presenting on a machine where it is switched on)
const forceMotion = new URLSearchParams(location.search).get('motion') === 'full';
export const state = {
  reducedMotion: rmQuery.matches && !forceMotion,
  paused: false,          // global "pause animations" toggle
  sound: load('sound', false),
  coarse: window.matchMedia('(pointer: coarse)').matches,
};
rmQuery.addEventListener?.('change', (e) => { state.reducedMotion = e.matches && !forceMotion; emit('motionchange', state); });

export function setPaused(v) { state.paused = v; emit('pausechange', v); }
export function setSound(v) { state.sound = v; save('sound', v); emit('soundchange', v); }

let toastTimer;
export function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 2200);
}
