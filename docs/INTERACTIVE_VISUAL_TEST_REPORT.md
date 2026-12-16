# Interactive visual test report

Date: 2026-12-16.

Engine: Playwright 1.51 driving installed Microsoft Edge at `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`.

Server: `npx next dev -H 127.0.0.1 -p 3040`.

An earlier run timed out while the dev server was still compiling the new modules. The numbers below are from the run after that compile finished. They are copied from `docs/evidence/effects-pass/effects.json`, `fluid.json`, and `rail.json`.

| Check | Observed | Status |
| --- | --- | --- |
| Hero canvas | `live` | IMPLEMENTED AND VERIFIED |
| Shader program count | 6 | IMPLEMENTED AND VERIFIED |
| Hero frames 500 ms apart | Different | IMPLEMENTED AND VERIFIED |
| Pointer on the hero canvas | −0.907 then 0.907 | IMPLEMENTED AND VERIFIED |
| Cursor over the hero | Explore | IMPLEMENTED AND VERIFIED |
| Camera after scrolling to y 318 | Z 4.400 to 4.258 | IMPLEMENTED AND VERIFIED |
| Manufacturing links | 4, with the machinery disclaimer | IMPLEMENTED AND VERIFIED |
| Rail scale | 0 at y 4748, 0.404 at y 5198 | FIXED AND VERIFIED |
| Fluid still after the hero left the screen | `live`, frames differed, page canvas count 1 | IMPLEMENTED AND VERIFIED |
| Product cursor | View product | IMPLEMENTED AND VERIFIED |
| Product progress | `aria-valuenow` 100 | IMPLEMENTED AND VERIFIED |
| Molecule viewer | `Interactive visualization`, 1 canvas | FIXED AND VERIFIED |
| Reduced motion | No hero canvas, tier `off`, fluid `static`, cursor `display:none` | IMPLEMENTED AND VERIFIED |
| 390×844 | No hero canvas, 4 links, overflow 0, tier `light` | IMPLEMENTED AND VERIFIED |
| WebGL `getContext` blocked | Field `svg`, canvas absent, mark present | IMPLEMENTED AND VERIFIED |
| Route loop | Returned to `/` after products, about, and manufacturing | IMPLEMENTED AND VERIFIED |
| Console | Hydration mismatch messages from `next dev`. No shader compile error was recorded | PARTIAL |
| Firefox | Not installed | BLOCKED |
| WebKit | Not installed | BLOCKED |
| A physical phone | Not available. 390 px is an emulated viewport | BLOCKED |

Screenshots:

- `docs/evidence/effects-pass/effects-hero.png`
- `docs/evidence/effects-pass/effects-manufacturing.png`
- `docs/evidence/effects-pass/effects-fluid-canvas.png`
- `docs/evidence/effects-pass/effects-fluid.png`
- `docs/evidence/effects-pass/effects-mobile.png`

The hero still shows the original company footage, the pause control, and the study inset. The manufacturing still keeps the caption “Concept visualization · not company photography”. The mobile frame has no WebGL inset. The red “1 Issue” badge is the Next.js development overlay.
