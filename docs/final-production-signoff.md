# RK Life Care Inc — V10 master handover and release decision

**Release decision: NOT READY FOR PRODUCTION.** Version 0.10.0 is a source handover and remediation milestone, not a working production release or a staging sign-off. The V9 archive was used as the baseline. No live server, DNS, Cloudflare, SMTP, database or Windows task changes were performed.

## Evidence summary

| Item | Observed result |
|---|---|
| Requirement coverage | 307 numbered requirement groups across prompts 1–10; includes original clauses for the pasted prompts, V2 heading-level coverage. Not an atomic requirement or completion count. |
| Fully runtime-verified requirement groups | 0; no end-to-end application runtime available |
| Unit and source regression suite | 97 executed, 97 passed, 0 failed, 0 skipped; 6 new tests |
| Database integration test attempt | 1 failed before DB access: missing isolated test configuration; no DB connection attempted |
| TS syntax | 67 TS/TSX source files, 0 parse errors; globally installed TypeScript used |
| Semantic TypeScript | Failed; missing dependency declarations cause widespread errors; independent semantic errors not ruled out |
| Registry | `npm ping` failed EAI_AGAIN |
| Reproducible install | `npm ci --offline --ignore-scripts` failed: missing lockfile |
| Supply-chain audit | `npm audit --offline --audit-level=high` failed ENOLOCK; vulnerability count unknown |
| Lint / build | Failed, eslint / next executables unavailable |
| Browser | Runner failed importing Playwright; 0 live routes and 0 screenshots verified |
| Route inventory | 112 entries: 68 baseline public, 28 admin, 10 API handler patterns, 6 other/conditional/metadata entries; not unique concrete runtime endpoints |
| Content | Original JSON unchanged; 34 product listings, 9 blog summaries, 9 certificate references; not complete original archive |
| Seed | 92 records, dry run only; 0 DB writes |
| SEO inventory | 68 static rows; 55 eligible, 13 excluded; no missing/duplicate title/description/canonical in that inventory |
| Performance | No live LCP, INP, CLS, Lighthouse, bundle size, API timing, DB explain plan or memory measurements; no before/after claims |
| Windows | PowerShell not installed in this environment; scripts not executed; server access unavailable |
| WhatsApp | Official integration not implemented |

Detailed raw command outputs (including unsuccessful commands) are in `docs/evidence/`. Route, SEO and seed counts are source-level only. No critical or high-risk vulnerability count can be established from this incomplete audit. Prior V8 issues remain open or blocked where live verification is required. The 9 new master issues are appended to `docs/bug-register.csv`: 6 source fixes, 2 blocked, 1 open. None is closed as fully runtime verified. The register retains the historical V8 rows.

## Implemented V10 changes

- Original user-supplied logo is stored byte-for-byte as `public/brand/rk-life-care-logo.webp` (581×100); the shared component replaces the temporary wordmark in header/footer/admin login/sidebar and Organization schema. The logo's printed liquid-injections tagline is preserved as company artwork; no new liquid-injection product listings or capabilities were inferred. The design remains the existing blue/navy visual system with the original green logo, which is placed on a light surface for contrast.
- Homepage marketing counters (200+ products, 20+ countries, 200+ staff) were replaced with actual published product/category/service listing counts. The original site reports 20+ countries and 200+ staff, but company confirmation and source statistics are not complete; those public counters are intentionally withheld. The original JSON is not altered. Homepage export link falls back to the contact page if the service is no longer published.
- Exact legacy FAQ contact strings are replaced with current CMS settings in the published view. Free-form manually entered contacts are not automatically reconciled.
- Added `/api/ready`, returning only `ready` or `unavailable`, checking configured CMS, DB ping, seed marker, homepage/settings published singleton records, and access to private storage. Liveness remains `/api/health`. No public diagnostic details. The readiness test does not prove writes, authentication, all database indexes, or business operations. Activation requires both checks. Build gate validates `.next/BUILD_ID` against evidence. This is not a signed artifact verification system. Windows script behavior remains untested.

