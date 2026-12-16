# Core Web Vitals

Status: NOT IMPLEMENTED for laboratory Lighthouse and for field data.

Targets from the brief, not results: LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms, mobile Lighthouse performance 90+, desktop 95+, accessibility, best practices, and SEO 95+.

## What exists

Development Paint Timing only, headless Edge, localhost `next dev`:

| Route | First contentful paint |
| --- | ---: |
| `/` before | 252 ms |
| `/products` before | 420 ms |
| `/contact-us` before | 108 ms |
| `/about-us` before | 132 ms |

Largest Contentful Paint was not in the paint entries. CLS, INP, and TBT were not measured. Lighthouse was not run. No CrUX or other field dataset was read. These FCP figures are not production Core Web Vitals.
