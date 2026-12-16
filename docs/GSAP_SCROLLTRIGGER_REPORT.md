# GSAP and ScrollTrigger report

Date: 2026-12-16.

## Previous state

`components/Motion.tsx` already registered ScrollTrigger, ran one desktop Lenis instance, and revealed allowlisted selectors. Pins and `quickTo` were intentionally absent and still are. Source tests in `tests/module12-motion.test.mjs` still pass.

## What this pass added

`CinematicShell` adds scrubbed parallax on `[data-parallax]` and a scale on `.manufacture-rail > span` for the full desktop tier only. The homepage progress bar remains the global scrub owned by `Motion.tsx`.

## Browser measurement

Edge, 1440×900, `http://127.0.0.1:3040/`.

| Scroll | Progress transform | `scrollY` | Lenis class |
| --- | --- | --- | --- |
| Load | `matrix(0, 0, 0, 1, 0, 0)` (scale X is 0) | 0 | present |
| `window.scrollTo(0, 2200)` | `matrix(0.1411, 0, 0, 1, 0, 0)` | 2200 | present |
| Additional wheel, about 2000 px | `matrix(0.269, 0, 0, 1, 0, 0)` | 4196 | present |

The indicator tracked scroll position. A separate Playwright `mouse.wheel` in `final.json` left the transform at scale 0; that input did not move `scrollY` before the follow-up `scrollTo` check. The `scrollTo` result is the one that shows ScrollTrigger following the document.

## Reduced motion

With `reducedMotion: 'reduce'`, the hero canvas was absent and the `lenis` class was absent (`final.json` `reduced`).

## Status

**IMPLEMENTED AND VERIFIED** for the existing reveal system plus the progress scrub.

The manufacturing rail was not in view during the 1400 px sample, so its scrub was not measured. Status for that rail: **PARTIAL**.

## Files

`components/Motion.tsx`, `components/motion/CinematicShell.tsx`, `app/(public)/page.tsx` (`data-parallax="10"`), `components/Manufacturing.tsx`.
