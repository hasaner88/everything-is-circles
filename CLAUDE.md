# Project: "Everything Is Circles" — interactive Fourier explainer

Full brief: see `PROMPT.md`. Current plan: see `PLAN.md` (keep it up to date).

## Always
- Use the project skills in `.claude/skills/`: `frontend-design` for direction, `build-threejs-scroll-worlds` for 3D, `cinematic-gsap-lenis-motion-system` for motion, `emil-design-eng` for interaction polish, `audit-ai-design-slop` after every major change.
- Keep teacher requirements intact: hero animation, live sliders, standard drag/zoom gestures + Reset view, EN/PL/TR switch covering all text, progress indicator, ⓘ tooltips, typeset math, quiz with final report.
- Static site, no build step, libraries vendored in `/vendor`, relative paths, GitHub Pages from repo root.
- Math and physics must be correct; never invent facts or numbers.
- Respect `prefers-reduced-motion`; keep 60 fps target; pause off-screen loops.
- When changing something, preserve what already works; say what you kept and what you changed.
- Commit after each completed pass with a clear message.
- Do not reuse the skill demos' assets or subjects.
