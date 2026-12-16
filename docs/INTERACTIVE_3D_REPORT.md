# Interactive 3D report

Date: 2026-12-16.

The models are procedural studies. They are not photographs of RK Life Care equipment, not verified chemical structures, and not product specifications. The globe uses the existing Natural Earth texture and only the published company references: New Delhi and Jhajjar.

## Homepage study

`HeroFieldScene` builds spheres, line segments, torus rings, a short helix, and one capsule from code. Pointer movement yaws the group. Scroll of `#facility-hero` pitches it. A Pause study control stops the spin.

Edge, 1440×900:

- `data-hero-field` was `live`
- Drawing buffer 258×146
- Context not lost
- Screenshots 600 ms apart were not identical
- The film frame and the headline stayed on screen (`docs/evidence/motion-pass/final-hero.png`)

Chrome’s earlier capture (`chrome-home.png`) showed the same inset over the film before it was moved into the frame.

## Globe

After Explore 3D, Edge reported `Interactive visualization`. The buffer was 980×735. Dragging the canvas changed the image. The directory still listed two references, both in India, and the page still says country-level export markets are not published (`final-globe.png`).

A decorative ring rotates with the earth. It is not a shipping route. `tests/module13-global.test.mjs` still forbids a line or the word “arc” in `GlobeScene.tsx`. No route records exist, so no connection was drawn.

Status of route arcs: **NOT IMPLEMENTED**.

## Molecule page scene

The existing opt-in molecule scene gained an abstract helix of small spheres. It was not opened in this browser pass. Status: **PARTIAL**.

## Status

Homepage study and globe interaction: **IMPLEMENTED AND VERIFIED** in Edge.
