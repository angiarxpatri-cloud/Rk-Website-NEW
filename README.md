# V18 — Scientific 3D experience (0.18.0)

**NOT READY FOR PRODUCTION.** Start with [V18 scientific 3D report](docs/v18-scientific-3d-report.md). Opt-in vial, molecular and geographic scenes; source-only R3F/GSAP runtime, browser fallback verified. All previous milestones below are historical.

# V17 — Luxury interactive experience (0.17.0)

**NOT READY FOR PRODUCTION.** Begin with [V17 interaction report](docs/v17-interaction-report.md). The original film and backend are preserved; the offline preview is not the live Next.js runtime. Historical reports below describe earlier milestones.

# V14 — Science. Precision. Possibilities. (0.14.0)

**NOT READY FOR PRODUCTION.** Read [V14 visual report](docs/v14-visual-report.md) first. Historical V1–V13 reports remain below. The offline preview is not the actual Next.js runtime. Use a dedicated test database; no live deployment or DNS changes have been made.

# V12 signature campaign (0.12.0) — NOT READY FOR PRODUCTION

See [V12 report](docs/v12-visual-report.md) for current design, evidence and limitations. Earlier reports are historical.

# V11 visual redesign (0.11.0) — NOT READY FOR PRODUCTION

See [V11 visual redesign and testing](docs/v11-visual-redesign.md) for current branding, image provenance, measured results and release blockers. Previous version reports below are historical.

# V10 master handover — NOT READY FOR PRODUCTION

Read [final production sign-off](docs/final-production-signoff.md) and [release notes](docs/release-notes.md) first. This V10 source retains the V9 architecture and previous documentation below as historical context. New supplied logo, homepage count and readiness-gate updates are described in CHANGELOG.md. Do not activate a release without actual dependency, build and staging verification.

# V5 backend upgrade (0.5.0)

**Start with [V5 Windows deployment](docs/windows-server-deployment-v5.md), [environment setup](docs/environment-setup.md), and [final backend audit](docs/final-backend-audit.md).** These supersede earlier V4 environment/database settings. Test only on an isolated RK database. Core workflow code is implemented but runtime/build verification is blocked. Existing V4 documentation below is historical.

# RK Life Care Inc — website redesign

A Next.js App Router source project with a dark scientific visual identity, GSAP scroll animation, procedural React Three Fiber vial, SVG fallback, responsive layouts, data-driven catalog, services, certificates and enquiry route. **Review build, not approved production release.** The original website remains unchanged.

## Run locally (Windows Server 2019 or development PC)

Install a currently supported Node.js LTS release compatible with Windows Server 2019. Use PowerShell in this project folder:

```powershell
node -v
npm -v
npm install
Copy-Item .env.example .env.local
npm test
npm run typecheck
npm run build
npm run dev
```

Open `http://localhost:3000`. If npm reports incompatible packages, resolve and lock the dependency versions before release; do not suppress peer dependency problems. The delivered package ranges have not been installed in the authoring sandbox. Commit the generated package-lock.json after validation. For reproducible deployment use `npm ci` once a lockfile exists.

## Production on Windows Server 2019

1. Copy the project to e.g. `C:\WebHosting\RKLifeCare`. Keep a separate staging environment. Set `SITE_URL=https://your-staging-host.example` in `.env.local` for staging; change to final production domain only on cutover. Keep enquiry disabled until reviewed.
2. `npm install`, `npm test`, `npm run typecheck`, `npm run build`. Run `npm start` (listens on loopback, port 3000). Check `Invoke-WebRequest http://127.0.0.1:3000 -UseBasicParsing`.
3. For an always-on process, configure Windows Task Scheduler at startup under a dedicated low-privilege account with the working directory set to the project, and launch `C:\Program Files\nodejs\npm.cmd start` via cmd.exe or a managed service wrapper. Configure restart on failure and logging; test reboot. Do not use the Administrator account for routine serving.
4. Cloudflare Tunnel: create/use a tunnel in your Cloudflare account; install the connector as a Windows service using Cloudflare's dashboard instructions. Add a public hostname for your staging domain and route HTTP to `127.0.0.1:3000`. Verify DNS, HTTPS, origin reachability and tunnel health. Do not expose port 3000 or database ports publicly. Use a separate hostname first; do not alter existing production DNS until approved. Cloudflare's free plan availability and features may change.
5. Alternative IIS: install URL Rewrite and ARR, enable reverse proxy, proxy the selected HTTPS site to `http://127.0.0.1:3000`, preserve host headers and configure trusted TLS certificates. Verify headers and redirects. Use only one public ingress strategy unless carefully configured.
6. Enable HSTS only after HTTPS is correctly deployed. Configure upstream request limits and per-client rate limiting, WAF/spam protection, monitoring, backups, restricted service permissions, and patching. Confirm actual certificate status and all content with company staff. Run browser, keyboard, reduced-motion, mobile, link, security and Lighthouse checks before launch.

## Enquiries

Default: disabled, with honest 503 response and direct email fallback. To enable local JSON storage, create a directory outside the web root, e.g. `C:\RKLifeCarePrivate\Enquiries`; restrict NTFS permissions to the service account and authorised operators. Set `ENQUIRY_ENABLED=true`, `ENQUIRY_DIR=C:\RKLifeCarePrivate\Enquiries`, and correct `SITE_URL`. Restart the app. The endpoint validates via Zod, caps body length, checks supplied origin, includes a honeypot and a process-wide basic rate limiter, and writes a UUID JSON file before returning success. It does not send email or provide an admin portal. Configure a secure staff review workflow, retention/deletion policy, backups, notification integration and stronger edge abuse controls before enabling. Test valid and invalid submissions on staging; avoid patient data.

