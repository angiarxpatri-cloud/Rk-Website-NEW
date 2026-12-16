# RK Life Care Inc — V14 Signature Brand Experience (0.14.0)

**Release status: NOT READY FOR PRODUCTION.** The existing V13 source was modified directly; this is not a restart or a production deployment.

## Creative review and actual changes
Reviewed the V13 saved Chromium desktop and mobile snapshots. V13 had a dark full-width campaign and a separate rectangular vial illustration. V14 introduces a predominantly ivory clinical opening, large editorial type and a new pale-mint studio composition, with strategic dark sections. The original company logo is unmodified. The new fallback hero copy is “Advancing science. Delivering excellence.” Published CMS homepage headline, description and CTA overrides remain authoritative, so an already seeded CMS will retain its published wording until an authorized content edit.

- `components/CinematicHero.tsx`: light opening campaign; new local concept art; four existing slides and controls retained, including pause and optional playback. Interactive 3D remains opt-in for eligible devices.
- `components/ScienceStudy.tsx`: new three-state visual exploration with actual buttons, accessible pressed state and live descriptive text. Abstract network is explicitly non-chemical, not drug information.
- `components/VialScene.tsx`, `SceneFrame.tsx`: additional secondary vial composition, pale scene backdrop, updated camera framing and fallback. Existing viewport, reduced-motion, WebGL availability and hidden-tab safeguards retained. Live rendering not tested.
- `components/Motion.tsx`: brief non-blocking first-visit logo reveal, session-storage guard, scrubbed hero copy motion, less hidden essential content in generic reveals. Existing GSAP cleanup and reduced-motion behavior retained. This does not implement a complete choreographed route transition or intro film; live GSAP not verified.
- Homepage: separate human/veterinary concept art, redesigned manufacturing chapter composition, science study, magazine-style insight layout, partnership CTAs including direct-call link. Original film link remains a genuine YouTube destination, not an in-page player: existing CSP forbids frames and no original video file was downloaded. No fake play action added.
- Interior routes: distinct human/veterinary hero imagery, scientific blog imagery, revised contact and credential composition, gallery uses accessible existing lightbox when published records are present. Product specifications, forms and URLs are retained. Shared public styles cover all source routes; this is not an individual bespoke redesign of every product or blog detail.
- `scripts/render-precision.py`: reproducible new original local illustrative art (precision studio, molecular study, veterinary study) and 480/960/1500px WebP variants. SVG originals included. No actual RK Life Care facility/product photographs or new stock photographs obtained. Source media still preferred where available. The original site was checked at https://rklifecare.com/; source confirms human/veterinary dry injection positioning and corporate film. Image generation failed to start; asset download remains blocked by DNS. See `v14-media-inventory.csv`. Artwork is intentionally labeled conceptual.
- First visual review found a punctuation orphan in the science heading. Adjusted typography and wrapping, regenerated preview and repeated all checks. Actual before/after desktop and mobile snapshots are included under `docs/screenshots/`.

## Actual tests and evidence
| Check | Result |
|---|---|
| Node unit/source regression tests | 117 passed, 0 failed, 0 skipped (112 retained + 5 new) |
| TypeScript parser | 73 TS/TSX files, 0 syntax errors |
| Chromium offline snapshots | 68 static source route variants; 202/202 viewport checks |
| Offline interactions | 11/11 (hero next/prev, mobile menu, gallery scroll/open/next/prev/close, chapter link, science selection/reset) |
| Browser JS page errors | 0 in offline tests |
| npm registry | FAIL: EAI_AGAIN |
| npm ci --offline | FAIL: missing package-lock.json |
| npm audit --offline | FAIL: ENOLOCK |
| npm run lint | FAIL: eslint not found |
| npm run typecheck | FAIL: unresolved Next/React/dependency types; semantic correctness not verified |
| npm run build | FAIL: next not found |
| Actual Next.js browser and MongoDB / CMS workflows | NOT TESTED |
| WebGL, GSAP motion, video playback, real forms and search | NOT TESTED |
| Real-user Core Web Vitals, Lighthouse, WCAG compliance | NOT TESTED |

The preview is a source-JSX snapshot and simulates selected interactions without React/Next runtime. It does not submit forms or access MongoDB. 202 layout checks: 8 widths (320,375,430,768,1024,1440,1920,3840) on 11 selected route variants, plus 375/1440 for the remaining variants. The layout test checks horizontal overflow, one H1 and completed-image failures; it does not guarantee all lazy images, actual accessibility or all live states. Browser screenshots are from that preview, not from the deployed application. The exact command outputs are included under `docs/evidence/v14/`. No invented performance numbers or design awards.

## Preservation
All 341 V13 baseline files retained. 53 protected source/config files in `src/`, `app/api/`, `app/admin/`, `deployment/` and selected root/content/logo configuration are byte-for-byte unchanged. The original company content JSON and logo are unchanged. No backend behavior or database changed. Full file comparison in `docs/evidence/v14/preservation.json`. No credentials, production data, installed dependencies or build caches included.

## Run locally on an internet-enabled machine
1. Extract ZIP into a separate folder. Open in Cursor. Generate and review a lockfile with `npm install --package-lock-only`, then run `npm ci` and `npm audit --audit-level=high`.
2. Copy `.env.example` to `.env.local`, configure the isolated RK test database only when testing CMS, keep external notifications and search indexing disabled until approved. Do not overwrite any existing environment file.
3. `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`. Resolve failures before proceeding.
4. `npm run dev` and visit `http://localhost:3000`. Admin login `/admin/login`; CMS requires separate MongoDB setup and administrator initialization per earlier deployment guides.
5. After a successful production build, run local Playwright, security and SEO checks using the existing scripts. Test actual CMS changes, enquiry persistence, interactive 3D, GSAP, keyboard access and mobile devices. Capture real runtime screenshots. Review approved authentic photography, complete original product specs, legal content and certifications before production approval.

No Windows services, MongoDB data, DNS, Cloudflare settings or live corporate website were changed. The final visual ambition remains constrained by lack of real facility photography and unavailable live runtime. Existing backend implementation remains unverified, not declared working simply because it is retained.
