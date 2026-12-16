# RK Life Care V19 — mobile interaction and responsive audit

## Scope and decisions
Continued from the V18 archive, with no backend rewrite. The original user-provided prompt requests mobile-specific art direction, mobile media and 3D optimization, responsive public and admin interfaces, accessibility and actual tests. This release implements a subset; it is not a verified production release.

- Mobile hero uses an uncropped 16:9 video panel followed by editorial copy and both CTAs. Tablet uses a separate intermediate composition; desktop retains the original video hero.
- Existing muted mobile playback, manual play/pause, viewport/visibility handling and modal coordination retained; slow 3G is included in the poster-first policy. A 768px local poster avoids loading the 1920px image on narrow screens. The underlying image is the video poster; no duplicate poster fetch is required by the background video.
- New 640×360 H.264 silent derivative at 20fps, 28.25 seconds. Master remains identical to the upload, including original audio; desktop derivative unchanged. Mobile derivative does not crop the source.
- Native scrolling on coarse pointer/smaller layouts; desktop Lenis remains, GSAP matchMedia reinitializes with responsive conditions; hero/capability parallax limited to desktop. Reduced-motion behavior retained.
- Mobile catalog presents search, visible category buttons and a native sort disclosure (not a full filter drawer). Under 600px, product cards are one column; 600–1050px uses two columns. Existing verified product filtering and pagination retained.
- Forms retain the existing API and response validation, add autofill/appropriate keyboard attributes, 16px inputs, larger touch targets, consent target and submitting state. No actual enquiry was sent.
- Fullscreen mobile search, explicit Escape handling, safe-area dialog padding, sticky dialog controls, touch target refinements. Manufacturing story uses natural flow below desktop breakpoint.
- Admin shell uses a native narrow-screen navigation dialog with focus restoration; existing server authorization and module links retained. Table scroll containers and form/touch sizing refined. Admin login and shell examined as source-derived fixtures with no real account or database data.
- Lower-quality scene tier extends to widths below 1024px; opt-in one-scene rendering and static fallback retained. Live WebGL unavailable in prior environment; not newly verified here.

## Actual measurements
| Asset | V18 bytes | V19 bytes | Reduction |
|---|---:|---:|---:|
| Mobile MP4 | 1,353,314 | 922,618 | 31.8% |
| Hero poster (desktop source vs mobile derivative) | 106,938 | 27,872 | 73.9% |
| Original film | 9,743,150 | 9,743,150 | 0% |

The original film SHA-256 matches the uploaded file: `d2a06b8ab3e5cd33558e31d4a529225111c6e469929f977f756c80b79bd6c9c3`. These are file-size measurements, not real-world page-load speed. In-memory offline HTML injection until hero poster decode was 6604 ms on the final run; the snapshot embeds all media and routes and is not representative of network loading or production LCP. No valid LCP/INP/CLS or Lighthouse measurements, GPU profiling or actual device tests were possible.

## Executed checks
- `npm test`: 147 pass / 0 fail; 5 new tests. Three initial assertions caught optional-chain cleanup changes; explicit guarded cleanup was restored without deleting tests.
- `npm run check:syntax`: 83 TS/TSX files parsed, zero syntax errors using global TypeScript.
- `scripts/v19-mobile-browser.py`: 279/279 layout checks; 68 public snapshot routes at 390 and 768px and 11 major routes at all 15 requested widths; 23/23 interaction checks; zero JS page errors. First run caught Escape on type=search; explicitly closed dialog on Escape in source and preview, then reran. Checks include full 16:9 media, mobile play/pause, poster mode, both CTAs within 390×844 screenshot, touch target sizes, search and filtering, autofill, menu and focus restore. Root font-size change to 200% produced no document overflow on three routes; not a full browser zoom or screen-reader assessment. Layout checks measure document overflow, H1 count and already-completed image failures; they do not certify every image, all clipping or complete WCAG compliance.
- `scripts/v19-admin-browser.py`: 23/23 source-derived fixture checks; 5 widths; native modal open/close, focus restoration, table containment and disabled login layout; no authenticated admin workflow tested. Fixture generator had script quoting and repeat-declaration issues fixed and retested.
- `npm ping`: EAI_AGAIN, registry inaccessible. `npm ci --offline`: EUSAGE missing lockfile. `npm audit --offline`: ENOLOCK. `npm run lint`: exit 127, eslint absent. `npm run typecheck`: exit 2, dependencies/types absent. `npm run build`: exit 127, next absent. These are release blockers.
- Original master, logo, content and all unmodified server/deployment source files preserved. 616 baseline files retained; 14 baseline files modified.

## Changed baseline files
- `app/(public)/brand.css`
- `app/admin/admin.css`
- `components/Catalog.tsx`
- `components/Enquiry.tsx`
- `components/FacilityHero.tsx`
- `components/Header.tsx`
- `components/Motion.tsx`
- `components/Search.tsx`
- `components/admin/AdminShell.tsx`
- `package.json`
- `public/videos/facility-mobile.mp4`
- `scripts/design-snapshot.cjs`
- `scripts/v17-preview-interactions.js`
- `src/visualization/scene-policy.mjs`

## Remaining requirements and verification
No authenticated MongoDB/CMS tests, live React/GSAP/R3F or physical iOS/Android, Safari, Firefox, Edge or foldable testing. No live mobile keyboard or safe-area hardware checks. Full category filter drawer, dedicated sticky product enquiry button and further admin module-by-module improvements remain incomplete; no unverified WhatsApp or career flow was added. Offline preview is source JSX snapshot and independent preview JS, not actual Next.js runtime. Original product photos and current certificate approvals remain partial from earlier releases.

On an internet-enabled isolated test machine: npm install (review the new lockfile), npm ci, npm audit, npm run lint, npm run typecheck, npm test, npm run build. Configure separate MongoDB test database and start app, then run npm run test:e2e against loopback. Validate public enquiry only using test records; test real admin roles, publishing, forms and notification workflows. Test mobile Safari/Chrome on physical hardware, accessibility and Lighthouse throttled mobile. No production release until verification and approval.
