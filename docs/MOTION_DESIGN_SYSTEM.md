# Precision in Motion — Module 12

Public motion is optional, finite, and non-blocking. Keep original brand assets, content, routes and business functionality. No generated asset was required to animate existing registered placements; no new media files or video stills were created. The original four generated families remain reserved. Prior unique-image debt is not resolved by this module.

## Architecture and timings
- `src/visualization/motion-tokens.mjs`: shared seconds/easing (control 260ms, dialog 340ms, headline 620ms); legacy presets retained for other components. `motion-plan.mjs`: allowlisted selectors and editorial presets, six animation modes, tier/visibility policies. No CMS selectors or executable values.
- `components/Motion.tsx`: scroll lifecycle independent from pathname, a single desktop Lenis instance with one ticker and native anchor behavior; initialization failure falls back to native scrolling. Route lifecycle owns GSAP contexts, finite entrances, scroll reveals, limited desktop parallax and visual counter updates. Resize/mutation work is coalesced to one pending frame; removed nodes and route effects are reverted, observers/ticker/listeners cleaned up. No global killAll, blanket clearProps or JavaScript pins.
- `brand.css`: finite route accent 420ms (260ms light/mobile), dialog 340ms (240ms light/mobile), catalog entry 240ms, detail fade 220ms, restrained arrow movement. The CSS-only menu is its sole entry-animation owner; no asynchronous duplicate GSAP menu tween. Button hit targets remain stable. Never animate a page-wide transform that creates an unwanted stacking context.
- Full editorial presets: words 620ms/45ms stagger (capped at 12 indices), mask 720ms, rule 560ms, index 450ms, precision 420ms, editorial 580ms. Light: 260–320ms, word stagger 18ms; masks simplify to opacity. Easing power2.out and power3.out; no bounce. Content is visible before initialization, with immediateRender:false for scoped reveal tweens. No long blocking intro or fake progress.
- `SceneMotion.tsx`: existing opt-in R3F scene owns object/camera transforms, scoped ScrollTrigger progress; cache pointer capability and remove its listener. No duplicate camera animation ownership. No new custom shader or post-processing. Live behavior unverified.

## Controls and accessibility
CMS Homepage `motionMode`: auto, light or off, default auto for older data. Validated by `heroIssue` through the existing sensitive CMS workflow; public layout passes sanitized value. Auto uses full tier only on eligible fine-pointer desktop, light otherwise. OS reduced motion always takes precedence. Off suppresses public editorial DOM motion, cursor and Lenis. The 3D viewer and film are separately visitor-controlled and retain their existing reduced-motion policy; CMS video mode is separate. Light suppresses decorative parallax and custom cursor. No arbitrary JavaScript, CSS, shader or selectors exposed.

No forced scrolling, no transition overlay blocking links, no scroll interception for hash/history. Keep focus/semantic HTML and independent accessible final counter text. User-initiated video playback controls remain native. Avoid translating interactive hit areas; only decorative arrow movement is permitted. No new admin cinematic animation; existing accessible admin interactions retained. No claim of full WCAG compliance.

## Verification
The static source snapshot adapter omits React effects, and its actual CSS transitions are verified separately. GSAP/Lenis/R3F, live history restoration, production performance, GPU/memory lifecycle and live CMS publication must be tested on a dependency-installed staging application. See Module 12 report, performance/accessibility reports, animation inventory and raw evidence. Do not mark VERIFIED until those gates pass.

## Module 18
Existing GSAP motion tiers retained; mobile video is explicit opt-in. Short landscape layout prevents sticky headers consuming viewport; native canvas scroll and pinch zoom remain available. Live animation measurements pending.
