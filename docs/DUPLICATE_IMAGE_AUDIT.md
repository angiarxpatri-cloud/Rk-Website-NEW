# Duplicate image audit

Script: `scripts/image-duplicate-audit.mjs`.

Method: SHA-256 of every raster file under `public/`, plus an 8×9 grayscale difference hash. Pairs with Hamming distance 6 or less are listed as near matches. SVG files are skipped.

Result written to `docs/evidence/image-duplicate-audit.json`.

| Check | Result |
| --- | --- |
| Raster files | 115 |
| Exact duplicate groups | 0 |
| Near pairs | 115 |
| Near pairs that are only size variants of one stem | 115 |
| Near pairs across different stems | 0 |

Responsive variants of one placement are intentional. The script does not delete files.

The older snapshot `docs/module02-media-audit.json` still records one reused family, `/visuals/studio-glass.webp`. That record was not edited. It does not describe the new quality still.
