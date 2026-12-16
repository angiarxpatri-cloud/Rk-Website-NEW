# Advanced motion implementation

Date: 2026-12-16. Recovery checkpoint before these edits: `743a030` on `work/master-completion`.

Verification browser: Microsoft Edge  (Playwright, headless), `http://127.0.0.1:3040`. Chrome rendered the same hero inset in an earlier capture (`docs/evidence/motion-pass/chrome-home.png`). Firefox and WebKit were not installed, so they were not run. `npm test`: 293 passed, 0 failed.

## What changed

The existing GSAP, Lenis, and opt-in React Three Fiber viewers stay in place. New work sits beside them.

- `components/motion/HeroField.tsx` and `HeroFieldScene.tsx`: a procedural WebGL study in the homepage film frame. Nodes, bonds, rings, a helix, and a glass capsule. It pauses off-screen, when the tab is hidden, and when an opt-in viewer opens, so it does not take the film scheduler.
- `components/motion/CinematicShell.tsx`: one-session homepage line drawing, a non-blocking route curtain, desktop card tilt, icon nudge, image parallax, and the manufacturing progress rail.
- `app/(public)/template.tsx` and `motion-system.css`: route enter, header underline, menu stagger, footer orbital mark, reduced-motion and motion-off rules.
- `components/GlobeScene.tsx`: the earth spins while motion is resumed, markers scale on hover, and a decorative ring turns with the globe. No connection geometry was added.
- `components/MolecularScene.tsx`: an abstract helix on the molecule preset only.

## Feature record

| Feature | Previous status | Problem | Implementation | Browser check | Performance | Remaining | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Homepage 3D study | Opt-in vial only | Hero was film plus a static poster | Procedural scene inset in the film frame | Edge canvas 258×146, context not lost, two frames differed | Small buffer, DPR capped | Inset is compact so the film stays readable | IMPLEMENTED AND VERIFIED |
| Globe | Opt-in, no spin until resume | Rotation and hover were limited | Spin, hover scale, decorative ring | Edge status `Interactive visualization`, buffer 980×735, drag changed the frame | Demand rendering kept | No verified trade routes to draw | IMPLEMENTED AND VERIFIED |
| Route changes | 2px accent | Navigation felt abrupt | `route-stage` enter plus curtain, pointer-events none | Products, back, forward, direct `/manufacturing`, and a rapid click to About all rendered an h1 | Short CSS only | Curtain frames were not recorded | IMPLEMENTED AND VERIFIED |
| Smooth scroll | Desktop Lenis already synced to ScrollTrigger | Horizontal rails could fight the smooth scroll | Lenis ignores the product rail and the market list | `lenis` class present; `scrollTo(2200)` moved the progress bar | Unchanged ticker | Wheel input from Playwright did not always move Lenis | FIXED AND VERIFIED |
| Reduced motion | GSAP and Lenis already gated | New scenes could ignore the setting | Hero unmounts and Lenis stays off | Edge reduced-motion context: no hero field, `lenis` false | No extra canvas | — | IMPLEMENTED AND VERIFIED |
| WebGL blocked | Poster fallback on opt-in viewers | New hero needed its own fallback | SVG orbital mark and caption | Edge with `getContext` forced to null: `data-hero-field=svg`, no canvas | No WebGL | — | IMPLEMENTED AND VERIFIED |
| Connection lines on the globe | Forbidden by the geographic tests | No verified export routes exist | Renderer still draws none | Globe screenshot shows Delhi and Jhajjar only | — | Arcs would invent routes | NOT IMPLEMENTED |
| Firefox / WebKit | Not installed here | Browser binaries absent | — | Launch failed before navigation | — | Install the browsers to extend the matrix | BLOCKED |

Numbers are in `docs/evidence/motion-pass/final.json`, `webgl-fallback.json`, and the screenshots in that folder.
