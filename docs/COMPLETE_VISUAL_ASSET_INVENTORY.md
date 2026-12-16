# Complete visual asset inventory

The public image tree was hashed on 2026-12-16. `scripts/image-duplicate-audit.mjs` read 115 raster files under `public/`. SVG files were not hashed.

Exact SHA-256 duplicate groups: 0.

Difference-hash pairs within distance 6: 115. All 115 are responsive sizes of the same filename stem (`-480`, `-768`, `-960`, or `-mobile`). Cross-family pairs at that distance: 0.

The registry is `docs/media-asset-manifest.json`. New files are registered there with `aiGenerated: true` and a matching entry in `src/media-fingerprints.mjs`. The unit test that counts generated derivatives now expects 30 files (the previous 18 plus these 12).

`docs/module02-media-audit.json` is still the older snapshot. It still lists `/visuals/studio-glass.webp` on two homepage sections. That array was not emptied by editing the JSON. The live science-study section no longer uses that file. The vial poster and the unused cinematic hero still name `studio-glass`.

Authentic logo, corporate video, and published product photographs were not replaced.
