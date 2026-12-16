# Mobile motion report

Date: 2026-12-16. Edge, emulated viewport 390×844, touch enabled. A physical phone was not used.

## Rules

The hero canvas does not mount below 1180 px, under reduced motion, when WebGL is missing, or when the CMS motion mode is off or light. Below that width the film poster and the headline remain. Card tilt and the icon nudge are limited to a fine pointer. The manufacturing rail is fully drawn instead of scrubbed. Lenis stays desktop-only, as before.

## Measurement

| Check | Result |
| --- | --- |
| Hero field in the DOM | Absent (`final.json` `mobile.field` false) |
| Menu after the Open menu control | Dialog `open` was true once the page had hydrated |
| Horizontal overflow | 0 |
| Reduced motion at 1440 px | No hero field, Lenis class absent, overflow 0 |
| Screenshot | `docs/evidence/motion-pass/final-mobile.png` shows the film poster, the headline, and the menu button. The 3D inset is not on that layout |

An earlier click before hydration left the menu closed. That was timing in the test, not a second code path. The later click after 1.2 s opened it.

## Status

**IMPLEMENTED AND VERIFIED** for the emulated phone width in Edge.

Physical devices, Firefox, and WebKit: **BLOCKED** (not available in this session).
