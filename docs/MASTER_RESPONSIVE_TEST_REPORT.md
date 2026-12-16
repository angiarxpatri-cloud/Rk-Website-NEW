# Master responsive test report

Date: 2026-12-16.

Method: Chromium device-metrics emulation in the Cursor browser against `http://127.0.0.1:3010`. Overflow means `documentElement.scrollWidth > clientWidth + 1`. This is emulation. It is not a physical handset, tablet, or external monitor. Firefox, WebKit, and Safari were not installed for this run (`where chrome` did not find a PATH entry; Google Chrome exists under Program Files and was used for Lighthouse, not for this matrix).

## Width results

| Width | Height | Page | Horizontal overflow |
| --- | --- | --- | --- |
| 320 | 700 | `/` | no |
| 320 | 700 | `/gallery` | no. Media search input width 181px |
| 320 | 700 | `/contact-us` | no. 49 controls, none wider than the viewport |
| 375 | 812 | `/contact-us` | no |
| 390 | 844 | `/` | no. Canvas count 0 |
| 390 | 844 | `/blog` with the mobile menu open | no |
| 430 | 932 | `/contact-us` | no |
| 768 | 1024 | `/gallery` | no |
| 844 | 390 landscape | `/blog` | no |
| 1024 | 768 | `/contact-us` | no |
| 1366 | 768 | `/contact-us` | no |
| 1366 | — | `/blog` | Desktop nav and About submenu opened |
| 1440 | 900 | `/gallery` then metrics applied; client width 1425 with scrollbar | no |
| 1920 | 1080 | `/contact-us` | no. Client width 1905 with scrollbar |
| 2560 | 1440 | `/blog` | no |

At 320 and 390 the header showed “Open menu” rather than the desktop link row. At 1366 the desktop About, Manufacturing, Products, Services, Quality, Blog, and Contact links were present.

## Interactions

- Mobile menu at 390 expanded and exposed Close menu, Search the website, and per-section mobile submenu buttons.
- Contact form controls fit the 320px width.
- Gallery filters remained buttons with `aria-pressed`.
- Homepage product links and chapter navigation were in the accessibility tree at 390.

## Not verified

- A physical iPhone, Android phone, or iPad
- Safari or Firefox
- Pinch zoom on a touch screen
- Mobile video fullscreen
- Admin tables on a phone, beyond the existing source tests for scrollable regions
- Every public route at every width. The matrix covers the homepage, gallery, contact, and blog

Status: PARTIAL.
