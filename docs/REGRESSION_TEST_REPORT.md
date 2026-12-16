# Module 01 — actual test evidence

| Check | Result | Evidence |
|---|---|---|
| Baseline npm test | PASS 151/151 | baseline-tests.txt |
| Expanded npm test | PASS 157/157 | final-tests.txt |
| TS/TSX syntax parse | PASS 84 files, 0 errors | syntax.txt (global TypeScript) |
| Media reference audit | PASS 68 route snapshots; 4 assigned AI families; 0 observed placement violations, 0 missing local refs, 0 retired matches | media-audit.txt / module01-media-audit.json |
| Chromium static snapshot layout | PASS 44/44: 22 baseline + 22 after (11 routes at 390/1440); no document overflow, decoded local image failures, missing alt attributes or multiple/missing H1 detected | browser-layout.json |
| Admin fixture layout | PASS 2/2, no document overflow | admin-fixture.json |
| Palette contrast | PASS 5 sampled pairs ≥4.5:1; not full WCAG | contrast.json |
| Actual npm registry | FAIL EAI_AGAIN | npm-connectivity.txt |
| Dependency installation | BLOCKED; timed out, no lockfile | npm-install.txt |
| Live app dev | FAIL next not found | dev.txt |
| Semantic TypeScript | FAIL missing module/type dependencies; actual errors not ruled out | typecheck.txt |
| Lint | FAIL eslint not found | lint.txt |
| Production build | FAIL next not found | build.txt |
| MongoDB integration | FAIL .env.local not found (no isolated test config) | backend-integration.txt |
| Live browser interactions, accessibility audit, API, CMS, security, WebGL, GSAP, video playback, CWV | NOT TESTED this module | runtime unavailable |

Evidence files under `docs/evidence/module01/`. Snapshot browser checks use Chromium with reduced motion, static source snapshots and embedded local assets. External original media is omitted by renderer. No claim of live runtime or actual navigation/form submissions. Screenshot review caught retained scroll state in first pass; fixed screenshot runner to reset viewport and reran all 44 checks. Admin fixture is synthetic layout evidence only; no auth or customer data.

Six added tests cover encoded retired paths, evidence-media policy, distinct posters, shared tokens/heading, observed assigned placements, and asset SHA-256 integrity. Two historical source assertions were updated to reflect intentionally changed poster and evidence guard; behavioral expectations remain. The generated media placement assertion consumes a regenerated audit report; run media:audit after source changes. No new production dependencies or configuration secrets included.


# Module 02 — actual test evidence

| Check | Result |
|---|---|
| Source regression | 164/164 PASS |
| Syntax | 84 files, zero errors (global TypeScript) |
| Source snapshot asset audit | 68 routes, no known retired references or hashes, no missing local refs, 4 reserved generated families with unique observed placement |
| Media validate | 79 registered images, 19 reserved and 39 retired fingerprints, no errors |
| Static layouts | 42/42 (seven routes at six widths) |
| Standalone MP4 playback | 3/3 embedded Chromium playback; direct loopback navigation blocked |
| FFmpeg full decode | 3/3 |
| Original master checksum | identical |
| npm registry | EAI_AGAIN |
| Lint/build | fail: missing dependencies |
| Semantic TypeScript | fail: missing module/type declarations |
| Isolated CMS review/integration | blocked: .env.local unavailable |
| Live browser, accessibility, GSAP, Three.js | not verified |
| Image generation | failed; no new outputs |

Evidence files under `docs/evidence/module02/`. Module 02 is BLOCKED, not verified.


# Module 03 — actual regression results

- Source tests 171/171; syntax 84 files, zero errors.
- Media audit 68 source snapshots and 79 registered images, no gate errors; 13 legacy reuse families remain.
- Chromium source fixtures 30/30 responsive layouts and 21/21 interaction checks, no page errors in final run.
- Image generation failed; no new navigation images.
- Lint/build exit 127, typecheck exit 2, integration exit 9, npm ping EAI_AGAIN. No live Next.js, MongoDB, CMS auth, GSAP runtime, or production verification.
- Module 03 BLOCKED. See evidence/module03 and Module 03 report.


# Module 04 — actual regression results

