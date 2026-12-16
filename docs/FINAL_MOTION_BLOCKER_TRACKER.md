# Final motion blocker tracker

Date: 2026-12-16. Local dev server only. Nothing was deployed.

| Item | Status | Note |
| --- | --- | --- |
| Git checkpoint before the motion edits | IMPLEMENTED AND VERIFIED | `743a030` |
| Unit tests after the edits | IMPLEMENTED AND VERIFIED | 293 passed, 0 failed |
| Homepage WebGL study | IMPLEMENTED AND VERIFIED | Edge buffer 258×146, frames changed, context kept |
| Globe interaction | IMPLEMENTED AND VERIFIED | Edge buffer 980×735, drag changed the frame, only Delhi and Jhajjar |
| Route navigation | IMPLEMENTED AND VERIFIED | Products, history, direct URL, and a rapid click rendered content |
| Curtain frame sequence | PARTIAL | Element is non-blocking; frames were not recorded |
| ScrollTrigger progress | IMPLEMENTED AND VERIFIED | Scale followed `scrollY` 0 → 2200 → 4196 |
| Lenis on the desktop | IMPLEMENTED AND VERIFIED | Class present while scroll position changed |
| Reduced motion | IMPLEMENTED AND VERIFIED | No hero canvas, no Lenis |
| WebGL unavailable | IMPLEMENTED AND VERIFIED | SVG fallback, caption present, canvas absent |
| Mobile layout at 390 px | IMPLEMENTED AND VERIFIED | No hero canvas, menu opened, overflow 0 |
| Horizontal overflow | FIXED AND VERIFIED | 0 px after the footer mark was clipped |
| Manufacturing rail scrub | PARTIAL | Not in the scrolled range that was measured |
| Molecule helix in the opt-in viewer | PARTIAL | Code is in the scene; the viewer was not opened |
| Globe route lines | NOT IMPLEMENTED | No verified routes. The globe test forbids invented connections |
| Hydration warnings in `next dev` | PARTIAL | Three console messages. Pages still rendered |
| Memory leak conclusion | PARTIAL | Heap rose about 3.5 MB over five loads. Not a long soak |
| FPS and Lighthouse | NOT IMPLEMENTED | Not run in this pass |
| Firefox | BLOCKED | Browser not installed |
| WebKit | BLOCKED | Browser not installed |
| Physical phone or tablet | BLOCKED | Only an emulated 390 px Edge viewport |
| Public deploy | NOT IMPLEMENTED | Not requested |

Evidence files: `docs/evidence/motion-pass/final.json`, `webgl-fallback.json`, `final-hero.png`, `final-globe.png`, `final-mobile.png`, `final-vial.png`.
