# Module completion

Date: 2026-12-16. Project status: **PARTIAL**.

The historical log stays in `docs/MODULE_TRACKER.md`. A module is not marked fully verified when a launch dependency it owns is still open.

| Module | What is in the repository now | Status |
| --- | --- | --- |
| 01 Design foundation | Green brand tokens remain the source. The locations hero was removed from the light-field rule that had left light type on `#eef4ec`. | PARTIAL. The collision is fixed. Launch acceptance is not met. |
| 02 Unique images | Live homepage intro uses `precision-studio`. The vial poster uses `glass-detail`. `studio-glass` remains only on the unmounted `CinematicHero`, which the art test still requires. | PARTIAL. About, services, covers, packaging, certificates, and a manufacturing band were not generated. |
| 03 Header and navigation | Public header rendered on the production pages that were opened. | PARTIAL. Signed-in admin navigation was not opened. |
| 04 Cinematic hero | Homepage uses `FacilityHero` and the original film. Production pages have no development badge. | VERIFIED for the sampled production homepage. The unused `CinematicHero` still names `studio-glass`. |
| 05 Homepage | Sections render. `data-page-ready` is set after hydration. Three Explore 3D controls are present and opt-in. | PARTIAL. First paint still has no canvas, by design. |
| 06 About | `/about-us` renders. Story tests still forbid an editorial image. | PARTIAL. The authenticity restriction was kept. |
| 07 Product catalog | Cefazolin 500 mg shows the strength, a labeled conceptual mark, and the unavailable-photograph disclosure. | PARTIAL. No verified pack photograph. |
| 08 Manufacturing | Manufacturing stays a dark precision panel. Infrastructure is a light page with a dark Jhajjar panel. | PARTIAL. No facility photograph. |
| 09 Services | `/services` keeps its own hero. Tests still forbid a generated service image. | PARTIAL. |
| 10 Quality and certification | QA and QC use different labeled diagrams. The certificate route is still a register. | PARTIAL. Private files were not fetched from a database. |
| 11 Scientific 3D | Production homepage: vial, molecule, and globe canvases, each “Interactive visualization”. | VERIFIED for those three opt-in viewers. WebGL-disabled and reduced-motion live passes were not repeated in the browser. |
| 12 GSAP | Motion still waits for `data-page-ready`. That attribute was present on the production homepage and on locations. | PARTIAL. Timeline recording was not captured. |
| 13 Global presence | Exports and global presence use different heroes. Only Delhi and Jhajjar are named. | FIXED AND VERIFIED for the duplicate-hero defect. Export routes were not invented. |
| 14 Gallery and media | Public label `MEDIA CENTER`, count of published pieces, two-item grid, original film kept. | FIXED AND VERIFIED for the recorded gallery defects. |
| 15 Blog | Existing listings remain. No new covers. Live publish was not run. | PARTIAL. |
| 16 Contact | The page renders. `POST /api/enquiry` returns 503 while storage is off. | BLOCKED for a real submission. |
| 17 Design system | New surfaces use the existing green. No second palette. | PARTIAL. |
| 18 Responsive | Dev matrix at the requested widths. Gallery overflow at 320–430 was rechecked at 0 after the film-mark fix. | PARTIAL. Not a physical-device test, and not fully repeated on production. |
| 19–25 | No specification. | NOT STARTED |

Careers stays **NOT IMPLEMENTED**. The route is added only when `data.careers` has entries.

Admin CMS, MongoDB, SMTP, WhatsApp, and the newsletter secret stay **BLOCKED**.
