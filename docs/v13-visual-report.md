# RK Life Care — V13 visual refinement (0.13.0)

**Release decision: NOT READY FOR PRODUCTION.** This is an incremental public-frontend refinement of V12, not a backend rewrite or a live launch.

## Baseline and improvements
Reviewed V12's saved Chromium desktop and mobile source-snapshot screenshots. The hero was bounded by a visible rectangular edge; images were repeated across manufacturing chapters; the product hero duplicated imagery; mobile CTA spacing delayed the artwork. The application could not be launched due missing npm dependencies. Reworked the hero with a larger blended image composition, enlarged desktop logo, reduced mobile vertical spacing, refined editorial layout and distinct page families. Introduced chapter links, published-data capability image rail and accessible native fullscreen image dialog with previous/next and keyboard controls. Refined product detail layout to prioritize the actual product image and specifications; original category links and enquiry URLs remain. New local conceptual sample-vial artwork and 480/960-pixel WebP variants for six visual families. Source image remains preferred with explicitly labeled concept fallback. Motion now has scoped gallery entrances and avoids animating hero or dialog images through the generic reveal, preventing competing transform effects in source. Existing 3D components remain; no new live WebGL behavior verified. CSS and route-aware motion changes are not a full transition choreography or redesign of every individual product page.

Original site homepage and published company information checked at https://rklifecare.com/ (2026-12-14); current claims and contact data not rewritten. Direct facility asset download timed out resolving the host; prior image generation attempts failed. This version uses programmatic original illustration, not generated photorealism or stock photography. No additional real company photos verified/downloaded. See `v13-media-inventory.csv`.

## Actual checks
- 112/112 Node unit and source-regression tests passed; 5 new tests. 72 TS/TSX files parsed without syntax errors (not semantic checking).
- Offline Chromium source-JSX preview: 68 public route variants; 202/202 viewport checks across 320, 375, 430, 768, 1024, 1440, 1920, 3840 on 11 selected routes and 375/1440 on the others. No detected horizontal document overflow, missing H1, completed-image errors or JS page errors. Lazy images not necessarily requested by this check.
- Nine preview interaction assertions: next/previous hero slide, mobile menu, gallery horizontal scrolling, open/next/previous/close image dialog and chapter anchor navigation. These are offline emulation assertions, not React handler tests. Browser screenshots saved in `docs/screenshots`.
- `npm view next version --fetch-retries=0`: EAI_AGAIN registry DNS failure; no dependencies/lockfile. `npm run lint` 127; `npm run typecheck` 2 (dependencies absent); `npm run build` 127. Live runtime, database, forms, CMS, WebGL, GSAP, real search, full browser accessibility and performance remain untested. No new production deployment or external system changes.
- `docs/evidence/v13/preservation.json` records exact baseline file comparison; no protected source changes.

## Internal design assessment (subjective, offline screenshots only)
Scores are editorial judgements of static design, not independently validated usability or award results. No score assigned to unavailable runtime measurements.

| Criterion | V12 | V13 | Observation |
|---|---:|---:|---|
| First impression | 7 | 8 | Larger hero visual integrated into forest backdrop. |
| Brand consistency | 8 | 8 | Logo remains original; green/ivory system maintained. |
| Logo compatibility | 8 | 8 | Larger logo on white masthead. |
| Color harmony | 8 | 8 | Rich forest and mint contrast. |
| Typography | 7 | 8 | More focused product hero; headline spacing refined. |
| Photography | 3 | 3 | Concept illustrations, not authentic facility photography. |
| Layout creativity | 7 | 8 | Chapter rail and fullscreen gallery improve composition. |
| Visual hierarchy | 7 | 8 | Less duplicate product art; clearly structured content. |
| Motion design | — | — | Live runtime not tested. |
| 3D integration | — | — | Live WebGL not tested. |
| Desktop experience | 7 | 8 | More integrated hero and wider gallery. |
| Mobile experience | 7 | 8 | Tighter vertical spacing, swipeable gallery, tested layout. |
| Accessibility | — | — | Native dialog, labeled controls and reduced motion implemented; axe/manual tests pending. |
| Usability | — | — | Preview navigation checked, actual workflows unverified. |
| Performance | — | — | Smaller WebP variants bundled; no Lighthouse or field data. |

## Next verification
On an internet-enabled staging machine, resolve and review npm lockfile, run npm ci, npm audit, npm run lint, npm run typecheck, npm test, npm run build. Configure isolated RK test MongoDB, run production-mode local app, execute npm run test:e2e with appropriate browsers, and validate actual WebGL, GSAP, CMS, form and gallery keyboard behavior. Obtain approved high-resolution facility/product photographs and current certificate documents. Full original content/advanced backend completion and prior release blockers remain. Do not replace the live website until required checks pass.
