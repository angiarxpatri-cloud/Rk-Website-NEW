# Mobile UI and UX transformation

Date: 2026-12-16. Browser: headless Microsoft Edge. Dev server: `http://127.0.0.1:3040`. This is emulation, not a physical phone. Checkpoint before these edits: `1fac843`.

The public site already stacked heroes, locked the mobile menu, used native scroll below 1051px, and kept live WebGL off small screens. This pass fixed the keyboard gap that measurement found and stopped short landscape screens from forcing a full-height film.

| Change | Evidence |
| --- | --- |
| Opening the menu moves focus to Close menu | After the click, `document.activeElement` was the Close menu button |
| Escape closes the menu and returns focus to Open menu | Dialog `open` was false. Focus label was `Open menu` |
| Landscape hero | At 844×390, `.facility-hero` computed `min-height` was `0px` |
| Form text | Fields use 16px at every width, including viewports wider than 1050px |

Overflow stayed 0 at 390, 768, and 1440 on `/`, `/products`, and `/contact-us` after the change. Before the change, overflow was also 0 at 320, 390, 768, 1024, and 1440 on nine public routes.

Status: **PARTIAL**. The menu bug is fixed. The pages were not rebuilt as a new mobile design.
