# Remaining visual blockers

Date: 2026-12-16. Local only. Not deployed.

| Item | Status | Why it remains |
| --- | --- | --- |
| Hero shaders, particles, and camera | IMPLEMENTED AND VERIFIED | Edge recorded 6 programs, moving frames, pointer response, and camera Z 4.400 to 4.258 |
| Manufacturing ripple and capability path | IMPLEMENTED AND VERIFIED | One canvas, frames differed, four published capability links |
| Manufacturing rail scrub | FIXED AND VERIFIED | Scale reached 0.404 inside the story |
| Molecule viewer | FIXED AND VERIFIED | Opened to an interactive canvas |
| Cursor, product progress, tiers, reduced motion, blocked WebGL | IMPLEMENTED AND VERIFIED | See `INTERACTIVE_VISUAL_TEST_REPORT.md` |
| Enquiry form polish | PARTIAL | Focus and busy styles only. Success still depends on a real reference. Labels were not rebuilt |
| Dev hydration messages | PARTIAL | Still reported by `next dev`. Pages rendered. Not fixed in this pass |
| Heap after four loads | PARTIAL | Rose from about 117 MB to about 155 MB in the dev server. Not a production soak |
| Gallery keyboard on the manufacturing page | PARTIAL | Arrow handling is in `CapabilityGallery.tsx`. The homepage does not render that gallery, so this pass did not press those keys |
| SVG path crossfade | PARTIAL | Paths are in `ScientificMark.tsx`. Their stroke animation was not frame-compared |
| Section seams and stat rings | PARTIAL | Present in CSS and the homepage facts. They were not isolated in a screenshot |
| Dated corporate timeline | NOT IMPLEMENTED | The about source has no verified year-by-year history |
| Globe routes | NOT IMPLEMENTED | No verified export routes. The globe test still forbids invented connections |
| Real product 360 | NOT IMPLEMENTED | Building one would invent packaging |
| Bloom, shadow maps, and a page-wide particle field | NOT IMPLEMENTED | They would add another expensive pass beside the film |
| Firefox | BLOCKED | Not installed |
| WebKit | BLOCKED | Not installed |
| Physical devices | BLOCKED | Only a 390 px Edge viewport |
| Public deploy | NOT IMPLEMENTED | Not requested |

Checkpoint before this pass: `74e90c3`.
