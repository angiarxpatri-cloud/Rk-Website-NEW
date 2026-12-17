# Unresolved blockers

Date: 2026-12-16, after the targeted closure pass. Closed items are listed first so the remaining work is not mixed with defects that were rechecked.

## Closed in this pass

| Item | Status | Evidence |
| --- | --- | --- |
| `/our-locations` hero contrast | FIXED AND VERIFIED | Production computed heading `rgb(244, 250, 242)` on `rgb(7, 20, 15)`, ratio 17.74:1. Screenshot: `docs/screenshots/targeted-blocker-closure/production/our-locations-plates.png`. |
| Gallery internal label and empty band | FIXED AND VERIFIED | Public eyebrow `MEDIA CENTER`. `dialogOpen` 1 then Escape `dialogAfter` 0 in `browser-check.json`. |
| Unknown URL HTTP 200 | FIXED AND VERIFIED | Production status 404 for an unknown page, an unknown product, and an unknown article. `production-smoke.json`. |
| Production build after the motion fix | VERIFIED | `npm run build` exit 0. Build id `fIAhtrqYPxoMDvxFMJScT`. |
| Shared live `studio-glass` placements | FIXED AND VERIFIED | Homepage intro is `precision-studio`. Vial poster is `/visuals/glass-detail.webp`. |
| Interactive 3D not opened | VERIFIED | Production canvases for vial, molecule, and globe. `production-scenes.json`. |

## Still open

| Item | Status | What is still true |
| --- | --- | --- |
| npm audit majors | PARTIAL | mongodb 6.22.0 (critical, fix 7.10.0), nodemailer 7.0.13 (high, fix 10.6.7), zod 3.25.76 (high, fix 4.6.7), Next’s bundled postcss 8.4.31 (high, fix is Next 16). Cheerio and ESLint fixes are also major. `npm audit fix --force` was not run. Details: `docs/FINAL_DEPENDENCY_SECURITY_REPORT.md`. |
| Lighthouse performance target | PARTIAL | Median mobile Performance 89. Worst run 87, with LCP 2.8 s on the facility hero image. Target was 90 and LCP at or under 2.5 s on the worst run. Accessibility 96 and Best Practices 96 met the 95 target. |
| SEO score | PARTIAL | Median SEO 58. `is-crawlable` fails because indexing is intentionally off. `meta-description` failed on two of three runs because the tag is streamed after `</head>` (byte 65864 versus head end 1998) even though the full response contains it. |
| Firefox, WebKit, Safari | BLOCKED | Firefox is not installed. Playwright WebKit is not installed. Chrome and Edge were used. This is not iPhone Safari testing. |
| Physical phone or tablet | BLOCKED | Widths were emulated in headless Edge. No device was attached. |
| About and services stills | NOT IMPLEMENTED | `tests` reject `EditorialImage` and generated paths on those stories. The restriction was kept. |
| Generated stills still absent | NOT IMPLEMENTED | Science-study artwork, a new vial poster, a manufacturing band, an article lattice, non-map global art, about art, service art, article covers, and certificate decoration. No generator was available in this session. Procedural SVG was used only where it is labeled conceptual. |
| Product photography | NOT IMPLEMENTED | Cefazolin still states that a verified photograph is unavailable. |
| Certificate evidence and factory photographs | NOT IMPLEMENTED | No seal, accreditation mark, or facility photograph was drawn. |
| Careers | NOT IMPLEMENTED | No published vacancy. The route stays unpublished. |
| Dated milestones and export routes | NOT IMPLEMENTED | Only Delhi and Jhajjar are published. |
| MongoDB | BLOCKED | `/api/ready` is 503. Copy `.env.example` to `.env.local` and supply `MONGODB_URI`, `MONGODB_DB=rklifecare_test`, and `CMS_ENABLED=true` on an isolated database. Do not point this at production data. |
| Signed-in CMS | BLOCKED | Depends on the database and `RK_ADMIN_EMAIL` / `RK_ADMIN_PASSWORD` supplied as process variables, not committed. |
| Enquiry storage | BLOCKED | Invalid and unconfigured `POST /api/enquiry` returned 503 and the message that online submissions are not configured. No lead row exists. |
| SMTP | BLOCKED | `SMTP_ENABLED=false`. Needs `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `ENQUIRY_NOTIFICATION_EMAIL`, and `SMTP_TEST_RECIPIENT` for any non-production send. |
| WhatsApp | BLOCKED | `WHATSAPP_PROVIDER`, `WHATSAPP_TOKEN`, and `WHATSAPP_PHONE_NUMBER_ID` are empty. No provider call was made. |
| Newsletter and scheduled publish | BLOCKED | Needs MongoDB plus `NEWSLETTER_UNSUBSCRIBE_SECRET`. Unit tests are not a live publish. |
| Lint warnings | PARTIAL | Build exited 0 with unused-symbol and `<img>` warnings. Honeypot fields and native images that need `srcSet`, posters, or dialog sizing were left. |
| GSAP timeline recording | PARTIAL | Hydration guard is set. A frame-by-frame timeline, reduced motion, and back/forward navigation were not recorded. |
| Full production responsive matrix | PARTIAL | Gallery 320–430 was rechecked at overflow 0 on `next dev` after the film-mark fix. The other widths were measured before that fix, on the dev server. |
| One console 404 on locations | PARTIAL | The first production smoke logged “Failed to load resource: 404” with no URL. A second `networkidle` pass recorded no response at status 400 or above. Not treated as a broken content image. |
| Public deploy | NOT IMPLEMENTED | Not approved. |
| Modules 19–25 | NOT STARTED | No specification. |

The Next.js development “N” badge is absent from the production screenshots. It is not a production defect.
