# RK Life Care V20 — image replacement and AI art integration

## Scope and release decision
V19 baseline, version raised to 0.20.0. The latest explicit correction overrides the earlier request to use stills from the film: no video-derived stills are used as public imagery. This is a partial AI art delivery, not a finished 18-image campaign or a production-approved release.

## Implemented
- Removed all 36 known extracted frame files (12 originals and two responsive variants each) and all 3 video-derived posters from the public directory. A separate verified ZIP backs up the 39 removed files; do not deploy that backup.
- Three actual image-generation tool outputs (1648 x 928 each) are integrated: scientific hero, unbranded product concept, and conceptual corporate-film cover. Thirteen optimized WebP files include responsive sizes and a square mobile campaign crop. The tool repeatedly returned vial-oriented compositions rather than the requested range of scenes. No procedural render is counted as a newly AI-generated image.
- Added a dedicated editorial scientific campaign after the authentic video hero; changed product fallback, film poster, viewer fallback, navigation, manufacturing imagery and gallery to non-film imagery. Existing route-specific concept assets remain where no suitable new image was generated. The conceptual gallery and all new imagery are labelled as such; actual source product photographs and certification references are retained.
- Public source rendering and SEO reject the known retired image URL patterns, including absolute URLs and percent-encoded folder names. Published CMS gallery and product image fields are filtered at read time; no MongoDB data has been written. Uploaded copies under opaque CMS media IDs or different names cannot be identified without inspecting the live database and media storage. Before deployment, review these manually; no claim of complete live CMS cleanup is made.
- Original film SHA-256: d2a06b8ab3e5cd33558e31d4a529225111c6e469929f977f756c80b79bd6c9c3, identical to the user upload. Existing silent desktop/mobile background video files preserved. Original audio-bearing film remains in the click-to-play viewer. No new frame extraction occurred.
- The original company content JSON, logo, admin, API routes, authentication, enquiry/quote and deployment files remain unchanged. CMS public read and SEO image policy were changed only to guard known retired paths. Existing Three.js and GSAP implementations retained, not runtime verified.

## Actual tests
- 151/151 Node regression tests passed; four V20 tests added. Four earlier assertions/test files adjusted to reflect the explicit retirement of stills and new artwork, not to claim the old frame references remain.
- 83 TS/TSX source files parsed, zero syntax errors.
- Source snapshot generator produced 68 route variants. The full interactive browser preview attempt timed out; local-file browser navigation returned ERR_BLOCKED_BY_ADMINISTRATOR. A reduced, static source-markup fixture was rendered in Chromium at 1440 and 390px. Four page/viewport checks passed: homepage desktop and mobile, products mobile, manufacturing desktop; no detected document overflow or failed local image decode. 203 decoded image instances in total (including duplicates). Captures are static source snapshots, not live application or video playback screenshots.
- `npm run lint` failed: eslint missing. `npm run typecheck` failed: package/type dependencies unavailable. `npm run build` failed: next executable missing. No successful live Next.js, WebGL, GSAP, CMS or video playback verification in this version.

## Still outstanding
15 of the 18 named requested image concepts, plus separate transparent decorative assets, were not generated. Factory, veterinary, laboratory, logistics, partner and other imagery still uses the previous non-video conceptual library. Some requested scenes overlap existing generated vial subjects but are not counted as completed. Full live browser validation, motion testing, product photo and certification review, live CMS/media audit, and production build are release blockers. No production server or domain change made.

## Installation
Use the V20 ZIP in a separate folder. Install dependencies, review lockfile and audit, keep existing protected environment config, run lint/typecheck/tests/build, and use the staging site for verification. Do not import the retired-still archive into public storage. The standalone HTML preview is generated from source JSX and baseline data, not a database-connected app.
