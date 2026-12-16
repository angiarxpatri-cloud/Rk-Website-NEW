# RK Life Care V8 — QA sign-off (0.8.0)

**Decision: NOT APPROVED FOR PRODUCTION.** This is a targeted repair of V7, not a full end-to-end certification. Original pharmaceutical data and existing design assets were retained. No live server, DNS, MongoDB, or customer data was changed.

## Actual results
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

## Issue closure
17 tracked issues: 12 source fixes (FIXED, runtime verification outstanding), 3 BLOCKED, 2 OPEN. No issue is declared end-to-end VERIFIED. Full reproduction, expected/actual behavior, severity, paths and tests are in bug-register.csv.

## Module-wise release status
| Module | Status | Evidence / outstanding verification |
|---|---|---|
| Public website, catalog, blog | PARTIAL | Catalog and pagination pure tests; source recovery and UI refinements; live rendering pending |
| 3D / GSAP / responsive | PARTIAL | Observer fallback and CSS source changes; live animation, screen widths and screenshots pending |
| Admin and CRM | PARTIAL | Optimistic lead updates added; real role/CRUD, mobile and concurrent writes pending |
| Auth / authorization | PARTIAL | Prior tests preserved; real login, revoked session and object-level matrix pending |
| MongoDB / API / CMS | PARTIAL | Publication route policy and lead version guards tested; no DB/API runtime verification |
| Media / certificates | PARTIAL | Local certificate image authorization source fix; upload and private access runtime pending |
| Enquiry / quotation | PARTIAL | Idempotency/selection behavior tests; quote calculations baseline tests; full persistence and PDF pending |
| Notifications / worker / email | NOT TESTED | Existing code retained; safe SMTP configuration and restart scenarios pending |
| WhatsApp | NOT IMPLEMENTED | No official integration in baseline |
| SEO | PASS (static only) | Source inventory verified; live SEO and ranking not measured |
| Accessibility / security | PARTIAL | Focus styling and existing security tests; manual/automated browser testing, lockfile audit and full access checks pending |
| Performance | NOT TESTED | No before/after LCP, INP, CLS, FPS, memory, Lighthouse measurements |
| Backup/restore | NOT TESTED | Existing documented procedure; automated backup and test restore not verified |
| Production build | FAIL | Missing dependencies and lockfile |

## Local verification procedure (Windows Server 2019)
1. Extract V8 to a new directory. Keep the live site intact. Run `npm install`, review and retain the generated lockfile, then `npm ci`, `npm audit --audit-level=high`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`. Do not suppress errors. The added ESLint/Playwright dependency compatibility is unverified until installation.
2. Copy `.env.example` to `.env.local`, configure only the isolated `rklifecare_test` database, `RK_ENV=test`, `MONGODB_TEST_URI`, CMS, a dedicated test media folder outside the application, and matching SITE_URL/ADMIN_ORIGIN. Keep SMTP and enquiry submission disabled initially. Run `npm run backend:check`, `npm run backend:indexes`, `npm run cms:seed` (dry run), verify backup, then apply seed if authorized. Use existing CMS init procedure with a unique test admin.
3. Start the built app on loopback `npm run start -- -p 3100` (if free); set SITE_URL and ADMIN_ORIGIN to the same loopback origin before building. For auth over HTTPS, configure isolated HTTPS staging; do not weaken Secure cookies. Run `npm run security:smoke -- --url=http://127.0.0.1:3100`, `npm run seo:check -- --url=http://127.0.0.1:3100 --expect-noindex`.
4. Install browser engines `npx playwright install chromium firefox webkit`. Run `npm run test:e2e -- --url=http://127.0.0.1:3100 --all-engines`. Runner is read-only and attempts 68 baseline routes plus login at 12 widths; checks response, overflow, image attributes, errors and links; captures selected screenshots. It uses reduced motion and is not an authenticated workflow or accessibility suite. Inspect actual images manually; test animations with reduced motion off, use axe and keyboard testing separately. Baseline routes archived in CMS should be reported as expected differences and confirmed, not hidden.
5. With `RK_ENV=test`, configure `MONGODB_TEST_URI` and run `npm run backend:integration`; existing integration test uses a temporary collection in a dedicated test database. Enable enquiry submissions only in isolated test mode; test valid, invalid, duplicate and edited retries. Test each role, product publication and archive, blog, contact, navigation, certificate, upload, private downloads, two concurrent lead edits (second must get 409), quotation approvals/PDF, sessions and worker failures. Test SMTP only with configured test recipients. Never send test messages to customers.
6. Test backup restore to a separate restore DB, review legal policies and expired certificates, verify content/media and security audit, obtain sign-off. Run production-mode smoke, browser/accessibility and Lighthouse before replacing the current site.

## Decisions and remaining gaps
Native MongoDB and existing CMS architecture retained; no redesign or new production database changes. Added 12-item catalog pagination and confirmed edited retry semantics. Added tooling dependencies but no unverified lockfile. Original site contact was spot-checked against https://www.rklifecare.com/contact-us (source publicly listed phone/email/addresses match); not a full fresh migration. Original photos, full blog articles, full product specifications, approved legal content, advanced admin workflows (password reset, 2FA, careers application, scheduled publishing, backup automation, WhatsApp, full role/object ownership tests) remain unresolved. No new runtime screenshots or performance figures.
