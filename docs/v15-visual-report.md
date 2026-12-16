# RK Life Care Inc — V15 Professional Visual Asset Production (0.15.0)

**Release decision: NOT READY FOR PRODUCTION.** This is an in-place public frontend and media update to V14, not a production deployment.

## Visual work completed
- Inspected actual V14 offline Chromium screenshots and re-rendered the baseline at 390, 768, 1440 and 1920px. The previous hero used flat, stylized glass artwork; several interior banners reused the same generic image.
- Added a custom procedural ray tracer (`scripts/render-studio.py`) for unbranded glass containers, metallic caps, refractive/transmissive surfaces, studio lights and approximate contact shadows. Two distinct ray-traced images (`studio-glass`, `glass-detail`) were created. These are conceptual CGI, not photography of RK Life Care products. No generated medication labels or dosing claims.
- Added five original illustrated asset families (`sample-tray`, `packaging-study`, `export-study`, `partnership-study`, `optical-study`) and source SVGs via `scripts/render-art-library.py`. The export study contains no named countries or implied export destinations.
- All seven new families have 480/960/1500px WebP variants; the hero additionally has a 720×600 mobile crop selected by a picture source. 22 new WebP files total. Original logo, prior artwork and source references retained. The 1500px ray-traced master is upscaled from a 1050×700 antialiased ray trace. No claim of 4K/native photographic resolution.
- Added semantic route-to-art selection in `components/art-direction.ts`. Manufacturing, private label, contract, export, quality, product category, blog, contact and other pages now use relevant concept assets rather than assigning service art by list index. Published CMS content and original product photo URLs take priority where already wired. This is not 12 completely independent commissioned photographs; some conceptual artwork is reused in related sections.
- Updated hero, menu preview, product visuals, scientific interaction, manufacturing gallery, quality, film poster and business partnership composition. Existing film link opens the real published corporate film on YouTube. No hosted video/modal was introduced because the film file is unavailable and existing CSP forbids framing.
- Three.js scene now uses three unbranded vials and a matching static CGI fallback. GSAP headline entrance starts partially visible; a subtle image-mask reveal was added. Existing reduced motion, device gating, offscreen/hidden-tab suspension and cleanup were retained. **Live R3F/GSAP execution has not been tested.**
- Improved unavailable certificate display; never fabricate a certificate image. Actual company certificate validity remains subject to approval.

## Visual review iterations
1. First offline Chromium pass: 202/202 layout checks and 11/11 simulated preview interactions. Visual review found a distracting hard horizon in the ray-traced artwork.
2. Re-rendered with seamless studio background. Mobile review found the decorative campaign label over the vial; hid that nonessential label on narrow screens. Replaced large unavailable credential placeholders with compact source-record notices. Reran layout and interaction tests, plus before/after review at requested widths and representative internal pages.

Screenshots under `docs/screenshots/v15/` are actual Chromium captures of a static source-JSX preview, not a running Next.js application. The preview disables actual forms and simulates selected interactions. Section screenshots cover intro, portfolio, manufacturing, services, quality, film, globe, certificates, insights, partnership and footer. Offline remote images deliberately use fallback states. No claims of live WebGL, GSAP, authenticated CMS, accessibility conformance or measured performance.

## Asset rights / original source
Rechecked https://rklifecare.com/ (homepage, published service imagery and product/manufacturing information). Published illustrations for private label, contract, exports and third-party manufacturing were accessible through web inspection; original company media downloads from the environment failed DNS resolution. The image generation tool did not start. The local artwork is original procedural CGI/vector illustration; no third-party stock assets were added. The original logo supplied by the user is unchanged. Remote company media remains reference-only; confirm ownership, use permissions and authenticity before production publication. Existing source film remains an external link, not a rehosted copy. See `docs/v15-media-inventory.csv` for every local visual and known remote media reference. Genuine company photography, original product packaging photos and certificate documents are still needed.

## Actual verification
| Check | Observed result |
|---|---|
| Node source/unit regression suite | 122 passed, 0 failed, 0 skipped (117 retained with one image-selection assertion updated, 5 new) |
| TypeScript parser | 74 TS/TSX files, 0 syntax errors |
| Chromium offline layout checks | 202/202 across 68 public route variants |
| Offline interaction checks | 11/11 |
| Additional art review | 19/19: before/after at 390, 768, 1440, 1920px (8) and force-loaded images on 11 representative interior routes |
| Offline page errors | 0 in final runs |
| npm registry | FAIL: EAI_AGAIN |
| npm ci --offline | FAIL: no lockfile |
| Lint | FAIL: eslint unavailable |
| Semantic TypeScript | FAIL: dependency types unavailable |
| Production build and dev startup | FAIL: next not found |
| Live browser, MongoDB, R3F, GSAP, video playback, security integration | NOT TESTED |

One additional screenshot runner attempt timed out because both documents shared the same page JavaScript context. Fixed the harness to open separate pages, then reran successfully. Raw evidence retained in `docs/evidence/v15/`. Layout checks are not equivalent to full visual regression or all real application states. No Lighthouse or FPS values are invented.

## Deployment / handover
Backend, admin, API, database, original company content, logo and deployment files are preserved byte-for-byte in the audited protected set (see preservation.json). No live server, DNS or database changes. Extract the consolidated ZIP; on an internet-enabled development machine generate and review lockfile (`npm install --package-lock-only`), run `npm ci`, `npm audit --audit-level=high`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`; configure isolated test database per existing deployment guide and run `npm run dev`. Do not overwrite existing `.env.local` or expose real credentials. Test actual browser and CMS workflows before production. Approve authentic original media and remaining content before launch.
