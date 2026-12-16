# Before and after

Status: PARTIAL

Same conditions for both files: headless Edge, 1440×900, `next dev` on port 3040, 1.2 seconds after DOMContentLoaded. Evidence: `docs/evidence/performance/before/dev-sample.json` and `docs/evidence/performance/after/dev-sample.json`. Screenshots: `docs/screenshots/performance/before/home.png` and `docs/screenshots/performance/after/home.png`.

| Route | Script bytes before | Script bytes after | Image bytes | Video requests | Notes |
| --- | ---: | ---: | ---: | ---: | --- |
| `/` | 3,045,999 | 5,162,709 | 38,932 both | 0 both | After run created 1 canvas. Not the same workload. |
| `/products` | 2,815,591 | 2,816,618 | 0 both | 0 both | +1,027 bytes. No meaningful change. |
| `/contact-us` | 2,815,591 | 2,816,618 | 11,854 both | 0 both | +1,027 bytes. CSS +46 bytes. |
| `/about-us` | 2,815,591 | 2,816,618 | 0 both | 0 both | TTFB 79 ms to 57 ms. Development noise. |

No improvement percentage is claimed. Development script transfer did not shrink. The code change defers the search module until the dialog is opened; that behavior was checked separately and is not visible as a byte drop in these four rows.

Heap rose in the after pass. That sample is recorded in `ANIMATION_MEMORY_LEAK_REPORT.md` and is not treated as a leak verdict.
