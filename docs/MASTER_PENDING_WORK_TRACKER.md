# Master pending-work tracker

Date: 2026-12-16. Branch: `work/master-completion`. Recovery checkpoint: `d95fa72` on `recovery/pre-master-completion`. Runtime: Node v26.13.1, npm 11.20.0, Next.js 15.5.31. Production server exercised at `http://127.0.0.1:3010` after `npm run build`. No public deploy.

Status values are only VERIFIED, FIXED AND VERIFIED, PARTIAL, BLOCKED, FAILED, NOT STARTED.

Previous statuses are taken from `docs/MODULE_TRACKER.md` before this pass.

## Phase 01 — Environment

| Module | Requirement | Previous | Root cause | Implementation | Files | Test | Result | Remaining | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Inspect codebase and module reports | Runtime blocked | Reports existed; live build had not been proven | Read tracker, media audit, env template, and source | `docs/MODULE_TRACKER.md` and source | Source inspection | Tracker and audit read; baseline preserved | None | VERIFIED |
| 01 | Node and npm compatibility | Runtime blocked | Not rechecked in the last module | Confirmed installed versions | — | `node -v`, `npm -v` | v26.13.1 and npm 11.20.0 | None | VERIFIED |
| 01 | Dependency install and lockfile | Install previously failed in older attempts | Lockfile and `node_modules` already present | No reinstall forced; `sharp` was already a devDependency from image conversion | `package.json`, `package-lock.json` | `npm test`, `npm run build` | Both succeeded | `npm audit` still reports 14 vulnerabilities | PARTIAL |
| 01 | Environment template without secrets | CMS disabled | No `.env.local` | Documented newsletter and WhatsApp variables as empty | `.env.example` | File review; `.gitignore` ignores `.env*` except the example | Secrets not committed; values empty | Real credentials still absent | VERIFIED |
| 01 | TypeScript | Build blocked | Inference and `any` errors | Typed returns, `CmsValue`, lighting tuples | Listed in the blocker report | `tsc` via `next build` typecheck | Build typecheck passed | None | FIXED AND VERIFIED |
| 01 | ESLint errors | Errors failed the build | Links, entities, `any`, `arguments` | Fixed errors; warnings left | Same | `npm run build` lint step | Errors gone; unused-var and `<img>` warnings remain | Warnings do not fail the build | FIXED AND VERIFIED |
| 01 | Next.js config, imports, dev/prod startup | Build blocked | Type and lint errors | Production build and `next start -p 3010` | App routes | `npm run build`, server log `Ready` | Build exit 0; server Ready | Dev server not left running | FIXED AND VERIFIED |
| 01 | Hydration and console | Unverified | Not fully instrumented | Browser opened `/`, `/gallery`, `/blog`, `/contact-us`, `/admin/login` | — | Accessibility snapshots | Pages rendered; no hydration crash observed | Console log was not captured as a file | PARTIAL |
| 01 | Public and admin routes | Unverified | — | HTTP checks | — | curl | 200 on `/`, `/gallery`, `/about-us`, `/products`, `/contact-us`, `/blog`, `/global-presence`, `/quality-assurance`, `/manufacturing`, `/services`, `/admin/login`. `/admin` 307 to dashboard then login | Not every nested product and article URL was opened | PARTIAL |

## Phase 02 — Images