## Evidence and exact next verification

1. On an internet-enabled development machine with supported Node LTS (verify existing shared runtime before changing it), extract source. Run `npm install --package-lock-only`, review resolved versions and audit, commit the reviewed lockfile to your private repo, then `npm ci`, `npm audit --audit-level=high`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`. Do not bypass errors or blindly use `npm audit fix --force`.
2. On the Windows host execute the read-only server audit; use the V9 staging deployment instructions. Use isolated `rklifecare_test` and `rklifecare_staging`, never the HRMS DB. Configure local `.env.local` for manual development, use shared app.env for deployed builds. `npm run backend:check`, `npm run backend:indexes`, `npm run cms:seed` (dry run), backup before approved seed apply. Bootstrap first admin, then test with separate reviewers. Test DB integration with `RK_ENV=test`, `MONGODB_DB=rklifecare_test`, `MONGODB_TEST_URI` and `npm run backend:integration`. Do not include real credentials in logs.
3. Start the built staging app on an available loopback port, e.g. `npm run start -- -p 3100`. Test `/api/health` and `/api/ready` (readiness requires seeded CMS), then `npx playwright install chromium firefox webkit`; `npm run test:e2e -- --url=http://127.0.0.1:3100 --all-engines`; `npm run security:smoke -- --url=http://127.0.0.1:3100`; `npm run seo:check -- --url=http://127.0.0.1:3100 --expect-noindex`. Verify normal/reduced motion, WebGL fallback, phone/desktop, keyboard and actual admin/CRM workflows; browser runner only covers read-only public pages and login. Capture actual screenshots and Lighthouse evidence. HTTPS staging origin is required for production-style admin cookie tests.
4. Test permissions from `permissions-policy-matrix.csv` directly with each role, including object-level access to enquiries and private media. Current policy scopes lead access by role/type, not individual assignment. Review owner-approved policy and implement missing fine-grained controls before production. Complete account recovery/MFA, upload scanning, rich-text editor, scheduling, careers/resumes, notifications and backup features according to company release requirements. Verify every source-level fix with a real workflow.
5. Complete product specifications/photos, blog archive, certification renewal evidence and approved legal policies. Review all manufacturing claims, the supplied logo tagline, and statistics with qualified company reviewers. Source website: https://rklifecare.com/ (homepage and contact page rechecked; full recrawl not completed). Obtain official original content export where needed. No legal or GxP compliance sign-off is implied.
6. Test SMTP using approved test recipients only, confirm PDF quotation approval/delivery and persistence, verify backup archive plus isolated DB/media restoration. Review Windows tasks, ACLs, port, secure cookies, origin headers, Cloudflare cache bypass, restart recovery and approved DNS cutover. Do not activate staging/production automatically or change mail DNS. If upgrading an already prepared V9 deployment directory, review and manually update the stable scripts after backup; `prepare-environment.ps1` intentionally never overwrites them. See `docs/windows-server-deployment.md` and `docs/production-backup.md`.

## Documentation hierarchy

This sign-off supersedes earlier version readiness statements; older reports are retained as historical evidence. `requirements-traceability.csv` is a grouped, conservative inventory, not a completed compliance audit. `production-acceptance.csv` is module-level acceptance, `permissions-policy-matrix.csv` is generated from the actual role policy (not live authorization tests). `docs/evidence/command-results.json` provides exit codes. No actual secrets, customer records, build caches or private media were added. The supplied logo is the only newly acquired company media asset.

## Remaining release blockers

Dependency lock/audit and build; live MongoDB and all essential workflows; object-level authorization and full security verification; incomplete original content/approved legal documents; browser/visual/accessibility/performance acceptance; actual backup/restore and deployment verification. Optional services must be explicitly disabled or configured and approved. Never publish or change the corporate domain until those blockers are resolved.
