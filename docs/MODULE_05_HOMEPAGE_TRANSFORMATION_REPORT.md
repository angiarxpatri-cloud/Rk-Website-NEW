# RK Life Care 2.0 | Module 05 — Homepage transformation

**Acceptance: BLOCKED — partial source implementation, offline visual checks passed.**

## Baseline and prioritized audit
Module 04 archive was retained as the baseline; previous design, unique-image and header rules remain in force. The homepage had repeated legacy illustrations in services, article teasers and manufacturing, repetitive compositions, an overly dense series of visual sections, hardcoded closing copy and limited contact access. New image generation returned an error; no new images were produced. The missing dependency tree and npm registry resolution remain blockers. The baseline and updated pages were inspected as source-rendered browser fixtures, not as live Next.js pages.

## Implementation by section
- Header and Module 04 hero: retained existing source and original video controls.
- Scientific campaign and vial studio: retained registered homepage artwork and existing opt-in interactive viewer; no new 3D model or rendering verification.
- Introduction and strengths: refined editorial copy/layout; published product/category/service counts are not production figures.
- Portfolio: two established categories have asymmetrical image panels; other dynamic categories use text-only treatment rather than borrowed imagery.
- Manufacturing: compact home-specific chapter layout with single conceptual visual and actual capability links; full internal manufacturing gallery retained.
- Services: numbered editorial ledger uses published service records, removing reused card illustrations.
- Science and quality: existing study and molecular viewer retained; quality links and conceptual illustration maintained. Some legacy art repeats in conditional study states; full replacement remains blocked.
- Product catalog: homepage text-only entries when genuine photos are absent; catalog/product detail behavior retained.
- Film, globe and credentials: original film and separately assigned existing poster retained; existing opt-in globe and published credential presentation retained. No invented markets or approvals.
- Insights: featured editorial article and two subsequent article rows; source publication data used, borrowed teaser artwork removed.
- FAQs and closing collaboration: existing FAQ data and quote route, published phone/email and office/factory addresses; contact panel contrast corrected after visual review. No duplicate enquiry API or form.
- Footer: existing shared footer and content retained.

## CMS and motion
The existing homepage singleton and publication workflow now support bounded introduction, service and partnership headings, partnership description, plus optional insights and FAQ visibility. Invalid values rejected by existing validation boundary; legacy records receive defaults. Existing published content remains the data source. No arbitrary CSS/JS, no new database migration. Full section reordering, asset assignment, and featured-product selection are still pending. GSAP selectors and editorial entrance choreography refined; reduced-motion behavior retained. Runtime animation and MongoDB authorization unverified.

## Assets and integrity
Zero new generated images (tool error). Existing AI assets remain in their four original registered homepage placements. Local validation: 79 image files, 15 optimized AI files in four families; 68 route snapshots; 39 retired fingerprints; zero observed AI conflicts, missing local references, retired path references or retired hash matches. 13 inherited legacy reused artwork families remain as reported by validator; conditional states and live CMS media need review. All baseline public files and original content JSON unchanged. Original facility-story.mp4 SHA-256 remains `d2a06b8ab3e5cd33558e31d4a529225111c6e469929f977f756c80b79bd6c9c3`. No video frames extracted for website imagery.

## Actual tests
| Check | Result |
|---|---|
| Source regression | 184/184 pass (6 new) |
| TypeScript syntax | 84 files, 0 parse errors |
| Media audit/validation | 0 gate errors within local/static scope |
| Chromium offline layouts | 7/7: 375, 390, 768, 1024, 1440, 1920, 2560 px |
| Offline checks | 5/5: FAQ expand/collapse, internal destination inventory, contact links, hero/film controls present |
| Fixture JS page errors | 0 |
| Lint | exit 127, dependency missing |
| Semantic TS | exit 2, missing modules/types |
| Production build | exit 127, Next unavailable |
| Database integration | exit 9, .env.local absent |
| npm ping | exit 1, EAI_AGAIN |
| Live video, 3D, GSAP, CMS, security, accessibility, CWV | Not verified in this module |

Screenshots in `docs/screenshots/module05/`: before/after full-page captures and selected section crops. Actual Chromium static source fixtures omit remote images, use baseline data and omit live React effects; they are not evidence of hydrated application behavior. First review found low contrast in the contact panel; fixed and reran the seven layouts and five checks successfully. Preview embeds actual media and local baseline content, not a live database-connected website. Core Web Vitals not measured.

## Remaining release criteria
Generate unique professional imagery for intro, veterinary, manufacturing, quality, services, article and partnership placements as required; replace remaining legacy artwork reuse, inspect conditional image states and live CMS references; install dependencies and generate lockfile in staging; run lint, semantic TS, production build, live browser, WebGL, GSAP, enquiry/CMS and accessibility checks. The full homepage redesign and image generation acceptance criteria are not all met. No production system changed. Module 06 has not started.

See `docs/module05-changes.json` for exact file inventory and `docs/evidence/module05/` for command outputs.
