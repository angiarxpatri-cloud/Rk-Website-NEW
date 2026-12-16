# Unresolved blockers

Date: 2026-12-16. These are the items that are still open after the production check and the later visual pass. Closed items from earlier the same day (film-button name, globe-note contrast, footer contrast, homepage hydration badge, missing GSAP targets) are not listed again.

| Item | Status | What is still true |
| --- | --- | --- |
| `/our-locations` hero contrast | FAILED | `brand.css` paints `.pagehero-our-locations` headings, paragraphs, and crumbs `#e5f1df` for a dark hero. A later rule changes only the background to `#eef4ec`. The light type stays. The after screenshot shows “Our locations” and the breadcrumb nearly disappearing into the field. The address cards below remain readable. Infrastructure is on the light background and is not in the light-type rule, so it stays readable. |
| Unknown URL HTTP status | FAILED on `next dev` | `/this-page-does-not-exist` renders the recovery screen and still returns HTTP 200. `notFound()` is called. No middleware was added. Production status was not remeasured. |
| Production rebuild after the motion fix | NOT IMPLEMENTED | `PageReady` and the GSAP target guard landed while `next dev` was using `.next`. A second build in that directory was not run. The earlier build, before this fix, did exit 0. |
| Lighthouse after the motion fix | NOT IMPLEMENTED | The last mobile numbers (Performance 100, LCP 1.8 s, SEO 58) predate this fix. One earlier run missed LCP at 2.8 s. INP was never measured. |
| SEO 95 | FAILED | Score 58 while indexing is off. Turning indexing on was not approved. |
| Firefox, WebKit, Safari | BLOCKED | Firefox is not installed. Playwright WebKit is not installed. Chrome is installed and was not used for this visual pass. Edge headless was. |
| Physical phone or tablet | BLOCKED | Nothing was attached. 390 and 768 are emulated Edge widths. |
| About and services artwork | NOT IMPLEMENTED | Story tests reject `EditorialImage` and generated image paths. No file was added. |
| Science-study, vial poster, manufacturing band, article lattice, non-map global art | NOT IMPLEMENTED | Prompts are in `docs/FINAL_IMAGE_QUALITY_REPORT.md`. No file was fabricated. |
| `studio-glass` on two homepage placements | PARTIAL | The hero test still requires that key. The stored audit still counts one reused family. |
| Product photography | NOT IMPLEMENTED | The Cefazolin detail says a verified photograph is unavailable and shows the strength as text. |
| Certificate and map art | NOT IMPLEMENTED | The certificate page is a document register. The globe does not draw export routes. |
| Careers | NOT IMPLEMENTED | `publishedPaths` adds `/careers` only when vacancies exist. The published list is empty. No jobs were invented. |
| Globe routes and a dated company timeline | NOT IMPLEMENTED | No verified routes or milestone years were on file. |
| MongoDB | BLOCKED | `/api/ready` returned HTTP 503 `{"status":"unavailable"}`. No `.env.local`. No client connection and no writes. |
| Signed-in admin | BLOCKED | Login renders and says the CMS is disabled. Create, edit, and publish were not opened. |
| SMTP and WhatsApp | BLOCKED | SMTP is disabled and empty. No WhatsApp provider call exists. No message was sent. |
| Newsletter and scheduled publish | BLOCKED | Unit tests pass. A live post cannot store a row without MongoDB and `NEWSLETTER_UNSUBSCRIBE_SECRET`. |
| npm audit | PARTIAL | 1 critical, 3 high, 10 moderate from the earlier audit. `npm audit fix --force` was not run. Nothing here was exploited. |
| Lint warnings | PARTIAL | The production build printed unused-symbol and `<img>` warnings. They did not fail the build. |
| Dev Next mark | PARTIAL | The round “N” sits over the film link on the desktop homepage and over “Veterinary dry injections” on the mobile products shot. It exists only in `next dev`. |
| Gallery lightbox | PARTIAL | `/gallery` rendered with 2 items. The lightbox was not opened again in this pass. |
| Contact, quote, and enquiry submit | PARTIAL | The pages render. A submission was not sent, and delivery cannot succeed while SMTP and MongoDB are down. |
| Full responsive matrix | PARTIAL | 320, 360, 375, 412, 430, 540, 820, 1024, 1280, 1366, 1920, and 2560 were not opened in the later pass. |
| Public deploy | NOT IMPLEMENTED | Not approved. Indexing stays off. |
| Modules 19–25 | NOT STARTED | No requirements were written down. |

The locations contrast is a code defect, not a missing asset. The other artwork rows stay open because a new still was not generated and the existing tests forbid placing one on About and Services.
