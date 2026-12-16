# GPU and performance

Date: 2026-12-16. Headless Edge on this workstation. Dev server, not a production build.

| Check | Result | Status |
| --- | --- | --- |
| Frame callbacks with the hero shader running | 61 callbacks in 1000 ms | IMPLEMENTED AND VERIFIED |
| Shader programs on the hero canvas | 6 | IMPLEMENTED AND VERIFIED |
| Simultaneous WebGL canvases on the manufacturing still | 1. The hero field had switched to `svg` | IMPLEMENTED AND VERIFIED |
| Hero pixel ratio | Still capped at 1.35, or 1 when simplified | IMPLEMENTED AND VERIFIED |
| Fluid texture | Canvas width capped at 480 px | IMPLEMENTED AND VERIFIED |
| Hidden tab and off-screen fluid canvas | Context is deleted and lost when the block leaves the viewport or the document is hidden | IMPLEMENTED AND VERIFIED |
| Quality tier | Desktop `high`. Reduced motion `off`. 390 px `light` | IMPLEMENTED AND VERIFIED |
| JS heap across `/products`, `/about-us`, `/manufacturing`, then `/` | 116,890,124 bytes before the loop, 154,811,433 after | PARTIAL |
| Production Lighthouse | Not run | NOT IMPLEMENTED |
| Firefox and WebKit | Not installed | BLOCKED |

The heap rose by about 38 MB in `next dev` across four loads. That is not evidence of a leak, and it is not evidence that production is clean. A production soak was not run.

The hero pauses its frameloop when the study is paused, off screen, hidden, or yielded to an opt-in viewer. Those guards were already in `HeroField.tsx` and were left in place.

Particle counts are 42 or 16. The page does not start a second WebGL context while the hero canvas is live.

Status for the measurements that were actually taken: IMPLEMENTED AND VERIFIED. The heap conclusion stays PARTIAL.
