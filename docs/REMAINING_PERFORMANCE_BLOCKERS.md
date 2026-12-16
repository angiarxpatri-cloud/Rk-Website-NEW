# Remaining blockers

- BLOCKED: production `next build` and production bundle sizes. The development server is using `.next`.
- NOT IMPLEMENTED: Lighthouse, LCP, CLS, INP, TBT, and field Core Web Vitals.
- NOT IMPLEMENTED: frame-time capture and a runtime quality governor. 60 FPS is not claimed.
- NOT IMPLEMENTED: repeated-navigation memory stress. One heap sample rose and is inconclusive.
- NOT IMPLEMENTED: GPU memory. The browser did not expose it.
- NOT IMPLEMENTED: MongoDB `explain` and API timing. No production database was used.
- NOT IMPLEMENTED: `content-visibility` on scroll-animated sections, because it would fight ScrollTrigger measurement.
- NOT IMPLEMENTED: `next/font` and AVIF derivatives.
- BLOCKED: Firefox, WebKit, and physical devices.
- Windows Server, IIS, and Cloudflare settings were not changed.

The original corporate video, published content, authentication, and indexing policy were left as they were.