- Source tests 178/178; syntax 84 files, zero errors.
- Media audit 68 routes, 79 registered images, 4 generated families, 39 retired fingerprints, no gate errors; 13 inherited legacy reuse families remain.
- Chromium source fixtures 7/7 layouts, 5/5 source markup checks, 3/3 standalone native video play/pause, 7/7 offline media adapter interactions; no page errors.
- Image-generation attempt failed; zero new images.
- Lint/build exit 127, typecheck exit 2, integration exit 9, npm ping EAI_AGAIN. No live Next.js, MongoDB, CMS authorization, GSAP/R3F runtime or production verification.
- Module 04 BLOCKED. See evidence/module04 and Module 04 report.

# Module 05 — actual regression results

- 184/184 source tests; 84 TS/TSX files parsed, zero syntax errors.
- 7/7 offline source layouts, 5/5 offline checks, zero fixture page errors; seven full-page widths captured, plus two baseline widths.
- 68-route media audit: 79 registered image files, 4 AI families, 39 retired hashes tracked, no observed placement violations or missing references. 13 legacy reused families remain.
- Lint/build exit 127; semantic typecheck exit 2; integration exit 9 (missing .env.local); npm ping EAI_AGAIN.
- No new generated artwork; tool error. No new live playback, GSAP, WebGL, accessibility or CMS integration verification. Module 05 BLOCKED.

# Module 06 — actual regression results

- 190/190 source tests; 86 TS/TSX files parsed, zero syntax errors.
- 18/18 offline layouts and 8/8 interaction/markup checks; zero fixture page errors. Native original video played and paused separately, FFmpeg decode exit 0.
- 68-route media inventory, 79 assets, four AI families, no gate errors; 13 legacy reuse families. Original upload hash matches.
- Lint/build exit 127, typecheck exit 2, integration exit 9, npm ping EAI_AGAIN. No new image generation; live CMS, GSAP, R3F, end-to-end and performance not verified. BLOCKED.

# Module 07 — actual regression results

- 199/199 source tests (190 baseline + nine new); 86 TS/TSX files parsed with zero syntax errors. 30/30 responsive layouts, 41/41 offline checks, four admin fixture checks, zero fixture page errors.
- 68-route media audit: 79 image files, four generated families, 39 retired hashes, zero static gate errors, 13 inherited legacy reuse families. Static SEO inventory 68 routes with no missing/duplicate metadata.
- npm ping EAI_AGAIN, npm ci/audit no lockfile, lint/build missing executable, semantic typecheck blocked, integration .env.local missing, live E2E package missing. Image generation failed. No live CMS or production verification. BLOCKED.

# Module 08 — actual regression results

- 199/199 baseline; 208/208 final source tests (nine new); 90 TS/TSX parsed, zero syntax errors.
- 22/22 offline layout checks; 20/20 source fixture checks; four admin fixture layout checks and one native original film playback/pause check passed; zero fixture page errors. FFmpeg decode exit 0; master hash matches upload.
- Static media: 79 assets, four existing AI families, 39 retired fingerprints, nine legacy reused families, no gate errors. 68 SEO route records, no missing or duplicate metadata. New generated assets: zero (tool error).
- lint/build 127, typecheck 2, integration 9, E2E 1, npm ci/audit/ping 1 (missing lockfile and EAI_AGAIN). Live Next, CMS, authorization, GSAP, WebGL, enquiry and production verification blocked. Module 08 BLOCKED.

# Module 09 — actual regression results

- 216/216 source tests (208 baseline + eight new), 93 TS/TSX parsed, zero syntax errors. 22/22 offline layouts, 32/32 offline interaction/markup/admin checks (including four admin fixture layouts), zero fixture page errors.
- 68-route media audit: 79 assets, four existing AI families, 39 retired hashes, four legacy reuse families, no static gate errors. Original film checksum matches upload. SEO inventory 68 routes, no missing/duplicate metadata.
- New AI images: zero (tool error). Lint/build exit 127, typecheck 2, integration 9, E2E 1, npm ping 1 (EAI_AGAIN); no lockfile. Live Next.js, CMS, enquiry/quote persistence, animation, WebGL and performance unverified. BLOCKED.

# Module 10 — actual regression results

226/226 source tests; 98 TS/TSX syntax parses, zero syntax errors. 21/21 offline layouts; 22/22 offline interactions/markup/admin checks; zero fixture errors. 70 static SEO routes, 79 local image assets and no static media gate errors. 0 new AI images (tool error). Lint/build 127, semantic typecheck 2, backend integration 9, live E2E 1; registry DNS and source media download unavailable. No live PDF, MongoDB, WebGL, GSAP or document authorization E2E verification. Module 10 BLOCKED.

