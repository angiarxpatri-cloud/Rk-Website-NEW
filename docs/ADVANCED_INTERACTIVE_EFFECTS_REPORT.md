# Advanced interactive effects

Date: 2026-12-16. Local dev server `http://127.0.0.1:3040`. Nothing was deployed.

Recovery checkpoint before these edits: `74e90c3`.

Browser: Microsoft Edge, headless, 1440×900 unless noted. Firefox and WebKit are not installed. Evidence is in `docs/evidence/effects-pass/`.

| Feature | Previous status | Implementation | Placement | Browser evidence | Desktop | Mobile | Fallback | Performance | Remaining issue | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hero shader field, fresnel capsule, pointer particles | Procedural meshes, no custom GLSL | `ShaderMaterial` plane, point shader, fresnel capsule shader in `HeroFieldScene.tsx` | Homepage film inset | 6 programs, frames differed, pointer X −0.907 then 0.907 | Tier `high` | Canvas not mounted | SVG mark when WebGL is blocked | 61 `requestAnimationFrame` callbacks in 1 second on this Edge session | Not a GPU profiler trace | IMPLEMENTED AND VERIFIED |
| Scroll-linked hero camera | Rotation only | Camera Z eases from 4.400 toward the hero scroll | `#facility-hero` | After `scrollY` 318, camera Z was 4.258 | Yes | Scene not mounted | No camera when the canvas is absent | Same canvas as the hero | The inset is small, so the move is subtle | IMPLEMENTED AND VERIFIED |
| Manufacturing image shader | Static concept image | One WebGL ripple canvas in `FluidStill.tsx`, only while the hero canvas is gone | Homepage manufacturing story | `data-fluid=live`, one canvas, two frames differed | Yes, after the hero unmounts | Tier `light`, shader not started | Original image remains; caption stays | 480 px wide texture cap | Ripple amplitude is intentionally small | IMPLEMENTED AND VERIFIED |
| Capability path | Rail only | `ProcessFlow.tsx` links the published capability names | Manufacturing section | 4 links. Copy says it is not a photograph of machinery | Horizontal list | Same 4 links, overflow 0 | Links work with CSS animation off | SVG stroke, not WebGL | Not a model of factory equipment | IMPLEMENTED AND VERIFIED |
| Manufacturing rail scrub | Code present, not measured in range | Existing GSAP scrub | `.chapter-story` | Scale 0 at y 4748 and 0.404 at y 5198 | Desktop fine pointer | Transform cleared under 1050 px | Reduced motion keeps the bar full width via existing CSS | Scrub, no pin | Range is tied to the story block | FIXED AND VERIFIED |
| Context cursor | Labels for film, gallery, product | Extended labels: Explore, Play video, View image, View product, Drag | Public layout | Hero reported Explore. A product card reported View product | Fine pointer only | Stylesheet hides it for coarse pointers | `display:none` under reduced motion | One rAF while moving | Touch hover was not separately exercised | IMPLEMENTED AND VERIFIED |
| Product rail position | Buttons only | Keyboard arrows and a progress bar | Homepage catalog rail | `aria-valuenow` reached 100 after scrolling the rail | Yes | Native horizontal scroll | Reduced motion uses `auto` scroll | DOM scroll, not a pin | Short lists reach the end quickly | IMPLEMENTED AND VERIFIED |
| Molecule viewer helix | Code present, viewer not opened | Existing opt-in scene | Homepage molecular section | Status `Interactive visualization`, canvas count 1 | Opt-in | Same opt-in control | Static poster until activated | `frameloop="demand"` | Helix meshes were not counted in the DOM | FIXED AND VERIFIED |
| Published counters | Numbers already counted | Decorative ring beside numeric counts only | Homepage facts | Source keeps the accessible number | Ring draws once | Ring hidden under 768 px | Reduced motion draws the ring immediately | CSS stroke | Ring is not a percentage of capacity | IMPLEMENTED AND VERIFIED |
| Quality tiers | Motion mode only | `effectsTier` plus `data-fx-tier` | `.rk-public` | Desktop `high`, reduced `off`, 390 px `light` | High on this machine | Light | Off disables the hero canvas | No extra canvas in light or off | Save-data was not simulated | IMPLEMENTED AND VERIFIED |
| Dated company timeline | No dated history in the about source | Not added | — | — | — | — | — | — | Inventing years would be false | NOT IMPLEMENTED |
| Globe route lines | Forbidden | Still absent | Global presence | Previous globe check still applies | — | — | — | — | No verified export routes | NOT IMPLEMENTED |
| Product 360 or new packaging | Opt-in conceptual vial | Not added | — | — | — | — | — | — | No licensed turntable of real packs | NOT IMPLEMENTED |
| Floating form labels | Existing enquiry form | Focus outline and busy opacity only | Contact form CSS | Not submitted | CSS | CSS | Success still requires HTTP 201 and a reference | — | Labels were not rebuilt | PARTIAL |
| Hydration messages | Already present in `next dev` | Unchanged | Dev overlay | Three console patterns. Pages still rendered. “1 Issue” badge is the dev overlay | Seen | Seen | — | — | Not isolated to one component | PARTIAL |
| Firefox and WebKit | Not installed | — | — | — | — | — | — | — | Browsers absent | BLOCKED |

Unit tests after the edits: 297 passed, 0 failed. `tsc --noEmit` produced no errors.
