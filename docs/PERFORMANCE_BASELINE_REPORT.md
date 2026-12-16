# Performance baseline

Status: PARTIAL

## What was measured

Headless Microsoft Edge, viewport 1440×900, against `next dev` at `http://127.0.0.1:3040`. Resource Timing after `domcontentloaded` plus 1.2 seconds. Saved in `docs/evidence/performance/before/dev-sample.json`. Screenshot: `docs/screenshots/performance/before/home.png`.

This is a development server. It is not a production build and not Lighthouse.

| Route | TTFB | DOMContentLoaded | Load | FCP | Scripts | Script transfer | CSS transfer | Image transfer | Video requests | Canvases | JS heap |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 104 ms | 173 ms | 410 ms | 252 ms | 9 | 3,045,999 | 223,871 | 38,932 | 0 | 0 | 67,069,418 |
| `/products` | 92 ms | 131 ms | 393 ms | 420 ms | 8 | 2,815,591 | 79,969 | 0 | 0 | 0 | 61,807,318 |
| `/contact-us` | 61 ms | 95 ms | 315 ms | 108 ms | 8 | 2,815,591 | 79,969 | 11,854 | 0 | 0 | 74,302,554 |
| `/about-us` | 79 ms | 116 ms | 333 ms | 132 ms | 8 | 2,815,591 | 79,969 | 0 | 0 | 0 | 84,683,011 |

FCP is `first-contentful-paint` from the Paint Timing API. Largest Contentful Paint, Cumulative Layout Shift, Interaction to Next Paint, and Total Blocking Time were not recorded. No long-task observer was attached. No frame-time trace was captured. `performance.memory` is a Chromium-only heap figure, not GPU memory.

## Not measured

Production `next build` was not run. The development server is using `.next`, and a build in the same directory would collide with it. Lighthouse was not run. Firefox and WebKit are not installed. No physical device was used. MongoDB query time was not sampled. No field Core Web Vitals exist for this session.
