# How this site was made

*Everything Is Circles* was built by **Hasan Erdoğan** together with **Claude Code**, Anthropic's AI coding agent, as a Prompt Engineering exercise. This page records what was used and how, as measured from the session's own log. Nothing here is estimated unless it says so.

## At a glance

| | |
|---|---|
| Tool | Claude Code (desktop app) |
| Model | **Claude Opus 5.5** (`claude-opus-5-5`); every one of the 308 model responses used this model |
| Active working time | **about 1.8 hours** of model activity (gaps longer than 10 minutes not counted) |
| Model responses | 308 |
| Tool calls by the model | 408 |
| Code written | about 5 200 lines of JavaScript, CSS and HTML, plus a 1 700-line dictionary (250 texts × 7 languages) |

## Tokens

Counted from the usage figures the model reported on each of its 308 responses:

| Kind | Tokens | What it means |
|---|---:|---|
| Output (written by the model) | **500 524** | code, translations, explanations, messages |
| Input, not cached | 656 | new text that was not already in the cache |
| Input written to the cache | 1 477 553 | new context (files read, tool results, messages) stored once |
| Input read from the cache | 110 012 855 | the growing conversation, re-read at every step |
| **Total processed** | **≈ 112 million** | |

Most of the volume is the conversation being re-read from the cache at every step, which is far cheaper than fresh input.

## The prompt

The main prompt is [`PROMPT.md`](PROMPT.md) in this repository: the brief (topic, eight chapters, the course's hard requirements, design direction, technical constraints, references, and how to work). It is shown with personal details and a few links removed. The project rules Claude followed throughout are in [`CLAUDE.md`](CLAUDE.md).

How the work went:

- **Plan first.** Before writing any code, Claude wrote a plan (colours, typefaces, chapter list, 3D structure, risks), and the build started once it was approved.
- **Build in passes.** Skeleton and shared systems, then the 3D hero, then chapters II–IV, then V–VII, each checked in a browser and committed.
- **Performance.** Testing showed the 3D orrery stuttering while being dragged. Claude measured it, found a render-loop bug (see below) and fixed it.
- **One round of changes.** Four more languages (German, Spanish, French, Ukrainian); the original radar chapter replaced by the "Clean it" noise filter; a "Go deeper" panel under every chapter; the quiz turned into the puzzle-style chapter VIII.
- **Finish.** Publishing the site, this README and this page.

## Skills

Claude Code *skills* are folders of instructions the agent reads before a kind of task. Five were in the starter kit (`.claude/skills/`). Claude read all five before writing the plan and went back to some of them during the build:

| Skill | Used for |
|---|---|
| `frontend-design` | the visual direction: the "scientific instrument / orrery" world, brass–verdigris–garnet colour roles, type pairing |
| `build-threejs-scroll-worlds` | the 3D hero: one renderer, a chapter ledger, the scroll-linked camera move from oblique to top-down |
| `cinematic-gsap-lenis-motion-system` | smooth scrolling (Lenis on the GSAP ticker), the single orchestrated page-load moment, ScrollTrigger |
| `emil-design-eng` | interaction details: press feedback, tooltip timing, easing curves, the engage-before-zoom rule |
| `audit-ai-design-slop` | checks for "AI-generated" design habits after major changes (for example a play button whose label and pressed state disagreed, a quiz whose right answer was always the longest) |

The app also loaded its own built-in-browser skill to drive the preview browser, and one helper agent (web-fetch) read the reference sites listed in the brief before planning.

## What the model actually did

Tool calls, grouped:

| Tool | Calls | Used for |
|---|---:|---|
| Shell (Bash) | 129 | git, tests, file edits by script, link checks, measuring usage |
| Built-in browser | 96 | screenshots at laptop, projector and phone sizes; console and network checks |
| Desktop browser (Claude in Chrome) | 51 | testing in a regular browser, including the frame-rate bug |
| Write / Edit / Read / Grep | 76 | writing and changing the code |
| Progress tracking | 50 | the app's task list and short status notes |
| Other (tool loading, skill, sub-agent, a question) | 6 | |

## How it was checked

- **Maths self-tests** (`node tools/test-math.mjs`): FFT against a naive DFT (error ~10⁻¹³); a pure circle gives one coefficient; all 512 circles reproduce a drawing exactly; arc-length resampling; series convergence for square, sawtooth and triangle; Gibbs peak → 1.1790; DCT round trip and energy; an all-pass filter returns the signal and the hum filter raises the SNR from 1.3 to about 25 dB; the peak finder locates a 1234.5 Hz tone at 1234.7 Hz; note names.
- **Language check** (`node tools/check-i18n.mjs`): all 250 texts exist in all 7 languages with matching placeholders.
- **Screens:** every pass was looked at in a browser at 1440×900, 1280×720 (projector) and 375×812 (phone), in several languages; horizontal overflow and console errors were checked each time.
- **Links:** all 22 "Go deeper" links returned HTTP 200, and the dspguide chapter titles were confirmed.
- **Live site:** after publishing, every file of the live site loaded (HTTP 200) and the 3D orrery and chapters ran in the browser.

## Problems found along the way (and fixed)

- **Frame-rate collapse.** Each interaction made the render loop schedule an extra frame callback, so callbacks doubled every frame (400 renders in 3 s while about 3 frames reached the screen). Fixed by allowing only one pending frame; measured afterwards as 91 frames = 91 renders.
- **A backdrop blur** over the live 3D canvas was recomputed every frame; removed.
- **The radar chapter** showed the car facing away from the radar while saying "approaching"; the chapter was replaced at the student's request.
- **A button meant to be hidden was always visible**, because a component style overrode the `hidden` attribute; fixed with one global rule.
- **Layout issues** found in screenshots: a horizontal overflow on phones, formulas too wide for their panel, colliding axis labels, text overlapping the 3D plate on a projector.

## What the student did

Wrote and refined the brief, chose the skills, approved the plan, tested on his own machine and reported what felt wrong, made the decisions (languages, replacing the radar, the form of the quiz) and published the site.

## What is not verified

- All non-English texts (Polish, Turkish, German, Spanish, French, Ukrainian) were written by the model and have not been proofread by native speakers.
- The **microphone** feature was not tried by the model, because it needs a person to accept the browser's permission prompt.
- A **Lighthouse** accessibility score has not been measured yet.
- Usage figures cover this one session. Anything done outside it, for example in another tool, is not included.
