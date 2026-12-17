# Website acceptance

Date: 2026-12-16. Overall status: **PARTIAL**. Public launch: **not accepted**.

The recorded contrast defect, the gallery public label, and the unknown-URL status are fixed and were checked again on a fresh production server. Database, mail, newsletter, signed-in CMS, physical devices, Firefox, and Playwright WebKit remain blocked. Indexing stays off.

Recovery checkpoint before these edits: `a37d8f2`. Tests after the edits: `node --test tests/*.test.mjs` — 310 passed, 0 failed. `npm run build` exited 0. Production server: `next start` at `http://127.0.0.1:3050`, build id `fIAhtrqYPxoMDvxFMJScT`. Evidence: `docs/evidence/targeted-blocker-closure/`. Screenshots: `docs/screenshots/targeted-blocker-closure/`.

## Previously unresolved requirements

| Requirement | Status | Result |
| --- | --- | --- |
| Locations hero contrast | FIXED AND VERIFIED | Heading `rgb(244, 250, 242)` on `rgb(7, 20, 15)`. Contrast 17.74:1. Infrastructure heading stayed dark on the light field, 13.40:1. |
| Gallery public label, empty band, two-item layout, lightbox | FIXED AND VERIFIED | Eyebrow is `MEDIA CENTER`. Lightbox opened and Escape closed it on `next dev`. Production page shows the public label and overflow 0 at 1440. |
| Dependency vulnerabilities | PARTIAL | Fresh audit: 1 critical, 3 high, 10 moderate. Every available fix is a semver-major upgrade. None was forced. |
| Unknown URL HTTP status | FIXED AND VERIFIED | Production `GET` returned 404 for `/this-page-does-not-exist`, `/product/not-a-real-product`, and `/blog/not-a-real-article`. Known routes returned 200. |
| Product detail composition | FIXED AND VERIFIED | Cefazolin 500 mg uses a labeled conceptual mark and still says a verified photograph is unavailable. |
| Manufacturing and infrastructure | PARTIAL | The two heroes are different. No factory photograph and no new manufacturing still were created. |
| QA, QC, certificates | PARTIAL | QC no longer shows the cropped blurred glass. Diagrams are labeled conceptual. The certificate page remains a document register. Private document delivery was not exercised against a database. |
| Pharma exports versus global presence | FIXED AND VERIFIED | Exports uses an enquiry ledger and states that no overseas destination is shown. Global presence keeps Delhi and Jhajjar only. |
| Duplicate `studio-glass` | FIXED AND VERIFIED | The live homepage intro uses `precision-studio`. The vial poster uses `glass-detail.webp`. `CinematicHero` is not mounted and still keeps the `studio-glass` key the hero test requires. |
| About and services artwork | NOT IMPLEMENTED | Story tests reject `EditorialImage` and generated image paths. Those tests were left in place. Procedural viewers already on those pages were kept. |
| Missing generated stills | NOT IMPLEMENTED | No image generator was called. Procedural SVG on locations, the product mark, and the quality diagrams is not photorealistic artwork. |
| Interactive 3D | VERIFIED | On the production homepage, vial, molecule, and globe each created a canvas and reported “Interactive visualization”. First paint still has no canvas until Explore 3D is chosen. |
| GSAP and page transitions | PARTIAL | `data-page-ready` is present after hydration and does not block the 3D viewers. Full timeline, back/forward, and reduced-motion recordings were not captured. |
| MongoDB | BLOCKED | `/api/ready` returned 503. No `.env.local`. No database process. |
| Signed-in CMS | BLOCKED | Login renders. No administrator session was created. |
| Contact, quote, enquiry submit | BLOCKED | `POST /api/enquiry` returned 503: submissions are not configured. No row was stored. |
| SMTP and WhatsApp | BLOCKED | Both providers are disabled and have no credentials. No message was sent. |
| Newsletter and scheduled publish | BLOCKED | `NEWSLETTER_UNSUBSCRIBE_SECRET` is unset and MongoDB is unavailable. |
| Responsive matrix | PARTIAL | The dev matrix covered the requested widths. Gallery overflow at 320–430 was fixed and rechecked at 0. The full matrix was not repeated on the production server. Emulation only. |
| Cross-browser | PARTIAL | Headless Edge and headless Chrome (Lighthouse). Firefox and Playwright WebKit are not installed. No physical phone or tablet. |
| Production build | VERIFIED | Fresh `npm run build` exited 0 after the motion and not-found changes. No Next.js development badge on the production pages. |
| Lighthouse | PARTIAL | Median mobile Performance 89, Accessibility 96, Best Practices 96, SEO 58, LCP 1.8 s, CLS 0. Worst LCP 2.8 s. These are lab numbers, not field INP. |
| SEO without indexing | PARTIAL | `SEO_INDEXING` stays false. `is-crawlable` fails because of that. The description tag is in the response but streamed after `</head>`, so Lighthouse sometimes scores `meta-description` as missing. |
| Careers and modules 19–25 | NOT IMPLEMENTED / NOT STARTED | No vacancy was invented. No requirements exist for modules 19–25. |
| Public deploy | NOT IMPLEMENTED | Not requested. |

## What was preserved

303 earlier tests still pass, and 7 new acceptance tests pass with them (310 total). TypeScript checking is part of the production build, which exited 0. The corporate film file was not replaced. Indexing was not turned on. No credentials were written.

## SEO launch checklist

Do this only after the project owner names a real HTTPS host. Leave `SEO_INDEXING=false` until then.

1. Set `SITE_URL` and `ADMIN_ORIGIN` to that exact `https://` origin. `indexingEnabled()` also requires `RK_ENV=production` and `NODE_ENV=production`.
2. Confirm each public title, description, canonical, and Open Graph tag in the first `<head>`, not only in a later streamed chunk.
3. Confirm JSON-LD still matches published products and does not add export countries.
4. Confirm `/robots.txt` changes from `Disallow: /` to the allow rules, and that `/sitemap.xml` omits drafts, search, admin, and unpublished careers.
5. Confirm `/admin` and certificate file routes stay `noindex`.
6. Re-run Lighthouse. The current SEO 58 is mostly the intentional `noindex` result (`is-crawlable`). Do not treat a higher score from enabling indexing as a content fix.
7. Submit the sitemap only after the host, TLS certificate, and robots file match the live origin.
