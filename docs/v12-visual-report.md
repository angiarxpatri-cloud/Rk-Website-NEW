# RK Life Care Inc — V12 signature campaign redesign (0.12.0)

**Release decision: NOT READY FOR PRODUCTION.** V11 continued in place; no production changes. Design inspiration: Apple design guidance (https://developer.apple.com/design/human-interface-guidelines/layout) and product presentation (https://www.apple.com/uk/iphone/); independently designed, no third-party artwork or layout copied.

## Implementation
- New full-screen forest-green campaign hero with original local 1600×1100 WebP vector-derived glass-vial artwork, editorial headline, molecular details, mouse parallax, slide controls and accessible static artwork. Original company logo unchanged.
- Existing React Three Fiber vial retained; scroll-linked camera distance and position added. Device/reduced-motion guard, scene fallback, hidden-tab/offscreen protection retained. Actual WebGL rendering not tested.
- Manufacturing chapters use published capability records with separate concept images and CSS sticky visual; GSAP scroll parallax with existing cleanup lifecycle. No invented processes.
- Alternating service features, staggered portfolio panels, varied insights composition, credential and contact styling, separate page hero families for product, category, article, capability and contacts. Existing content and original routes retained.
- Image-led mega menu, active navigation indicator, opt-in product image enlargement via native dialog, optional specification definition list; mobile adjustments and keyboard/reduced motion protections.
- Existing four procedural V11 visuals remain available. The new campaign asset is an original vector illustration, not a photo or an actual product. Image-generation tool failed to start. Original remote photo references retained, but no new authentic company photos downloaded or verified in this turn. No third-party stock license claimed. See v12-media-inventory.csv. Fonts use existing system stacks; no additional font downloads.
- 58 protected baseline files (src, admin/API, admin components, content, deployment and logo) byte-identical; all 295 baseline files retained. No DB or server access. Source comparison: docs/evidence/v12/preservation.json.

## Test evidence
| Check | Result |
|---|---|
| Node unit/source regression suite | 107 passed, 0 failed, 0 skipped |
| TypeScript syntax parsing (global compiler) | 70 files, 0 syntax errors |
| Offline Chromium source snapshot | 68 public route variants; 202/202 layout checks; no detected horizontal overflow, H1 count errors, completed-image failures, or page errors in those checks |
| Offline interactions | Previous/next slide, mobile menu, anchor scroll, product image dialog open/close passed |
| npm install --package-lock-only | Timed out, exit 124; no lockfile created |
| npm run lint | Exit 127, eslint unavailable |
| npm run typecheck | Exit 2, missing project dependencies; semantic verification not complete |
| npm run build | Exit 127, next unavailable |
| Live Next.js, CMS, WebGL, GSAP, authentication, database | Not tested |
| Accessibility audit, Lighthouse, browser matrix | Not tested |

Snapshot is generated from JSX via a lightweight rendering adapter, not React runtime. Remote images are substituted with local illustration or unavailable notices. Forms are blocked, and live search, CMS, WebGL and GSAP are not emulated. Screenshots in docs/screenshots are actual Chromium captures of this offline snapshot. Test at eight widths on 11 key routes and at two widths on other routes (202 total checks). Not an accessibility or performance certification.

## Remaining work
Install dependencies on an internet-enabled machine, review and commit lockfile, run npm ci, audit, lint, typecheck, test and build; then run production staging browser/3D/GSAP and API/CMS regression checks with isolated RK MongoDB. Verify authorized original photography, certificates and full product content; use genuine media where available. Fullscreen mobile navigation, advanced page transition choreography, additional realistic photographic imagery, horizontal scroll manufacturing and full visual regression on the live app remain incomplete. No award or production readiness claimed. Prior V10/V11 reports are historical; existing unresolved backend and release blockers remain.
