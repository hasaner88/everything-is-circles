// One requestAnimationFrame for the whole page.
// Tasks run only while their element is on screen, the tab is visible,
// and (for animated tasks) the global pause is off. A task can ask for a single
// redraw with invalidate() even while paused, e.g. after a slider moved.
import { state, on } from './settings.js';

const tasks = new Set();
let raf = 0;
let last = 0;

const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    for (const t of tasks) if (t.el === e.target) t.visible = e.isIntersecting;
  }
  kick();
}, { rootMargin: '120px 0px' });

/**
 * @param {{el: Element, update: (dt:number, t:number, task:object)=>void, animated?: boolean}} opts
 */
export function addTask({ el, update, animated = true }) {
  const task = { el, update, animated, visible: false, dirty: true, time: 0,
    invalidate() { task.dirty = true; kick(); },
    setAnimated(v) { task.animated = v; kick(); },
    remove() { tasks.delete(task); io.unobserve(el); } };
  tasks.add(task);
  io.observe(el);
  return task;
}

function wants(task) {
  if (!task.visible || document.hidden) return false;
  return task.dirty || (task.animated && !state.paused);
}

function frame(now) {
  raf = 0;
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  let any = false;
  for (const task of tasks) {
    if (!wants(task)) continue;
    const running = task.animated && !state.paused;
    const step = running ? (state.reducedMotion ? dt * 0.5 : dt) : 0;
    task.time += step;
    task.dirty = false;
    task.update(step, task.time, task);
    any = true;
  }
  // A task may call invalidate() → kick() during its update, which already scheduled the next
  // frame. Scheduling again here would queue two callbacks per frame, then four, then eight…
  // (that runaway is what froze the page after a drag). One pending frame at most.
  if (raf) return;
  if (any || [...tasks].some(wants)) raf = requestAnimationFrame(frame);
  else last = 0;
}

export function kick() { if (!raf) raf = requestAnimationFrame(frame); }

document.addEventListener('visibilitychange', () => { last = 0; kick(); });
on('pausechange', () => { last = 0; for (const t of tasks) t.dirty = true; kick(); });
