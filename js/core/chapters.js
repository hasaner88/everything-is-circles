// Lazy chapter registry: each chapter module is imported and initialised exactly once,
// either when it scrolls near the viewport or when another chapter needs it first
// (e.g. chapter IV's "Send to the orrery" needs the hero to exist).
const loaders = {
  orrery: () => import('../chapters/c1-orrery.js'),
  phasor: () => import('../chapters/c2-phasor.js'),
  harmonics: () => import('../chapters/c3-harmonics.js'),
  draw: () => import('../chapters/c4-draw.js'),
  // hear:      () => import('../chapters/c5-hear.js'),
  // compress:  () => import('../chapters/c6-compress.js'),
  // radar:     () => import('../chapters/c7-radar.js'),
  // quiz:      () => import('../chapters/c8-quiz.js'),
};
const started = new Map();

/** Resolves to the chapter's module once its init() has run. */
export function ensureChapter(id) {
  if (!loaders[id]) return Promise.resolve(null);
  if (!started.has(id)) {
    const section = document.getElementById(id);
    started.set(id, loaders[id]()
      .then((m) => { m.init(section); return m; })
      .catch((err) => { console.error(`[${id}]`, err); return null; }));
  }
  return started.get(id);
}

export function initLazyChapters() {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      ensureChapter(e.target.id);
    }
  }, { rootMargin: '60% 0px' });
  document.querySelectorAll('[data-chapter]').forEach((s) => io.observe(s));
}
