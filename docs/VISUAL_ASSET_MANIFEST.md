# Visual asset manifest — this transformation pass

Date: 2026-12-16. Status: **PARTIAL**.

Eleven supplied pictures were converted to WebP families at `public/visuals/supply-*.webp` and registered in `docs/media-asset-manifest.json`. Each family is used once. Four supplied pictures were not published. See `docs/IMAGE_GENERATION_PENDING_MANIFEST.md`.

## Preserved

- Corporate film `/videos/facility-story.mp4`. Checksum recorded by the existing film test. The file was not overwritten.
- Homepage film poster and facility hero poster stay on their existing paths. The poster is labeled as an AI-generated conceptual cover.
- Gallery film card uses the preserved video. The second gallery card, “Scientific glass study”, is labeled as a generated concept and not a photograph of an RK Life Care facility, product, or laboratory.
- Product listings continue to use published catalog data. No product label artwork was created.

## Duplicate still open

`docs/module02-media-audit.json` still lists one legacy reused family:

| Family | Placements |
|---|---|
| `/visuals/studio-glass.webp` | `/` science-study section; `/` scientific-visualization |

`exactDuplicateHashes` in that audit is empty. The family is two placements of one registered study, not two identical unrelated files. `tests/v15-art.test.mjs` requires `visual:'studio-glass'` in `components/CinematicHero.tsx` and the file `public/visuals/studio-glass-mobile.webp`. Those strings were not removed.

## Generated family already in the tree

`public/images/ai-generated/media/media-science.webp` and its 960 and 480 derivatives remain the gallery concept, captioned as not a photograph. They were not regenerated.

## Unsuitable replacement that did not happen

Facility frames were not taken from the corporate video. Competitor photography was not copied. No certificate graphic was drawn.
