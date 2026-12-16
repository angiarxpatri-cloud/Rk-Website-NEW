# Three.js and GPU

Status: PARTIAL

No production WebGL trace and no GPU memory counter were collected. Chromium `performance.memory` is JavaScript heap only.

## Already in the scenes

- The homepage field is a separate client chunk. It mounts only when the viewport is at least 1180px wide, motion is allowed, and reduced motion is off. It unmounts when offscreen, when the tab is hidden, or when another opt-in scene is active.
- The baseline homepage sample had 0 canvases. The later sample had 1 canvas and 5,162,709 script bytes, because that run initialized the field. Those two homepage rows are not a before/after of the same workload.
- Globe, molecule, vial, and related scenes keep their existing geometries. No mesh was simplified in this pass, and no scene was replaced with a static image.
- Draw calls, triangle counts, texture compression, and shadow maps were not re-profiled.

## This pass

Under 1050px, `.rk-public .header` no longer uses `backdrop-filter`. The custom cursor keeps `will-change: transform` only while it is visible.

Adaptive pixel ratio and frameloop `demand` on the globe were already present and were not changed.
