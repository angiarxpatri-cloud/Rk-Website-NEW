# RK Life Care Inc — V3 final content audit (partial)

Date: 14 December 2026 | Baseline V2 | Release candidate 0.3.0 | **Not approved for production.**

Counts below are measured from the inspected source pages and the actual V3 JSON/source, not a complete crawl or a running Next.js server.

| Audit item | Original verified scope | V3 implementation | Status |
|---|---:|---:|---|
| Pages / routes | 84 inventory rows (includes 19 blog listings, 2 technical and 2 legal candidates; not a full site count) | 66 enumerated public content/preview variants, including home | INCOMPLETE |
| Product categories | 2 | 2 | MIGRATED (listing level) |
| Human products | 19 | 19 | MIGRATED (names/routes) |
| Veterinary products | 15 | 15 | MIGRATED (names/routes) |
| Total product detail URLs | 34 | 34 | INCOMPLETE (full product content) |
| Services | 5 | 5 | INCOMPLETE (summaries) |
| Manufacturing pages | 4 | 4 | INCOMPLETE (summaries) |
| Blog listing pages | 19 shown by pagination, 4 inspected | 2 local summary pages at six entries/page | INCOMPLETE |
| Blog articles | 9 detail URLs inspected; archive total unknown | 9 source-based summaries, 0 full articles | INCOMPLETE |
| Images | Total unknown | 10 usable remote references (9 gallery + 1 facility), 0 downloaded originals | INCOMPLETE |
| Videos | 1 published film link retained | 1 link, 0 local video files | INCOMPLETE |
| Certification gallery | 9 entries (6 graphics, 3 document images) | 9 | INCOMPLETE (current approvals/local files unverified) |
| Documents | 3 certificate document images inspected | 3 remote references, 0 local files | INCOMPLETE |
| Internal links | Complete count unknown | Inventory partial; runtime not verified | INCOMPLETE |
| Permanent redirects | Old URL count unknown | 1 existing compatibility rule, original path unverified | REQUIRES REVIEW |
| Broken/unavailable source | 3 inventory rows (one source Page Not Found; XML sitemap/robots unavailable through web retrieval) | No complete runtime broken-link audit | INCOMPLETE |
| Missing content | 17 missing inventory rows (15 uninspected blog listing pages and 2 legal candidates) | 60 incomplete rows, 4 migrated rows, 3 broken/unavailable source rows | INCOMPLETE |

## Actual automated results

- `npm test`: 15/15 dependency-free Node assertions passed. Includes unique product routes, category counts, URL correspondence, duplicate-name review, blog records, certificate distinctions, contact integration, scene fallback and motion cleanup source checks.
- `npm run check:syntax` using globally installed TypeScript: 28 TypeScript/TSX files parsed, 0 parser errors. This is not semantic type checking.
- `node --check scripts/inventory.mjs`, `node --check scripts/archive-media.mjs`, `node --check next.config.mjs`: passed.
- Updated offline HTML preview in headless Chromium via set_content: 528/528 route/viewport checks (66 variants × 8 widths: 320, 375, 430, 768, 1024, 1440, 1920, 3840px), no detected horizontal overflow or page errors; 5 functional assertions passed (all, veterinary, search within veterinary, human, 9 blog entries). No WebGL/Next.js runtime claim. Direct file navigation in test Chromium was administrator-blocked; used document injection instead. JSON results in `tests/v3-preview-results.json`.
- `npm install --offline --ignore-scripts --no-audit --no-fund`: failed ENOTCACHED, @gsap/react not cached. Direct original-site shell access failed DNS. No packages installed.
- `npm run typecheck`: exit 2, missing Next.js/React dependency declarations; semantic result unavailable.
- `npm run build`: exit 127, Next executable not found. No verified production build, lint script or live deployment. No runtime enquiry, 3D, SEO/canonical, full route or certificate download QA. V2 historical preview checks preserved separately, not counted as V3.

## Changes and remaining review

New veterinary catalog records (15) and nine blog summary routes, exact original URLs for 19 human products, category-scoped related listings, article search and pagination, source statuses/URL inventory, three typed content files and centralized phone configuration. Source notes correct PCD accessibility, certificate expiry and ambiguous product label. Removed mismatched product image from public data; no fake products or new regulatory claims. Draft legal links removed from public footer/sitemap. No files downloaded from old host. See `content-migration-report.md`, `content-inventory.json`, `media-inventory.json`, and `url-redirect-map.csv` for details.

Required before launch: full blog and body-copy archive, all original product images/approved labels, actual company logo, complete facility media, original legal pages, renewed Pharmexcil certificate, confirmation of other certification status, remaining locations and export markets, SEO metadata, redirects and all links, and real Next.js production build/browser validation. Keep old website online until complete migration is verified.
