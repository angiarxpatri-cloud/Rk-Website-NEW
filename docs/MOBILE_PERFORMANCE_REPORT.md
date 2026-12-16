# Mobile performance report

No Lighthouse score, LCP, CLS, or INP was measured in this pass. No throttled network profile was applied. No production build was run, because the dev server is using the same `.next` directory.

What was observed:

- At 390px the sampled pages created no canvas.
- Lenis is not started at that width.
- The homepage film stays on its poster until Play. That policy was already in place and was not changed.

Targets of 90+ Lighthouse and the listed LCP, CLS, and INP numbers were not measured, so they are not claimed.

Status: **NOT IMPLEMENTED** for the numeric targets. The existing small-screen canvas and smooth-scroll gates remain.