| Module | Requirement | Previous | Root cause | Implementation | Files | Test | Result | Remaining | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 02 | Audit images and duplicates | 13 legacy families cited historically | Current hash audit no longer matches that older count | Registry and audit refreshed for one new family | `docs/media-asset-manifest.json`, `docs/module02-media-audit.json` | `node scripts/module02-media-validate.mjs` | registered 82, errors [], exact duplicate hashes 0, perceptual candidates 0, legacy reused families 1 | One shared homepage file remains | PARTIAL |
| 02 | Remove video-extracted stills; keep the film | Retired stills already gated | — | Film bytes not rewritten | `public/videos/facility-story.mp4` | `certutil -hashfile` SHA256 | `d2a06b8ab3e5cd33558e31d4a529225111c6e469929f977f756c80b79bd6c9c3` matches the recorded master | None for the film file | VERIFIED |
| 02 | Replace every reused family with original generated art | Generator had failed; 13 families | Generator works now; only one new family was produced | `media-science` WebP at 1672, 960, and 480 | `public/images/ai-generated/media/` | Validator and media tests | Audit still lists `/visuals/studio-glass.webp` on `/` science-study and scientific-visualization | Those two placements still share one file | PARTIAL |
| 02 | Do not present generated art as facility evidence | Policy already rejected `/images/ai-generated/` as evidence | — | Media-center caption states it is not a photograph | `components/MediaCenter.tsx` | Browser text on `/gallery` | Caption visible | None | VERIFIED |
| 02 | Alt text, responsive sizes, registry | Partial | New family needed registration | srcSet on the concept image; hashes reserved | `src/media-fingerprints.mjs`, manifest | Hash test inside `npm test` | 291/291 passed, including registry hash match | Shared studio-glass placement | PARTIAL |

## Phases 03–09 — Existing site behavior

| Module | Requirement | Previous | Root cause | Implementation | Files | Test | Result | Remaining | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 03 | Desktop navigation and mega menu | Live build blocked | — | Preserved | Existing header | Browser at 1366: About submenu expanded | Links: Our story, Infrastructure, Our locations, Global presence | Keyboard-only tab order not fully walked | PARTIAL |
| 03 | Mobile navigation | Offline only | — | Preserved | Existing header | Browser at 390: Open menu expanded | Close, search, and mobile submenus present; no horizontal overflow | Physical device not tested | PARTIAL |
| 03 | Global search | Offline index tests | — | Preserved; gallery now searchable | `src/backend/public-search.mjs` | DOM status “74 results · Showing 10”; unit test | Index includes `/gallery` | Live CMS search not available | PARTIAL |
| 03 | Admin-managed navigation | CMS blocked | No MongoDB | No data change | — | `/api/ready` | `{"status":"unavailable"}` | `MONGODB_URI` and `CMS_ENABLED` | BLOCKED |
| 04–06 | Homepage, About, manufacturing, services | Live runtime blocked | — | Copy and routes preserved | Existing pages | Browser `/` and curl 200 | Homepage chapters, CTAs, and product names rendered. No blank crash | Unique art still shared on two homepage sections | PARTIAL |
| 04, 07, 11 | Interactive 3D on the homepage | WebGL unverified | Embedded browser showed the static alternative | No scene rewrite | Existing R3F components | CDP at 390px | `canvas` count 0; “Static view” controls present | A browser with a live WebGL context | PARTIAL |
| 05 | Homepage scroll storytelling | Live GSAP unverified | — | Not rebuilt | Existing motion code | Page rendered | Content readable. ScrollTrigger was not measured with a timeline | Live GSAP trace | PARTIAL |
| 07 | Product catalog from source data | Live CMS blocked | — | No invented products | Existing catalog | Homepage product links and `/products` 200 | Names such as Cefuroxime Sodium for Injection rendered from source | Admin create/edit/delete against MongoDB | BLOCKED |
| 08 | Original corporate film | Checksum previously recorded | — | Player opens the same file | `components/MediaCenter.tsx` | Dialog video `readyState` 4, 1920×1080, duration 28.266s, error null | Playback metadata loaded from `/videos/facility-story.mp4` | None for file integrity | VERIFIED |
| 09 | Services and B2B pages | Live blocked | — | Preserved | Existing routes | curl `/services` 200; homepage service cards | Copy rendered | Live CMS edits | PARTIAL |
| 10 | Quality page and documents | Live document E2E blocked | — | No new certificates | Existing quality routes | curl `/quality-assurance` 200 | Page available. Upload, preview, and private download not executed against storage | Authorized CMS storage and a non-production document | BLOCKED |
| 11 | Three.js dependency and fallbacks | Live WebGL blocked | No canvas in this browser | Source fallbacks retained | Existing scenes | `npm test` WebGL source tests; browser canvas count | Tests passed. Live WebGL not observed | WebGL-capable verification browser | PARTIAL |
| 12 | GSAP, ScrollTrigger, Lenis | Live unverified | — | Not rebuilt | Existing motion | Source tests passed; pages rendered | No flicker crash observed. No performance trace of ScrollTrigger | Live animation profiling | PARTIAL |
| 13 | Globe and verified international data | Live WebGL/CMS blocked | — | No new countries invented | Existing global page | curl `/global-presence` 200 | Page available. Live globe interaction not exercised | WebGL plus CMS | PARTIAL |

