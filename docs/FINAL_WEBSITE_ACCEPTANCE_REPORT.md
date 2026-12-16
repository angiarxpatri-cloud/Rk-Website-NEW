# Website acceptance

Date: 2026-12-16. Overall status: **PARTIAL**. Public launch: **not accepted**.

The public site renders as a coherent pharmaceutical site. Sampled routes return content, the test suite passes, and an earlier production build did start. That is not the same as a finished launch. Database, mail, indexing, unique artwork, one contrast failure, and device coverage are still open.

Two checks from the same day are kept separate. The later visual pass did not repeat the production build or Lighthouse.

## Later visual pass

Server: `next dev` at `http://127.0.0.1:3040`. Browser: headless Edge. Checkpoint before the motion edits: `fa8a4e1`. Evidence: `docs/evidence/final-verification/after-routes.json` and `docs/screenshots/final/after/`.

| Check | Result |
| --- | --- |
| Routes opened | 20, including home, about, products, one product, manufacturing, services, quality, certificate, global presence, gallery, blog, one article, contact, search, infrastructure, locations, exports, an unknown URL, and admin login |
| HTTP on those routes | 200, including the unknown URL |
| Console errors after the motion fix | None on those routes |
| Broken images | None on those routes |
| Horizontal overflow | 0 at 1440 on all 20, and at 768 and 390 on home, products, contact, and manufacturing |
| TypeScript | `npx tsc --noEmit` exited 0 |
| Tests | 303 passed, 0 failed |
| Homepage hydration badge | The red “1 Issue” badge is gone from the after homepage screenshot |
| Canvases on first paint | 0. The 3D scenes stay opt-in and were not opened in this pass |

## Earlier production pass

This was measured on `http://127.0.0.1:3010` before the later `next dev` session. It was not repeated after the motion fix. Sources: `docs/FINAL_PRODUCTION_ACCEPTANCE_REPORT.md`, `docs/FINAL_VISUAL_ACCEPTANCE_REPORT.md`, `docs/FINAL_DEEP_AUDIT_REPORT.md`.

| Check | Result |
| --- | --- |
| `npm run build` | Exit 0. TypeScript and ESLint errors clean. Unused-symbol and `<img>` warnings remain |
| `npm test` at that point | 291 passed, 0 failed |
| Public crawl | 79 same-origin paths, no HTTP 4xx or 5xx |
| Logged-out admin | Redirects to login. The login screen says the CMS is disabled |
| Corporate film file | Not overwritten |
| Mobile Lighthouse, one run after the footer contrast fix | Performance 100, Accessibility 100, Best Practices 100, SEO 58, LCP 1.8 s, CLS 0, TBT 60 ms |
| Earlier mobile run on the same day, before that footer fix | Performance 92, LCP 2.8 s, Accessibility 100 after the film-name and globe-note fixes |

Lighthouse was Headless Chrome, mobile 412×823, simulated slow 4G, 4× CPU. Scores moved between runs. Field Core Web Vitals and INP were not measured.

## Gates

| Gate | Status | Reading |
| --- | --- | --- |
| Public pages render | VERIFIED for the sampled set | Content, titles, and a main heading are present |
| No console error on the sampled set | VERIFIED | After motion waits for `data-page-ready` |
| No broken image on the sampled set | VERIFIED | |
| Overflow on the sampled widths | VERIFIED | Full width list was not opened |
| Production build | VERIFIED earlier the same day | Not rebuilt after the motion fix, because `next dev` was using `.next` |
| Lighthouse performance and accessibility | VERIFIED on one post-fix mobile run | Not remeasured after the motion fix |
| LCP at or under 2.5 s | Mixed | 2.8 s on one run, 1.8 s on the later run. Not stable enough to close |
| SEO 95 | FAILED | Score 58. Indexing is off on purpose |
| Unknown URL returns 404 | FAILED on `next dev` | The not-found screen renders. The HTTP status stayed 200. Production status was not remeasured |
| Locations hero contrast | FAILED | Light type `#e5f1df` remains on the light field `#eef4ec`. See the blocker list |
| Unique artwork | PARTIAL | `studio-glass` is still shared. About, services, packaging, certificates, and maps have no new stills |
| Firefox, WebKit, Safari, physical devices | BLOCKED | Not installed or not attached. Emulated widths are not devices |
| Signed-in CMS, MongoDB, SMTP, WhatsApp | BLOCKED | `/api/ready` was unavailable. No write and no send |
| Careers | NOT IMPLEMENTED | No published vacancies. None were invented |
| Modules 19–25 | NOT STARTED | No specification in the repository |
| Public deploy | NOT IMPLEMENTED | Not approved |

## Decision

Do not deploy. Keep indexing disabled until a real HTTPS host is explicitly approved. Connect an isolated database before treating the CMS, newsletter, or lead form as verified. Fix the locations hero contrast before calling the visual pass accepted.

The pages that did render, and how they look, are in `docs/FINAL_PAGE_DESIGN_SCORECARD.md`. What is still open is in `docs/FINAL_UNRESOLVED_BLOCKERS.md`. Module status is in `docs/FINAL_MODULE_COMPLETION_TRACKER.md`.
