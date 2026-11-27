# The prompt

For my "Prompt Engineering" course I have to build an **interactive educational website** about a topic in **mathematics, physics or algorithms**, publish it on **GitHub Pages**, and present it live in about 3 minutes by sharing my screen.

I want it to feel carefully crafted: real 3D, cinematic but restrained motion, hand-made details. Take your time, plan properly, and work in passes.

## The topic: "Everything Is Circles" — Fourier, from Ptolemy to your phone

The story: ancient astronomers described planets with *epicycles* (circles riding on circles). Fourier showed that **any** signal — a sound, a drawing, a radar echo — is a sum of spinning circles. The site lets the visitor *feel* that idea with their hands.

Audience: first-year students with no signal-processing background. Every concept gets intuition first, then the formula, then a toy to play with.

### Chapters (story beats — refine them in your plan, keep 6–8)

1. **Hero — the orrery.** A real-time 3D brass-and-glass orrery: a chain of rotating circles (arms of decreasing radius) whose tip draws a glowing curve in space. Mouse-drag orbits, wheel/pinch zooms, a visible **Reset view** button. This is the "animation next to the banner" — the title and one-sentence promise sit beside it.
2. **One circle = one wave.** A spinning phasor projected onto a time axis draws a sine wave. Sliders: frequency, amplitude, phase. Show the equation and highlight which part each slider changes.
3. **Add circles, build a square wave.** Slider for number of harmonics (1→50) building square / sawtooth / triangle waves; show the partial sum formula; point out the Gibbs overshoot with a tooltip.
4. **Draw anything.** The visitor draws a closed doodle with mouse or finger (plus 3–4 presets, e.g. a star, a heart, a cat, a handwritten "VIZJA"). Compute the DFT in the browser and redraw it with epicycles. Slider: number of circles used; toggle to sort circles by size. This is the signature interaction — make it beautiful.
5. **Hear it.** Web Audio: an "organ drawbar" synth where each harmonic is a slider; live oscilloscope + spectrum. Optional button "Use microphone" (only after explicit click, with a clear explanation) to show a live spectrum — whistle and watch your peak move. Bonus: a 3D waterfall spectrogram terrain in Three.js.
6. **Compress it.** Show the JPEG idea: an image split into 8×8 blocks, DCT, keep only the strongest X% of coefficients (slider), see quality vs. size. Use a procedurally generated image or a bundled CC0 photo — no hotlinking.
7. **Radar: hearing motion.** Short and fun: a transmitter sends a wave, a moving target reflects it, the echo's frequency shifts (Doppler). Slider for target speed; an FFT peak slides accordingly. Keep it educational, non-military in tone (think speed cameras and weather radar).
8. **Challenge arena.** 10 multiple-choice questions mixed from all chapters, instant feedback with a one-line explanation, and at the end a **results report** (score, which topics were missed, button "Retry only the ones I missed").

Plus a small footer section: glossary, sources/further reading, "made by Hasan Erdoğan, built with Claude Code" credit.

## Hard requirements from my teacher (must all be present)

- Animation next to the banner/hero.
- Sliders and buttons everywhere a parameter matters; everything updates live.
- **Standard mouse/touch gestures**: drag to rotate/pan, wheel and pinch to zoom, double-click to reset where it makes sense, and a **Reset view** button on every 3D/canvas view.
- **Language switch EN / PL / TR** that translates *all* UI text and explanations (store strings in one dictionary file; remember the choice). English is the default. Polish and Turkish must be natural, not word-for-word.
- A **progress indicator** showing how far through the story the reader is, plus chapter navigation.
- **ⓘ info icons / hover tooltips** explaining terms and controls (also reachable by keyboard and tap).
- Properly typeset math (KaTeX, or MathJax).
- Quiz with a final report (chapter 8).
- Works well on a laptop projector during a live presentation, and still works on a phone.

## Design direction (decide the details in your plan)

- Art direction seed: **scientific instrument / orrery** — engraved brass, glass, enamel, star-chart linework, precise technical drawing. Derive palette, type and textures from that world. Do not fall back to the defaults your design skill warns about (warm cream + terracotta, near-black + one acid accent, identical rounded SaaS cards, purple gradients, all-caps eyebrow labels on every heading, "01 / 02 / 03" markers unless it really is a sequence, Inter/Roboto/Space Grotesk).
- One persistent 3D world is welcome if it serves the story (e.g. the orrery stays alive and transforms between chapters), but interactive 2D canvas/SVG is better where the math is clearer in 2D. Spend the boldness in one place: the hero orrery and the "Draw anything" chapter.
- Motion: one orchestrated page-load moment, scroll-linked camera moves, interaction feedback. No bounce/elastic easing, no fade-up on every section. Respect `prefers-reduced-motion`.
- Small delightful details are welcome (an easter egg, sound on/off toggle, custom cursor near the instruments) — but never at the cost of clarity.

## Quality references (study for quality bar and interaction ideas; do NOT copy code, text or layout)

- Bartosz Ciechanowski's interactive explainers — https://ciechanow.ski/ (gold standard for explorable physics).
- Jez Swanson, "An Interactive Introduction to Fourier Transforms" — https://www.jezzamon.com/fourier/

Read these if you can; tell me what you took from each (principles only).

## Skills in this project — use them deliberately

They are in `.claude/skills/`:

- `frontend-design` — art direction, token plan, anti-template rules. Use first, for the plan.
- `build-threejs-scroll-worlds` — for the persistent 3D world, scroll conductor, chapter ledger.
- `cinematic-gsap-lenis-motion-system` — for the scroll/motion language (GSAP + ScrollTrigger + Lenis).
- `emil-design-eng` — for interaction polish: sliders, drag, hover/press states, timing.
- `audit-ai-design-slop` — run it at the end of every major pass and fix what it finds.

## Tech constraints

- Static site, no build step required to view it: plain HTML + CSS + ES modules. Three.js, GSAP (+ScrollTrigger), Lenis, KaTeX. Pin exact versions and **vendor the library files into `/vendor`** so the site still works offline during my presentation.
- Must deploy on GitHub Pages from the repo root (`index.html` at root, relative paths only, add `.nojekyll`).
- Clean structure: `index.html`, `/css`, `/js` (one module per chapter + shared core), `/i18n`, `/assets`, `/vendor`.
- Performance: 60 fps target on a mid-range laptop; pause off-screen render loops; cap device pixel ratio; lazy-init heavy chapters. Lighthouse accessibility ≥ 90.
- Math must be correct. Double-check every formula, numerical method and claim; no invented facts or fake statistics.

## How to work

1. **Plan first, no code yet.** Write a plan: subject/audience/job, the design token plan (4–6 named hex colors, typefaces and roles, layout concept with ASCII wireframes), the chapter ledger (story beat, interaction, visuals, formula, i18n keys), tech architecture, and the list of risks. Review the plan against the anti-default rules and revise. Show me a short summary and wait for my OK.
2. **Build in passes**: (a) skeleton + core systems (i18n, progress, navigation, tooltips, reset/gesture helpers); (b) hero orrery; (c) chapters 2–4; (d) chapters 5–7; (e) quiz + footer; (f) polish pass with `emil-design-eng`; (g) `audit-ai-design-slop` pass.
3. After each pass: run a local server, open the page in a headless browser if available and look at screenshots on desktop and mobile widths, fix what looks off, and tell me what changed. Commit after every pass with a clear message.
4. When I give feedback, first say what currently works well and must be preserved, then change only what I asked.
5. At the end write a `README.md`: what the site is, chapter list, how to run it locally, the live link, credits and licenses of any assets/libraries.

Start with step 1.