## Phase 10 — Module 14 gallery

| Module | Requirement | Previous | Root cause | Implementation | Files | Test | Result | Remaining | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 14 | Public media center | NOT IMPLEMENTED | Route was hidden when CMS gallery was empty | `/gallery` always published | `src/qa-policy.mjs`, `content/routes.ts`, `app/(public)/[...slug]/page.tsx`, `components/MediaCenter.tsx` | Browser and curl 200 | Title “Company Gallery”; 2 items without CMS | CMS facility rows need MongoDB | PARTIAL |
| 14 | Film player, filters, search, dialog | NOT IMPLEMENTED | No media center | Native dialog, category buttons, search | `src/media-center.mjs`, `components/MediaCenter.tsx` | Click Play; filter Film | Video loaded. Film filter showed “1 matching item”; All restored 2 | Fullscreen on a physical phone | PARTIAL |
| 14 | Unique concept art | Generation blocked | — | One labeled AI family | `public/images/ai-generated/media/media-science*.webp` | Validator | Registered; caption says it is not a photograph | More placements still share art | PARTIAL |
| 14 | Admin upload and ordering | CMS blocked | Upload policy allows PNG, JPEG, PDF only | Gallery fields extended. No arbitrary video upload | `src/cms/policy.mjs`, `src/industrial-policy.mjs` | Unit tests | Unsafe `javascript:` facility rows rejected | Live admin session and MongoDB | BLOCKED |

## Phase 11 — Module 15

| Module | Requirement | Previous | Root cause | Implementation | Files | Test | Result | Remaining | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 15 | Article archive, filters, summaries | Partial source | — | Preserved | Existing editorial pages | Browser `/blog` | “9 matching articles”; topic, year, and sort controls | Full original archive is still described on the page as a selected migration | PARTIAL |
| 15 | Scheduled publishing | Not executed | No database | `publishDueArticles` wired into the worker | `src/editorial-schedule.mjs`, `scripts/backend-worker.mjs` | Unit tests | Logic passed. No row was updated in a database | MongoDB | BLOCKED |
| 15 | Newsletter and unsubscribe | Not implemented | No secret or database | Fail-closed API and form | `app/api/newsletter/`, `src/newsletter-policy.mjs`, `components/NewsletterForm.tsx` | POST `/api/newsletter`; browser form | HTTP 503 “No address was saved.” Subscribe disabled until consent | `CMS_ENABLED`, `MONGODB_URI`, `NEWSLETTER_UNSUBSCRIBE_SECRET` | BLOCKED |
| 15 | Unique editorial covers | Generation incomplete | — | No new article covers generated | — | — | Existing covers unchanged | Placement-specific generation | PARTIAL |

## Phase 12 — Module 16

