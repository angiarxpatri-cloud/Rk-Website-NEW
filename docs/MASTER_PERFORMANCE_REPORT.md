# Master performance report

Date: 2026-12-16.

## Lighthouse

Tool: Lighthouse via `npx lighthouse`, system Google Chrome at `C:\Program Files\Google\Chrome\Application\chrome.exe`, headless, form factor mobile.

URL: `http://127.0.0.1:3010/` (local production server, not a public host).

| Category | Score | Target |
| --- | --- | --- |
| Performance | 80 | 90 |
| Accessibility | 96 | 95 |
| Best Practices | 100 | 95 |
| SEO | 58 | 95 |

Lab metrics reported by that run:

| Metric | Value |
| --- | --- |
| First Contentful Paint | 1.1 s |
| Largest Contentful Paint | 3.1 s |
| Total Blocking Time | 550 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 2.7 s |
| Time to Interactive | 4.1 s |

Audits under 0.9 in that run included: LCP, TBT, max potential FID, main-thread work 2.9 s, unused CSS about 28 KiB, unused JavaScript about 21 KiB, color contrast on `.story-tag` and `.scientific-help`, a film-poster button whose accessible name does not match its visible text, missing meta description, and `is-crawlable` failed because the page is blocked from indexing.

## Why SEO is 58

`SEO_INDEXING` is false. The production response sends `X-Robots-Tag: noindex, nofollow`. `robots.txt` is `User-Agent: *` / `Disallow: /`. `/sitemap.xml` is an empty urlset. The project’s deployment tests reject enabling indexing outside an explicit production HTTPS launch. Indexing was not turned on. The score is the measured result of that configuration, plus the missing meta description Lighthouse reported for this homepage response.

## INP

Two gallery filter clicks were performed after a `PerformanceObserver` for `event` entries. `performance.getEntriesByType('event')` stayed empty. No INP number is reported.

Status: BLOCKED for INP.

## Bundle

Production build route sizes (Next.js output):

- `/` first load about 128 kB, route 7.64 kB
- `/[...slug]` first load about 140 kB, route 13.3 kB
- shared first load about 103 kB

No dependency was removed in this pass.

## Targets

Accessibility and Best Practices met the stated mobile targets on this one homepage run. Performance and SEO did not.

Status: FAILED against the full target set. The scores above are the actual lab measurement.

## Second measurement, 2026-12-16

After the film-button name fix and the globe help contrast fix, a new mobile Lighthouse run of the rebuilt production server scored Performance 92, Accessibility 100, Best Practices 100, and SEO 58. LCP was 2.8 s, CLS 0, and total blocking time 210 ms. An intermediate experiment that deferred GSAP and Lenis raised total blocking time to 4,240 ms and was reverted before this measurement. SEO remains 58 because indexing is off. The meta description is present in the server HTML from the earlier curl; Lighthouse still scores that audit 0. INP was not measured.
