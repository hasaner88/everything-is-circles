# Everything Is Circles

**Fourier, from Ptolemy to your phone.** An interactive explainer of Fourier analysis, told as one story in eight chapters: from the circles-on-circles of ancient astronomy to the maths inside sound, JPEG photos and noise filters.

**Live site:** https://hasaner88.github.io/everything-is-circles/

Made by **Hasan Erdoğan** for the *Prompt Engineering* course at VIZJA University, Warsaw (2026), built with Claude Code. How it was built, which prompt, skills and model were used, and how many tokens it took: see [HOW_IT_WAS_MADE.md](HOW_IT_WAS_MADE.md).

---

## Chapters

| # | Chapter | What you can do |
|---|---|---|
| I | **The orrery** | A 3D brass orrery: arms on glass rings draw a planet-like path with retrograde loops. Drag to rotate, zoom, auto-rotate, Reset view. Scrolling away turns the camera top-down and folds the machine to one circle. |
| II | **One circle, one wave** | A turning arm and its shadow: sliders for frequency, amplitude and phase (the moved term lights up in the formula), or drag the arm's tip. |
| III | **Add circles, get corners** | Up to 50 circles build a square, sawtooth or triangle wave; the Gibbs overshoot is marked and measured live (→ 1.179, ≈ 9 % of the jump). |
| IV | **Draw anything** | Draw with mouse or finger (or start from a star, heart, cat or "VIZJA"). The drawing is resampled, FFT-transformed and redrawn by a chain of circles; choose how many, largest-first or slowest-first; spectrum strip; **Send to the orrery** puts your drawing on the 3D machine. |
| V | **Hear it** | Eight drawbars mix harmonics 1–8 of a tone; oscilloscope and log-frequency spectrum, computed when silent and measured when playing; whistle into the microphone (only after an explicit click) to find your note. |
| VI | **Compress it** | The idea behind JPEG: 8×8 DCT, keep only the strongest k of 64 numbers per block, compare before/after with a divider, inspect any block, PSNR readout. |
| VII | **Clean it** | A tune buried in 50 Hz hum, a 3 kHz whine and hiss. Paint over the spectrum to switch frequencies off; the inverse FFT rebuilds the sound; listen to noisy vs cleaned, signal-to-noise ratio readout. |
| VIII | **Ten puzzles** | A quiz you mostly solve by looking or turning a dial (which wave has this spectrum, how many circles drew this, match the phase, click the hum…), with a final report and "Retry only the ones I missed". |

Every chapter has a closed **"Go deeper"** panel with the full maths (typeset with KaTeX) and links for further reading. The footer has a glossary and sources.

## Features

- **Seven languages:** English, Polski, Türkçe, Deutsch, Español, Français, Українська. Every text, label, tooltip, puzzle and explanation; numbers in each language's format. The choice is remembered; `?lang=pl` (or `tr`, `de`, …) in the address forces a language.
- **Standard gestures everywhere:** drag, wheel / pinch zoom (after clicking the view, so the page still scrolls), double-click to reset, a **Reset view** button and keyboard controls on every canvas and 3D view.
- **Progress scale and chapter navigation** (right edge on wide screens, bottom bar on phones).
- **ⓘ tooltips** for terms, reachable by hover, keyboard and tap.
- Works on a laptop, a projector (tested at 1280×720) and a phone (tested at 375 px wide).
- Respects the system's *reduce motion* setting; `?motion=full` overrides it for a demo. A pause button stops all animation.
- No build step, no external requests: all libraries and fonts are bundled in the repository.

## Run it locally

ES modules do not load from `file://`, so use any local web server. With Python:

```
cd everything-is-circles
python -m http.server 8000
```

Then open http://localhost:8000.

## Checks

```
node tools/test-math.mjs     # FFT vs naive DFT, DFT round trip, Gibbs peak, DCT round trip, filter, peak finder
node tools/check-i18n.mjs    # every text exists in all 7 languages with the same placeholders
```

## Project structure

```
index.html          the page: eight chapters + footer
css/                tokens, base, layout, controls, chapters, fonts
js/main.js          boot: language, motion, progress scale, tooltips, lazy chapters
js/core/            i18n, settings, render loop, view controls, tooltips, audio, chapter registry
js/world/           three.js renderer, orrery model, engraved plate texture
js/math/            fft, dft-path, waves, dct8, noisy-tune (pure functions, tested)
js/chapters/        one module per chapter (c1-orrery … c8-quiz) + drawing presets
i18n/dictionary.js  all texts in all seven languages, plus the further-reading links
vendor/             three.js, GSAP, Lenis, KaTeX (exact versions in vendor/VERSIONS.md)
assets/             fonts and icon
tools/              the two check scripts (development only)
```

## Credits and licences

**Libraries** (bundled in `vendor/`, unmodified; versions in `vendor/VERSIONS.md`):
- [three.js](https://threejs.org/) 0.170.0 — MIT
- [GSAP](https://gsap.com/) + ScrollTrigger 3.12.5 — GSAP Standard No-Charge License
- [Lenis](https://github.com/darkroomengineering/lenis) 1.1.13 — MIT
- [KaTeX](https://katex.org/) 0.16.11 — MIT

**Fonts** (in `assets/fonts/`, SIL Open Font License 1.1, licence files included): Spectral (Production Type) and Atkinson Hyperlegible Next (Braille Institute), via Fontsource.

**Images and sounds:** none downloaded. The orrery, the picture in chapter VI, the drawing presets and the tune in chapter VII are all generated by code in this repository.

**Further reading and inspiration** (ideas only, nothing copied): Ptolemy's *Almagest* (tr. G. J. Toomer); N. R. Hanson, "The Mathematical Power of Epicyclical Astronomy" (1960); J. Fourier, *Théorie analytique de la chaleur* (1822); Cooley & Tukey (1965); G. K. Wallace, "The JPEG Still Picture Compression Standard" (1991); S. W. Smith, *The Scientist and Engineer's Guide to Digital Signal Processing* (dspguide.com); Jez Swanson, *An Interactive Introduction to Fourier Transforms*; 3Blue1Brown, *But what is a Fourier series?*; Jack Schaedler, *Circles, Sines and Signals*; MDN Web Docs.

**Claude Code skills** used while building (in `.claude/skills/`, each with its own licence file): frontend-design, build-threejs-scroll-worlds, cinematic-gsap-lenis-motion-system, emil-design-eng, audit-ai-design-slop.
