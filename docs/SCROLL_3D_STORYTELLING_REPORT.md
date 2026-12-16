# Scroll and 3D storytelling

Date: 2026-12-16.

No new pinned sections were added. `components/Motion.tsx` still has one Lenis instance and no `pin:true`.

| Piece | Previous | What changed | Evidence | Status |
| --- | --- | --- | --- | --- |
| Hero camera | Scroll tilted the group | Camera Z eases with the hero’s position. Group scale also eases in from 0.78 | Z 4.400 at rest, 4.258 at `scrollY` 318. Canvas stayed `live` | IMPLEMENTED AND VERIFIED |
| Hero objects | Always at full scale | Scale follows a short entrance plus a small scroll term | Same session as the camera reading | IMPLEMENTED AND VERIFIED |
| Manufacturing rail | Scrub existed, outside the earlier sample | Unchanged GSAP scrub | `docs/evidence/effects-pass/rail.json`: scale 0 at y 4748, scale 0.404 at y 5198 | FIXED AND VERIFIED |
| Capability path | None | Links built from `data.manufacturing` | 4 links. Names on screen: Dry injection manufacturing, Generic product manufacturing, Injection manufacturer in India, Veterinary injection manufacturing. Disclaimer is visible | IMPLEMENTED AND VERIFIED |
| Molecule scene | Helix code was unopened | Opened the existing viewer | Status `Interactive visualization`, one canvas | FIXED AND VERIFIED |
| Horizontal product browse | Native rail | Arrow keys and a progress bar | Progress value reached 100. Screenshot `effects-fluid.png` shows the published product names | IMPLEMENTED AND VERIFIED |
| Dated corporate timeline | No verified years in the about source | Not created | — | NOT IMPLEMENTED |
| Globe connections | No verified routes | Not created | — | NOT IMPLEMENTED |

The manufacturing illustration remains the existing concept image. The on-screen caption says it is not company photography. The process path is a list of published capabilities, not a claim about specific machines.

Desktop scroll used `window.scrollTo` and element scrolling. Playwright wheel input is not treated as proof, because Lenis does not reliably follow it.

Mobile at 390 px still shows the four capability links and does not mount the hero canvas. Overflow measured 0.