## Content and assets

Edit `content/site.json` and `content/routes.ts`. Run `npm run migrate` on a networked machine with company permission to generate `migration-review/inventory.json`; this is a review-only same-origin crawl, not an automatic publication tool. Reconcile every page, original URL, image and document with the inventory; download approved assets locally before replacing the old site (same-domain remote references would otherwise disappear). Replace temporary typographic brand mark with the original approved logo. See `MIGRATION.md` for missing data. Add exact redirects only after verifying legacy URLs.

## Preview

The separately supplied standalone HTML preview shows the visual direction and selected interactions without npm. It uses SVG rather than live WebGL, does not send enquiries, and is not the Next.js server. Use the actual source for integration testing.

## Visual upgrade 0.2.0
See `UPGRADE-REPORT.md` for changed components, test evidence, and the remaining release gates. `npm run check:syntax` runs the TypeScript parser; it is not a substitute for `npm run typecheck`. Keep the V1 project as a rollback copy. The separate V2 HTML preview is an offline design demonstration, not a live Next.js deployment.

## V3 content migration

Version 0.3.0 adds 15 veterinary source listings and 34 confirmed original product paths, 9 blog summaries, 9 gallery references and structured source inventory. This is a partial migration, not a production-ready release. Read `docs/final-content-audit.md` before deployment. `npm run migrate` and `npm run archive:media` create staging inventories on an internet-enabled machine; neither automatically publishes content. Preserve the original website and `/uploads/` before cutover.

## V4 CMS administration

This release adds an opt-in MongoDB CMS and separate `/admin/login` dashboard. Start with `docs/windows-server-deployment.md`, `docs/admin-user-guide.md`, and `docs/admin-testing-report.md`. The old public V3 JSON remains the fallback when CMS is disabled. Run `node scripts/cms-seed.mjs` for a dependency-free migration dry run. Do not enable production CMS until installation, build, integration and security tests succeed. Original V3 limitations remain.

## V6 technical SEO
See docs/final-seo-audit.md, docs/technical-seo.md and docs/seo-launch-checklist.md. `npm run seo:inventory` regenerates baseline inventory. With dependencies and test server running, `npm run seo:check -- --url=http://localhost:3000 --expect-noindex` runs a read-only HTML/sitemap/redirect audit. For production, set RK_ENV=production, SITE_URL=https://rklifecare.com and SEO_INDEXING=true in the build and runtime environments only after approval. Default is noindex. Optional GOOGLE_SITE_VERIFICATION and GA4_MEASUREMENT_ID; see documentation for consent. No live verification, rankings or Google account actions performed.

## V7 — security and performance hardening (review-stage)
This is an in-place V6 upgrade, not production approval. Read `docs/security-audit.md`, `docs/performance-audit.md`, `docs/security-testing-report.md`, and `docs/windows-server-hardening.md` first. All V6 sessions require re-login, account changes require current Super Administrator password, and CMS URLs/upload metadata are more strictly validated. Development binds localhost; use isolated test DB and same-origin public/admin configuration. V7 source checks pass but npm install/lockfile/audit/typecheck/build are blocked in this environment. Do not deploy until resolved. CSP starts report-only; production enforcement requires browser verification. Run `npm run security:smoke -- --url=http://127.0.0.1:3000` against the authorized local staging app. No production DB changes or live account operations performed.


## V8 QA repair milestone
Read `docs/final-qa-signoff.md` and `docs/bug-register.csv` before deployment. Run `npm run qa:inventory` and, after installing Playwright browser engines, `npm run test:e2e -- --url=http://127.0.0.1:3100 --all-engines`. No production sign-off.

## V9 deployment preparation (not production approved)
See `docs/windows-server-deployment.md`, `docs/production-backup.md`, `docs/final-deployment-report.md`. New Windows deployment scripts use separate staging and production roots, shared config/media, a reviewed release pointer, gated build and Task Scheduler. Prior guides may contain obsolete database names/ports. No lockfile exists; create/review on a connected development machine before deployment. No server operations were performed.


## V16 — original company video
See `docs/V16-corporate-video-report.md` for media provenance, verification, source files and deployment blockers. Original master is `public/videos/facility-story.mp4`; background derivatives are silent. Do not replace the master with a silent copy.

## RK Life Care Inc 2.0 — Module 01 handoff
Read `docs/WEBSITE_TRANSFORMATION_RULES.md`, `MASTER_AUDIT.md`, `DESIGN_SYSTEM.md`, `BRAND_GUIDELINES.md`, `MODULE_TRACKER.md`, `IMAGE_GENERATION_STANDARDS.md`, `MOTION_DESIGN_SYSTEM.md`, `media-asset-manifest.json` and `REGRESSION_TEST_REPORT.md` before later modules. Module 01 source implementation is delivered, live verification blocked; no automatic progression. The image audit uses Python 3 with Pillow and beautifulsoup4, and the source snapshot generator uses TypeScript. Run `node scripts/design-snapshot.cjs preview.html` and `npm run media:audit -- preview.html` after dependency installation and image changes. Do not publish historical backup media under public/ or treat a static preview as a live site.
