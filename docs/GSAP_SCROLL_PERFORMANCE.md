# GSAP, ScrollTrigger, and Lenis

Status: IMPLEMENTED AND VERIFIED for the existing single-owner setup. No new timeline was added in this pass.

`components/Motion.tsx` remains the only `new Lenis`. Lenis runs on desktop fine pointers when reduced motion is off and the motion tier is full. `autoRaf` stays false. One GSAP ticker drives Lenis. ScrollTrigger is not pinned. `will-change` was not applied globally.

`content-visibility` was not added to animated sections. ScrollTrigger measures document positions, and hiding those sections would desynchronize the timelines. That tradeoff is recorded instead of applied.

Route cleanup still uses GSAP context revert, ticker removal, Lenis off, and observer disconnect. Those paths were not loosened.