# Module 11 — actual regression results

234/234 source tests, 98 TS/TSX parsed, 49/49 offline layouts, 4/4 offline checks, 0 fixture errors. WebGL1/2 unavailable. 79 registered images, 4 prior AI families, 39 retired fingerprints, 0 media errors, 4 legacy reuse families. Original video hash matches upload and FFmpeg decode passed. Lint/build 127, typecheck 2, E2E 1, backend integration 9, npm ping 1 EAI_AGAIN. No new AI assets or live rendering/build verified. BLOCKED.

# Module 12 — actual regression results

244/244 source tests (234 baseline + 10 new; two obsolete implementation-specific assertions updated), 98 TS/TSX syntax parses, 0 errors. 64/64 offline layouts; 17/17 actual CSS and fixture interaction checks, 0 fixture errors; 3/3 native video playback checks; SHA-256 original match and full decode. Static media 79 assets, 4 AI families, 39 retired fingerprints, 4 legacy reuse families, 0 errors. SEO 70 routes. Lint/build 127, typecheck 2, E2E 1, backend integration 9, npm ping EAI_AGAIN. No live GSAP/Lenis/R3F/CMS, memory/real performance or production build verified. BLOCKED.

# Module 13 — actual regression results

253/253 source tests, 99 TS/TSX syntax parsed, 32/32 responsive offline layouts, 21/21 offline interaction checks, 4/4 admin fixture layouts, zero fixture errors. 71 static SEO routes, 79 local images, four previously generated families, 39 retired still hashes, four inherited reused artwork families; zero media gate errors. Original film hash matches upload; decode passed. Image generation failed, WebGL1/2 unavailable, registry DNS failed; lint/build 127, typecheck 2, backend integration 9, E2E 1. No live CMS, MongoDB, 3D or GSAP verification. BLOCKED.

## Module 13 refinement — actual tests
257/257 tests; 100 TS/TSX parsed without syntax errors. Eight directory fixture widths passed (320, 375, 390, 768, 1024, 1440, 1920, 2560); two admin layout checks and one private pending-coordinate fixture passed after clarifying ineligible-marker status. No browser page errors. WebGL1/2 unavailable. Media audit passed, 71 static SEO routes without metadata duplicates, original film byte-identical and FFmpeg decode exit 0. Lint/build exit 127, typecheck exit 2, npm registry EAI_AGAIN. Evidence in `docs/evidence/module13-refinement/`. Actual authenticated CMS, live enquiry/storage, R3F/GSAP, accessibility and performance not verified.

# Module 15 — actual regression results
265/265 source tests; 102 TS/TSX syntax parsed, zero errors; 32/32 offline layouts, 15/15 offline checks; zero fixture errors. Static SEO 78 routes, media registry 79 files, one legacy reused family, no gate errors. Original video SHA-256 identical and decode passed. Lint/build 127, typecheck 2, E2E 1, integration 9, registry DNS unavailable. No new AI images, full migration or live runtime verification. Module 14 unresolved; Module 15 BLOCKED.

## Module 16
273/273 source tests; 103 TS/TSX syntax parsed, zero syntax errors; 24/24 offline layouts and 11/11 offline interactions, zero fixture errors. 80 static SEO routes; 79 media files, four existing AI families, one reused legacy family, no media gate errors. Original film checksum identical and FFmpeg decode exit 0. Lint/build 127, typecheck 2, E2E 1, integration 9, registry DNS exit 2. No new generated images, no live MongoDB, actual submission, SMTP, WhatsApp, WebGL, GSAP or production validation. PARTIAL.

## Module 18
280/280 source tests, 103 syntax-parsed TS/TSX files, 689/689 public and 12/12 admin offline layouts, 16/16 final offline interactions. First immediate focus assertion failed; final native close-event wait passed. Production build, semantic checks and live integration blocked. Evidence `evidence/module18/`.

### Module 18 refinement
287/287 Node tests, 103 source files parsed without syntax errors, 400/400 public basic fixture layouts, 36/36 drawer tests and 16/16 repeated interactions. Build/lint/typecheck/E2E/backend integration blocked. See `docs/MODULE_18_REFINEMENT_REPORT.md` for scope and command outcomes.
