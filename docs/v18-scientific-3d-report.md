# RK Life Care Inc V18 — Scientific 3D implementation and verification

**Version 0.18.0 | Release decision: NOT READY FOR PRODUCTION.**

## Executive summary
V17 is the baseline. The actual corporate film remains the hero; no fabricated facility or pharmaceutical information was added. The new 3D studio is opt-in, independent of the movie, with a conceptual vial on the homepage, catalog and product detail pages, a molecular study on the homepage and credentials page, and a textured globe. The source and offline browser adapter are separate rendering implementations sharing geometry and control policy. They do not constitute interchangeable runtime tests.

## Source audit and fixes
- V17 automatically mounted a desktop-only canvas when visible, and used global window scroll to drive the vial. There was no direct rotate, zoom, reset or pause UI. V18 provides scene-local progress, opt-in state, keyboard-operable buttons, bounded drag rotation and zoom, reset, animation pause, and demand-based frame scheduling.
- SceneFrame uses viewport observation, page visibility, reduced motion, Save Data/limited-core detection, context-loss fallback, an error boundary, and one active scene lease. An inactive scene is unmounted; CSS/HTML poster and captions stay visible. The hero listens for scene activity and pauses while a scene is active. These source controls require real R3F runtime verification.
- VialScene uses an original hollow lathe profile, distinct caps, stopper detail, unlabelled powder geometry, MeshPhysicalMaterial transmission, procedural Lightformers, and contact shadows. No actual drug, dosage, product specification or model is asserted. Multiple vials remain conceptual, separate from real product images and approved HTML product data.
- MolecularScene contains 10 original abstract nodes and 11 bonds with physically inspired materials. This is not a chemical structure. GlobeScene replaces the sparse grid with a local geographic texture, two city-level references (New Delhi and Jhajjar), valid coordinates from published CMS entries when available, and a connection between the two Indian reference locations, not a shipping or export route. No baseline export-country data exists. The static globe includes no markers; the accessible HTML list gives locations.
- SceneMotion scopes ScrollTrigger to the viewer, cleans up its trigger, bounds delta and interpolates camera and object orientation; existing Lenis/GSAP system retained. No forced pin or scroll locking was introduced.
- Native standalone WebGL2 preview uses shared profile/coordinates and camera limits. Its lighting is a simplified procedural GLSL approximation, not the same Drei environment and Three.js glass shader. On denied context, the preview shows an explicit fallback and disables the unavailable control. Source assets, procedural scripts and inventory are packaged. The optional live preview requires a browser with WebGL2 enabled.

## Performance configuration (not measured FPS)
| Parameter | Standard/mobile or low-tier | Higher-tier desktop |
|---|---:|---:|
| Device pixel ratio | 1 | 1.25 |
| Vial radial segments | 32 | 48 |
| Environment map resolution | 64 | 128 |
| Contact shadow resolution | 64 | 128 |
| Simultaneously activated viewer | 1 | 1 |
The low-tier canvas at DPR 1 has 36% fewer theoretical pixels than at 1.25 for the same CSS area. The procedural vial surface has 19 profile intervals × radial segments × 2 indexed triangles (1,216 at 32; 1,824 at 48, before cap/stopper meshes). The new geographic texture is 24,368 bytes; the CPU-rendered static globe is about 21 KB. These are source-derived bounds/asset sizes, not GPU, frame-rate, memory, bandwidth, or Core Web Vitals measurements. No 60 FPS claim.

## Actual verification
| Check | Result |
|---|---|
| npm test | 142 passed, 0 failed, 0 skipped (134 baseline, 8 new) |
| npm run check:syntax | 83 TS/TSX files parsed, 0 syntax diagnostics; not semantic compilation |
| Offline source JSX preview | 68 public route variants generated |
| Chromium responsive checks | 172/172 passed |
| Chromium navigation/search/gallery interactions | 27/27 passed |
| Chromium real MP4 playback and media tests | 16/16 passed |
| New fallback browser tests | 36/36 passed (desktop, tablet, mobile emulation) |
| Native WebGL2 full interaction test | BLOCKED: browser returns null for both WebGL contexts; initial test times out on first canvas, no GPU test passes recorded |
| Actual desktop/mobile screenshots | Offline preview and static fallback only; not live WebGL, Next.js or React Three Fiber |
| npm ping | EAI_AGAIN registry.npmjs.org |
| npm ci | Failed: absent lockfile |
| Offline lock generation | Failed: dependencies not cached |
| npm run lint | Failed: ESLint unavailable |
| npm run typecheck | Failed: missing dependency declarations; semantic verification incomplete |
| npm run build | Failed: next not found |
| Real Next.js/R3F/GSAP/database runtime | Not tested |
| Actual FPS, GPU memory, Lighthouse | Not measured; WebGL denied and production runtime unavailable |
No JS page errors were reported by the completed offline browser suites. Full native WebGL tests (including actual drag, zoom, camera, rendering and context-loss) remain blocked. Source assertions and mathematical tests are not live 3D verification. Evidence files in docs/evidence/v18, raw JSON results and actual screenshots in docs/screenshots/v18.

## Media and preservation
Original video matches uploaded SHA-256 (see docs/v18-preservation.json). All 551 baseline files retained; no audited API/backend, database policy, original content, logo, company photos, master video or deployment scripts changed. FacilityHero changed only to coordinate video pause with active 3D scenes. The prior test assertion for the secondary vial was updated to check the new segment parameter without weakening the intended assertion. Older reports are historical. See docs/v18-3d-asset-inventory.csv for source/license/size and hash. The local globe texture uses Natural Earth public domain data (https://www.naturalearthdata.com/about/terms-of-use/), dissolved boundaries and approximate city reference markers; it does not assert export markets. No third-party stock or generated facility images introduced.

## Run and finish verification on a WebGL-enabled staging machine
1. From a network-enabled folder: `npm install --package-lock-only`; review the lockfile and advisories, `npm ci`, `npm audit --audit-level=high`.
2. If absent, create `.env.local` from `.env.example`, leaving CMS, enquiries and SMTP disabled for baseline visual review. Configure an isolated staging database separately per prior deployment guide; never use HRMS or production credentials for tests.
3. `npm test`, `npm run check:syntax`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run dev`. Visit `/`, `/products`, a product detail, `/certificate` and the exports page. Enable 3D and test rotate/zoom/reset/pause/scroll, touch drag, keyboard, reduced motion, disabled WebGL, resizing, route unmount, hidden tab, dialog, film playback. Confirm all assets load and no console errors. On a real GPU, measure FPS/long tasks and GPU memory where browser tooling supports it; test low-tier hardware and mobile devices.
4. For the offline preview independently, run `node scripts/design-snapshot.cjs /path/to/preview.html` with TypeScript installed. Open HTML in a WebGL2-capable browser. `python scripts/v18-science-browser.py /path/to/preview.html` uses Python Playwright and Chromium with software rendering flags; on denied WebGL use `python scripts/v18-fallback-browser.py /path/to/preview.html`. The native shader cannot be considered verified until this test passes on a supported browser. The full Next.js runtime still needs its own browser verification and production release gate.
5. Existing deployment, data integrity, content, licensing and compliance approval conditions remain. No production services, databases, DNS, or Cloudflare settings touched.
