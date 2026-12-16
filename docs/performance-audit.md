# V7 performance comparison — source measurements and untested runtime metrics

Baseline: V6 archive; target: V7 working copy. No Next.js runtime or MongoDB driver installed; no browser performance measurements can be made. Source settings below are exact; derived theoretical changes are not measured latency, GPU throughput or real-user metrics.

| Metric | V6 | V7 | Evidence |
|---|---:|---:|---|
| Maximum canvas DPR (vial, globe) | 1.5 | 1.25 | Canvas props |
| Max theoretical render pixels at same CSS viewport | 2.25× CSS pixel count | 1.5625× | 30.6% lower pixel budget at maximum DPR; not measured GPU time |
| Vial lathe radial segments | 64 | 48 | 25% fewer radial subdivisions |
| Vial label/band radial segments | 64 | 48 | 25% fewer radial subdivisions |
| Globe main sphere segments | 48×32 | 40×28 | 27.1% fewer subdivision grid cells; actual triangle counts depend on geometry |
| Scene render condition | near viewport | in viewport AND tab visible | `SceneFrame.tsx`; browser not tested |
| Client provider extra static site JSON import | Present | Removed | source comparison; actual JS bundle delta unknown |
| Published content access | repeated function calls | React request-scoped memoization | `src/cms/public.ts`; no shared private cache; DB query 5 s maxTimeMS |
| Published asset files | unchanged | unchanged | exact byte totals in final report |

| Runtime measure | Before | After | Status |
|---|---|---|---|
| Initial page load | — | — | NOT TESTED |
| LCP | — | — | NOT TESTED; target ≤2.5 s |
| CLS | — | — | NOT TESTED; target ≤0.1 |
| INP | — | — | NOT TESTED; field target ≤200 ms |
| Total Blocking Time | — | — | NOT TESTED |
| JavaScript bundles | — | — | NOT TESTED |
| 3D asset GPU memory | — | — | NOT TESTED |
| API latency / DB explain | — | — | NOT TESTED |
| Node and MongoDB memory | — | — | NOT TESTED |
| Lighthouse performance/accessibility/SEO | — | — | NOT TESTED |

## Reproduce on isolated Windows staging
Install audited dependencies; use the same device, browser, network throttling, Node version, CMS seed and viewport for both V6 and V7. Run production builds on separate loopback ports; do not expose the vulnerable baseline publicly. In Chrome Lighthouse, audit home, products, one product, service, manufacturing, one blog, contact in mobile and desktop modes. Repeat 3 times; record median lab LCP/CLS/TBT and Lighthouse scores, actual response bytes and build output. Use DevTools Performance and GPU traces to check dropped frames, hidden tab behavior, context-loss fallback, and repeated route navigation. INP field data requires representative real interactions; do not substitute TBT or a lab score for field INP. Use Task Manager/Performance Monitor and read-only MongoDB explain on representative test data; verify current indexes before benchmark. Record all measurements and reject regressions before launch. Keep media and content identical between comparisons.

Actual local public asset size: 3,527 bytes in V6 and 3,527 bytes in V7; only locally packaged conceptual assets, not remote original photographs. No remote media compression was performed.
