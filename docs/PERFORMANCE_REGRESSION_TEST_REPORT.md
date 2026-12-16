# Performance regression checks

Status: PARTIAL

`tests/performance-pass.test.mjs` checks:

- Header loads `Search` through `next/dynamic` and renders it only when `searchReady` is set.
- Viewports at or below 1050px remove the header backdrop filter.
- A hidden custom cursor does not keep `will-change`.
- `HeroField` still dynamic-imports the scene.
- The facility film keeps `preload="none"`.

A headless Edge script, `scripts/search-open-check.mjs`, opened search on `/about-us`. The dialog was open and one input was present. Search-named requests before the click: 0.

`scripts/performance-sample.mjs` writes the development sample used as before/after evidence. It does not assert a score.

Lighthouse CI, Playwright memory-leak loops, CPU throttling, and a production bundle analyzer were not added. Existing functional tests were not weakened. `npm test` finished with 302 passed, 0 failed. `npx tsc --noEmit` exited 0.
