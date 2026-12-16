# Responsive breakpoint audit

Measured with `scripts/mobile-audit.mjs` before the menu fix. Overflow is `scrollWidth - clientWidth`.

| Width | Routes | Overflow |
| --- | --- | --- |
| 320, 390, 768, 1024, 1440 | `/`, `/products`, `/about-us`, `/manufacturing`, `/contact-us`, `/search`, `/quality-assurance`, `/gallery`, one product listing | 0 on every pair |

Not measured in this pass: 360, 375, 412, 430, 480, 540, 820, 1280, 1366, 1920, 2560, and a second orientation for every page. Landscape was checked only for the homepage hero at 844×390.

At 390px the homepage shows the headline, two stacked actions, the film link, the 3D link, and the film poster in the first screen. At 768px the same hero is a two-column tablet layout: copy on the left, film on the right. The quote button stays in the header at 768px and the desktop links stay hidden until 1051px.

Search heading at 390px was 55px. Contact heading was 39px. Neither overflowed.

Status: **PARTIAL**.
