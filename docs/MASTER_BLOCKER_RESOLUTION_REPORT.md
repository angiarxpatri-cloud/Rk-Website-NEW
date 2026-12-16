# Master blocker resolution report

Date: 2026-12-16. Checkpoint before edits: commit `d95fa72` on `recovery/pre-master-completion`. Work is on `work/master-completion` and is not committed beyond that checkpoint.

## Resolved in this pass

### Production build and types

Previous status: live build blocked.

Root cause: TypeScript errors (`homeEditorial` inference, ISO country tuples, editorial and globe callback types, drei `Lightformer` scale, enquiry ref narrowing) and ESLint errors (`no-html-link-for-pages`, unescaped apostrophes, `arguments`, explicit `any`).

Implementation: explicit return types and JSDoc, `CmsValue` for CMS values, `Link` instead of same-app `<a>`, escaped apostrophes, rest args in analytics. ESLint and TypeScript were not disabled.

Files: `src/homepage-policy.mjs`, `src/editorial-policy.mjs`, `src/data/iso-countries.mjs`, `src/service-policy.mjs`, `src/global-policy.mjs`, `src/cms/values.ts`, `components/SceneLighting.tsx`, `components/Enquiry.tsx`, `components/Analytics.tsx`, `components/admin/AdminLogin.tsx`, `app/(public)/layout.tsx`, `app/(public)/page.tsx`, `components/QualityStory.tsx`, and the CMS files that imported `CmsValue`.

Test: `npm run build` (Next.js 15.5.31) twice, the second time after the media-toolbar CSS change.

Result: exit 0. Lint warnings remain for unused symbols and `<img>`. They do not fail the build.

Status: FIXED AND VERIFIED.

### Gallery route hidden when CMS gallery was empty

Previous status: Module 14 NOT IMPLEMENTED.

Root cause: `publishedPaths` and `getPage('gallery')` required CMS gallery items.

Implementation: `/gallery` is always public. The page renders `MediaCenter`. The corporate film is the first item. One labeled generated concept is the second. CMS rows are included only when `galleryIssue` is null.

Files: `src/qa-policy.mjs`, `content/routes.ts`, `src/media-center.mjs`, `components/MediaCenter.tsx`, `app/(public)/[...slug]/page.tsx`, `app/(public)/layout.tsx`.

Test: curl 200; browser showed 2 items; Film filter reduced that to 1; video element reached `readyState` 4.

Result: public media center works without MongoDB. Admin publishing of extra items does not.

Status: PARTIAL.

### Newsletter could be mistaken for a saved subscription

Previous status: not implemented.

Root cause: no API.

Implementation: POST `/api/newsletter` returns 503 when `CMS_ENABLED`, `MONGODB_URI`, or `NEWSLETTER_UNSUBSCRIBE_SECRET` is missing, with the message that no address was saved. The form stays disabled until consent is checked.

Test: live POST returned 503 and that message. Browser showed Subscribe disabled.

Status: BLOCKED for a real subscription. The fail-closed behavior is VERIFIED.

### Windows test path

Previous status: storage assertion expected `/private/rk`.

Root cause: `storagePath` returns `path.resolve`, which is `C:\private\rk` on Windows.

Implementation: the assertion compares `resolve('/private/rk')`. Paths inside the app still throw.

File: `tests/backend.test.mjs`.

Test: `npm test` — 291 passed, 0 failed.

Status: FIXED AND VERIFIED.

### Media search label collided with the placeholder

Previous status: observed on the first production screenshot.

Root cause: the toolbar label was inline with the input.

Implementation: `.media-toolbar label` uses `display:grid` and `gap:6px`.

File: `app/(public)/design-system.css`.

Test: after rebuild, computed style was `grid`. Text bottom 488, input top 496, gap 8px.

Status: FIXED AND VERIFIED.

## Still blocked

### MongoDB

Exact state: `GET /api/ready` returned HTTP 503 and `{"status":"unavailable"}`. No `.env.local`. `CMS_ENABLED` is false in `.env.example`.

Affected: admin login, product CRUD, gallery CMS rows, scheduled article publication, newsletter storage, lead persistence, document uploads.

Attempted resolution: code paths fail closed. No database was created and no production data was written.

Required: an isolated `MONGODB_URI` (not a production database), `MONGODB_DB`, and `CMS_ENABLED=true` only for that isolated instance.

Status: BLOCKED.

### SMTP

Exact state: `SMTP_ENABLED` defaults false. No host, user, or password.

Affected: enquiry notification and customer acknowledgement.

Attempted resolution: none that would pretend to send. Source tests already assert that disabled SMTP queues no deliveries.

Required: SMTP host, port, user, password, from address, and `SMTP_TEST_RECIPIENT` for non-production.

Status: BLOCKED.

### WhatsApp

Exact state: no Business API client. Share links use `wa.me` only. `.env.example` has empty `WHATSAPP_PROVIDER`, `WHATSAPP_TOKEN`, and `WHATSAPP_PHONE_NUMBER_ID`.

Affected: enquiry delivery on WhatsApp.

Attempted resolution: no send was implemented, so no false delivery is reported.

Required: an authorized provider, token, phone number id, and recipient consent.

Status: BLOCKED.

### Live WebGL

Exact state: homepage at 390px emulation had `canvas` count 0. Static-view controls were in the accessibility tree.

Affected: interactive vial, molecule, and globe.

Attempted resolution: did not disable the scenes. Source tests still cover opt-in loading and fallbacks.

Required: a browser session where WebGL context creation succeeds, then a click on the opt-in viewer.

Status: PARTIAL.

### Lighthouse targets

Exact mobile lab result for `http://127.0.0.1:3010/`: Performance 80, SEO 58. See the performance report. Indexing is intentionally off (`SEO_INDEXING` is not true; robots disallow `/`; sitemap urlset is empty). Enabling indexing would conflict with the project’s own non-production deployment gates. It was not enabled.

Status: FAILED against the numeric targets. The measurement itself is VERIFIED.

### npm audit

`npm audit`: critical 1 (`mongodb` driver SRV and OIDC host issues), high 3 (`nodemailer` SMTP command injection, `postcss` CSS stringify, `zod` collection memory). Moderate 10. `npm audit fix --force` was not run.

Status: PARTIAL.

## Not started

Modules 19–25 have no requirements in this repository. No code was added for them.

Status: NOT STARTED.
