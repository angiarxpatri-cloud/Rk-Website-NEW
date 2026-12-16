# Animation performance report

Date: 2026-12-16. This replaces the older module note in this filename with the measurements from the motion pass. The older conclusions are historical.

## What was measured

No Lighthouse run was repeated in this pass. The evidence is the Edge session on the dev server.

| Signal | Result |
| --- | --- |
| Hero drawing buffer | 258×146 |
| Globe drawing buffer | 980×735 |
| Hero context lost | false |
| Globe context lost | false |
| Hero frames 600 ms apart | Different, so the study was updating |
| Horizontal overflow | 0 after the footer mark was clipped |
| JS heap across five route loads in an earlier Edge session | 116,497,506 bytes then 119,978,047 bytes |

The heap delta is about 3.5 MB after five navigations. That is not a leak proof in either direction. Status for memory: **PARTIAL**.

## Choices that limit cost

- The hero canvas unmounts off-screen, in a hidden tab, and while an opt-in viewer is active.
- Device pixel ratio is capped at 1.35, and at 1 on a simpler device.
- Particle count is 36 on a strong desktop and 0 on a simpler one.
- The globe still uses `frameloop="demand"`.
- The new route animation is opacity and clip-path, not a layout property.
- Footer motion is one SVG, not a second WebGL context.

## Dev overlay

Edge logged three hydration warnings from the Next.js dev overlay. The page still painted, navigated, and created both canvases. The captured stack stopped at the Next.js app-router boundary. This was not isolated to one motion component. Status: **PARTIAL**.

## Status

Runtime canvases and overflow: **IMPLEMENTED AND VERIFIED** for this Edge session.

Frame time, FPS, and a production Lighthouse pass: **NOT IMPLEMENTED** in this session.
