# Performance optimization

Overall status: PARTIAL

Recovery checkpoint before these edits: `f53e8f4`.

## Implemented

- Search is a dynamic client import and mounts only after the visitor opens search. Verified on `/about-us` in headless Edge: dialog open, one field, no search request before the click.
- Header `backdrop-filter` is removed at widths up to 1050px.
- The custom cursor uses `will-change: transform` only while it is shown.
- Source guards in `tests/performance-pass.test.mjs` keep the hero scene split and `preload="none"` on the facility film.

## Preserved

Premium motion, the homepage WebGL field, the globe, shaders, particles, and Lenis stay in place. One Lenis owner. No pinned scroll. No second animation engine. The corporate video files were not rewritten. No public deploy. No production database write.

## Measured

Development baseline and after sample are in `docs/evidence/performance/before/` and `docs/evidence/performance/after/`. Inner-route script transfer changed by about 1 KB. Homepage script transfer is not comparable because the after run started the hero canvas. No production score is claimed.

## Suite

`npx tsc --noEmit` exited 0. `npm test` finished with 302 passed, 0 failed. That includes the three checks in `tests/performance-pass.test.mjs`.
