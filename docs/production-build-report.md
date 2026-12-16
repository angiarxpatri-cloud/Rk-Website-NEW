# Production build report


| Check | Result | Evidence |
|---|---|---|
| Node test suite | PASS | 80/80; 0 failed, 0 skipped (67 baseline tests including one adapted source assertion; 13 added) |
| TS/TSX parse | PASS | 65 files, 0 syntax errors (global TypeScript parser, not semantic check) |
| Original content integrity | PASS | SHA-256 matches V7: 11d34866a4dd643685a75af01028e91ccadbb9a8395c259a3151c87945dd3ebc |
| Source route inventory | PASS | 111 entries: 68 baseline public, 28 admin, 9 API patterns, 6 additional/conditional |
| Live route audits | NOT TESTED | 0 live routes |
| Seed dry run | PASS | 92 planned records; no database writes |
| SEO static inventory | PASS | 68 records; 55 eligible, 13 excluded; 0 missing/duplicate titles, descriptions, canonicals |
| Dependency install | FAIL | npm install timed out after 15 seconds; no dependencies/lockfile |
| npm ci | FAIL | EUSAGE, missing lockfile |
| npm audit | FAIL | ENOLOCK |
| Lint | FAIL | eslint unavailable |
| Semantic typecheck | FAIL | missing Next/React and other dependency declarations; full semantic error set unresolved |
| Build | FAIL | next not found |
| Browser runner | FAIL | playwright package not installed; no browser assertions executed |
| MongoDB integration | NOT TESTED | no isolated connection configured; no database writes |
| Production startup, smoke, WebGL, GSAP, cross-browser, accessibility, Lighthouse | NOT TESTED | actual app not runnable |


No production deployment authorized.