| Module | Requirement | Previous | Root cause | Implementation | Files | Test | Result | Remaining | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 16 | Contact and enquiry UI | Partial | — | Form preserved | Existing enquiry components | Browser `/contact-us` at 320 | 49 controls, no horizontal overflow | Live write | PARTIAL |
| 16 | MongoDB persistence | Blocked | No `.env.local` | No production data touched | — | `/api/ready` | `unavailable` | Isolated `MONGODB_URI` | BLOCKED |
| 16 | SMTP notification and acknowledgement | Disabled | `SMTP_ENABLED` false and no credentials | Not simulated | `.env.example` | Source tests for disabled SMTP | Tests assert no delivery when disabled | SMTP host, user, password, from address | BLOCKED |
| 16 | WhatsApp delivery | Not a provider integration | Only `wa.me` share links exist | Env names documented; no send call added | `.env.example` | Code inspection | No delivery occurred | Provider token and phone number id, plus consent | BLOCKED |
| 16 | Admin lead dashboard | CMS disabled | — | Login tells the truth | `components/admin/AdminLogin.tsx` | Browser `/admin/login` | “CMS is disabled.” Sign-in button disabled | Administrator account in MongoDB | BLOCKED |

## Phase 13 — Module 17 design system

| Module | Requirement | Previous | Root cause | Implementation | Files | Test | Result | Remaining | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 17 | Central tokens | NOT STARTED | Module 01 already had `brand.css` | Added `design-system.css` and imported it first | `app/(public)/design-system.css`, `app/(public)/brand.css` | Unit test for token markers; browser computed style | `.media-toolbar label` display `grid`, 8px between label text and input | Legacy page CSS was not rewritten | PARTIAL |
| 17 | Shared empty, error, form, and media patterns | NOT STARTED | — | Used by media center and newsletter | `design-system.css` | Browser gallery and blog | Controls rendered | Admin screens still use earlier admin CSS | PARTIAL |

## Phase 14 — Responsive

| Module | Requirement | Previous | Root cause | Implementation | Files | Test | Result | Remaining | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 18 | Runtime widths | Offline layouts only | — | No layout rewrite required for the measured pages | — | Chromium emulation via device metrics | No document horizontal overflow at 320, 375, 390, 430, 768, 1024, 1366, 1440, 1920, 2560, or 844×390 landscape on the pages measured | Firefox, WebKit, Safari, and physical devices | PARTIAL |

Measured pages: `/` at 320 and 390; `/gallery` at 320 and 768; `/contact-us` at 320, 375, 430, 1024, 1366, 1440, and 1920; `/blog` at 390, 844×390, and 2560. This is emulation, not a physical device.

## Phases 15–17 — Security, performance, production

| Module | Requirement | Previous | Root cause | Implementation | Files | Test | Result | Remaining | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 15 | Live MongoDB CRUD and indexes | Unverified | No database URI | Newsletter index code exists; not created in a server | `src/cms/db.mjs` | `/api/ready` | Unavailable. No CRUD performed | Isolated MongoDB | BLOCKED |
| 15 | Admin auth redirect | Source-tested | — | Preserved | Existing auth | curl | `/admin/dashboard` 307 to `/admin/login` when logged out | Session expiry against a real login | PARTIAL |
| 15 | Dependency vulnerabilities | Not cleared | Upstream packages | `npm audit fix --force` was not run | — | `npm audit` | 1 critical, 3 high, 10 moderate | Upgrades that need a compatibility pass | PARTIAL |
| 16 | Lighthouse mobile, homepage | Not measured | — | Measured, not tuned to the target | — | Lighthouse  via system Chrome, mobile, `http://127.0.0.1:3010/` | Performance 80, Accessibility 96, Best Practices 100, SEO 58 | Performance and SEO below the stated targets | FAILED |
| 16 | INP | Not measured | Automated clicks produced an empty event-timing buffer | No invented number | — | `PerformanceEventTiming` after filter clicks | Buffer empty | A user-input trace in Chrome | BLOCKED |
| 17 | Test suite and production build | Build previously blocked | — | Windows path assertion corrected earlier; suite re-run | `tests/backend.test.mjs` and new tests | `npm test`; `npm run build` | 291 passed, 0 failed. Build exit 0 | E2E against MongoDB, SMTP, and WhatsApp | PARTIAL |
| 19–25 | Future modules | NOT STARTED | Requirements were not supplied | None | — | — | — | Module specifications | NOT STARTED |
