# Actual V6 test report — 14 December 2026
| Check | Status | Evidence |
|---|---|---|
| Existing regression and new SEO policy tests | PASS | 52/52 (38 existing + 14 new) |
| Source syntax | PASS | 62 TypeScript/TSX files parsed using installed global TypeScript, zero syntax errors |
| Static inventory | PASS | 68 records, 55 eligible, 13 excluded, no missing/duplicate titles/descriptions/canonicals |
| Original content checksum | PASS | V5 and V6 both 11d34866a4dd643685a75af01028e91ccadbb9a8395c259a3151c87945dd3ebc |
| Redirect configuration | PASS | 2 distinct, permanent, one-hop mappings in policy unit test; HTTP not tested |
| JSON-LD escaping | PASS | Pure serialization test; rendered schema not tested |
| Dependency installation | FAIL | npm install timed out; DNS lookup registry.npmjs.org returned EAI_AGAIN |
| Semantic type check | FAIL | tsc --noEmit executed; missing React/Next/other dependency types. Cannot certify remaining errors |
| Production build | FAIL | next build executed; next executable not found |
| Lint | NOT TESTED | No existing lint configuration/script |
| Browser/live crawl | NOT TESTED | Next runtime and cheerio unavailable; read-only checker provided |
| GSC, GA4, analytics delivery | CONFIGURATION REQUIRED | No credentials or live owner access; consent and event source tests only |
| MongoDB publishing sync | NOT TESTED | No database connection or writes |
| Lighthouse/CrUX/mobile accessibility | NOT TESTED | No V6 runtime measurements |

Run `npm test`, `npm run check:syntax`, `npm run typecheck`, `npm run build`, `npm run seo:inventory`, and `npm run seo:check -- --url=http://localhost:3000 --expect-noindex` after starting the test app. Results of source tests are not end-to-end validation.
