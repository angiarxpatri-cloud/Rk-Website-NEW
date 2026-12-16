# Image visual acceptance report

Browser: headless Microsoft Edge at `http://127.0.0.1:3040`. `npx tsc --noEmit` exited 0. `npm test` passed 297 tests.

| Placement | What loaded | Caption | Status |
| --- | --- | --- | --- |
| `/` `#quality` | `quality-analytical-precision-960.webp`, sharp size 960×540 | “AI-generated concept · not company photography” | IMPLEMENTED AND VERIFIED |
| `/quality-assurance` | `quality-assurance-field-960.webp`, one `.quality-concept` image | Same caption pattern | IMPLEMENTED AND VERIFIED |
| `/quality-control` | `quality-control-bench-960.webp`, one `.quality-concept` image | Same caption pattern | IMPLEMENTED AND VERIFIED |
| `/contact-us` | `contact-scientific-field-960.webp` below the hero | Same caption pattern | IMPLEMENTED AND VERIFIED |
| `/certificate` | No `.quality-concept` image | Document register unchanged | IMPLEMENTED AND VERIFIED |

At 390px the three quality and contact images resolved to their 480 variants.

Screenshots: `docs/screenshots/image-transformation/after/desktop/` and `after/mobile/`. Before frames for the inner routes were copied from the earlier inner-page capture into `docs/screenshots/image-transformation/before/`.

The dev overlay still showed “1 Issue” on these pages. That hydration warning was already present.

The homepage quality still includes a blurred instrument in the background. The caption says it is not RK Life Care equipment. It is not presented as a machine inventory.
