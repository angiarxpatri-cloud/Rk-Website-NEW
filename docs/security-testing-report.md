# V7 actual testing — 14 December 2026

| Check | Status | Actual result |
|---|---|---|
| Regression + security suite | PASS | `npm test`: 67 passed, 0 failed, 0 skipped (52 existing + 15 new). Includes pure policy, source wiring assertions and local filesystem tests; not 67 end-to-end tests. |
| TypeScript syntax | PASS | 62 TS/TSX files parsed with globally installed TypeScript, zero syntax errors. |
| SEO source inventory | PASS | 68 routes, 55 eligible, 13 excluded; zero missing/duplicate title, description or canonical records. |
| Dependency registry | FAIL | `npm view next version` failed EAI_AGAIN (DNS); `npm install --ignore-scripts --package-lock-only` timed out at 15s. |
| npm audit | FAIL | ENOLOCK; no resolved dependency audit. |
| Lint | FAIL | `npm run lint` has no configured script; add approved ESLint config, do not claim pass. |
| Semantic TypeScript | FAIL | TS2307 missing Next.js/React/types; errors cannot be fully assessed without dependencies. |
| Production build | FAIL | `next: not found`. |
| MongoDB runtime | NOT TESTED | Driver unavailable; no test database credentials/access. No writes. |
| Staging HTTP smoke / E2E | NOT TESTED | No running Next.js app; new `security:smoke` loopback-only runner provided. |
| CSP browser test, Lighthouse, accessibility, WebGL, SMTP, restore | NOT TESTED | Require working staging environment. |

## Commands on authorized isolated staging only
```
npm install
npm audit --audit-level=high
npm ls next react react-dom sharp
npm ci
npm test
npm run check:syntax
npm run typecheck
npm run build
```
Run isolated database tests with separate `MONGODB_TEST_URI`, `MONGODB_DB=rklifecare_test` and `RK_ENV=test` (do not use production credentials). Configure `CMS_ENABLED=true`, initialize staging accounts and seed only after backup. With test app running: `npm run security:smoke -- --url=http://127.0.0.1:3000` and `npm run seo:check -- --url=http://localhost:3000 --expect-noindex` (match configured URL). Smoke runner does not submit customer enquiries or guess credentials, and rejects non-loopback URLs. Run `npm run backend:integration` with test environment configuration; this test creates and removes only its own isolated test collection. Verify exact 401/403/404s for roles, no-store headers, malformed/oversized requests, cookie rotation, 30-minute idle, logout, password update, reauth, archive/publish, user deactivation, file safety, private files and real CRM/SMTP workflows. Use test recipients only. Review previous V6/V5 tests and reports. Do not run destructive attack or load tests against production.

Content SHA-256 (V6 and V7 identical): `11d34866a4dd643685a75af01028e91ccadbb9a8395c259a3151c87945dd3ebc`. All 157 baseline archive paths retained.
