# Animation verification

Status: **FIXED AND VERIFIED** for the hydration conflict and the missing-target warnings. Broader timeline frame-recording remains **PARTIAL**.

- Before: homepage hydration failed on `.facility-kicker` because GSAP styled it during page hydration. Inner pages warned that `.intro-copy`, `.portfolio-panels`, and `.home-service-ledger` were missing.
- After: `/`, `/gallery`, `/blog`, and `/our-locations` logged no hydration error and no “GSAP target” warning. The homepage kicker had a GSAP record 1.5 seconds after load, and `data-page-ready` was set.
- ScrollTrigger is still unpinned. One Lenis owner remains. `immediateRender: false` is still set on the entrance tweens.
- Reduced-motion behavior was not re-recorded as a new frame sequence in this pass.
