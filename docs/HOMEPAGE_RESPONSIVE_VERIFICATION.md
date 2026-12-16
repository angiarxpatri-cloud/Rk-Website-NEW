# Homepage responsive verification

Date: 2026-12-16. Edge headless. Not a physical device.

| Width | Overflow | What was saved | Status |
| --- | --- | --- | --- |
| 320 | 0 | `after/widths/hero-320.png` | IMPLEMENTED AND VERIFIED |
| 375 | 0 | `after/widths/hero-375.png` | IMPLEMENTED AND VERIFIED |
| 390 | 0 | `after/mobile/hero.png`, `view-capabilities.png`, `published-record.png`, `home-full.png` | IMPLEMENTED AND VERIFIED |
| 430 | 0 | `after/widths/hero-430.png` | IMPLEMENTED AND VERIFIED |
| 768 | 0 | `after/tablet/home-full.png` and the tablet section files | IMPLEMENTED AND VERIFIED |
| 1024 | 0 | `after/widths/hero-1024.png` | IMPLEMENTED AND VERIFIED |
| 1366 | 0 | `after/widths/hero-1366.png` | IMPLEMENTED AND VERIFIED |
| 1440 | 0 | Desktop after frames | IMPLEMENTED AND VERIFIED |
| 1920 | 0 | `after/widths/hero-1920.png` | IMPLEMENTED AND VERIFIED |
| 2560 | Not measured | — | NOT IMPLEMENTED |

At 390 px the hero keeps the headline and both actions above the film. The WebGL study is not mounted. Manufacturing chapters stack. The four capability names wrap instead of relying on a single clipped row. The published counts use two columns.

The hero copy remains first in the accessibility order. The existing brand rule `flagship-hero .facility-copy{order:1;}` was not removed.

Firefox, WebKit, and a physical phone were not available. Status for those: BLOCKED.
