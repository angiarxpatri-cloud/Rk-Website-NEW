# Final image duplication report

Date: 2026-12-16.

## Registry

`node scripts/module02-media-validate.mjs` on the previous tree reported:

- 82 registered rows
- 5 generated families
- 0 exact duplicate hashes
- 0 perceptual candidates
- 0 validator errors
- 1 legacy reused family

That validator reads `docs/module02-media-audit.json`. It does not re-render the site. This pass did not change image bytes, so those figures still describe the files.

## Reused placement

`/visuals/studio-glass.webp` is recorded on:

- `/` science-study
- `/` scientific-visualization

`components/CinematicHero.tsx` is also required by `tests/v15-art.test.mjs` to keep `visual:'studio-glass'`. Replacing that key would fail a valid test. No new image was generated in this pass, and the audit array was not edited to hide the reuse.

The corporate film file was not overwritten.

`media-science` remains a labeled concept used only on `/gallery`. It is not presented as a facility photograph.

## Other checks

- The live crawl requested HTML pages, not every image URL.
- No broken image response was separately probed in this pass.
- Low-resolution and stretched-image review was not repeated beyond the existing audit, which lists `lowResolutionMasters` as empty.

Status: PARTIAL.

Prompts still required for the two shared homepage placements are in `docs/MASTER_IMAGE_ASSET_AUDIT.md`.
