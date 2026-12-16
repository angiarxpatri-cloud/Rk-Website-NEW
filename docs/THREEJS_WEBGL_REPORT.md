# Three.js and WebGL report

Date: 2026-12-16. Stack already in the app: `three` 0.179, `@react-three/fiber` 9, `@react-three/drei` 10. No new 3D package was installed.

## Scenes

| Scene | How it starts | What rendered | Fallback |
| --- | --- | --- | --- |
| Homepage hero study | Automatic on a wide desktop when motion is allowed and WebGL exists | Edge drawing buffer 258×146. Context was not lost. Two canvas screenshots 600 ms apart differed, so the scene was changing | SVG mark when WebGL is missing, the viewport is under 1180 px, motion is reduced, or the device is weak |
| Vial, molecule, industrial, quality | Still opt-in through `SceneFrame` | The vial section in `final-vial.png` shows the static concept until Explore 3D | Existing poster or text alternative |
| Globe | Opt-in, then spin while resumed | Edge status `Interactive visualization`. Buffer 980×735. Context not lost. A drag changed the screenshot | `globe-poster.webp` until the canvas is ready |

WebGL blocked on purpose (`HTMLCanvasElement.getContext` returns null for WebGL): `docs/evidence/motion-pass/webgl-fallback.json` records `field: "svg"`, `canvas: false`, and the caption “Conceptual orbital study. Not a chemical structure or a product.”

## Context rules

The hero study does not emit `rk-scene-activity`, so it does not pause the company film. When an opt-in viewer does emit that event, the hero canvas unmounts. Opt-in scenes still use `frameloop="demand"`. The hero uses `always` only while its pause control is off and the canvas is on screen.

## Not run

Firefox and WebKit are not installed. A phone GPU was not available. The Edge drawing buffers are the runtime proof.

## Status

Hero and globe contexts: **IMPLEMENTED AND VERIFIED** in Edge.

Other installed browsers: **BLOCKED**.
