# Final regression test report

Date: 2026-12-16. Server: `http://127.0.0.1:3010` after `npm run build`.

## Commands

| Check | Result |
| --- | --- |
| `npm test` | 291 passed, 0 failed, about 688 ms. Run after the film-button and motion edits, and the motion file was then restored to the passing checkpoint version |
| `npm run build` | Exit 0. TypeScript check passed. ESLint reported warnings and no errors |
| Public crawl | 79 same-origin HTML paths from `/`. No HTTP error |
| Mobile Lighthouse, final | Performance 92, Accessibility 100, Best Practices 100, SEO 58 |
| LCP / CLS / TBT | 2.8 s / 0 / 210 ms |
| Intermediate Lighthouse | Performance 61 and TBT 4,240 ms while GSAP and Lenis were deferred. Reverted. Not the accepted result |
| Firefox | Not installed |
| WebKit | Not available |
| INP | Not measured |
| MongoDB, SMTP, WhatsApp | Not connected. No delivery |

## Browser note

The crawl and Lighthouse used Chromium. Width checks from the previous pass (320 through 2560, plus one landscape size) were emulation on the pages named in `MASTER_RESPONSIVE_TEST_REPORT.md`. This pass did not repeat that matrix and did not use a physical device.

## Assertions

No test expectation was weakened. The motion experiment was removed because the measurement got worse, not because a test failed. The suite was already green before the revert.
