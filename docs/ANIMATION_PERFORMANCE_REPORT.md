# Module 12 animation performance — measured scope

Headless Chromium 144 (Linux x86_64), offline source JSX fixture. 64 viewport/route checks (eight routes × eight widths). Actual CSS checks: 17/17; no fixture JavaScript errors. One initial failure: CMS off specificity did not override mega menu entry. Corrected and verified in second pass.

One idle requestAnimationFrame sample over approximately one second on the final homepage fixture: 61 intervals, median 16.7ms, p95 16.7ms, max 16.8ms. This is **not** a measurement of live GSAP, Lenis, R3F, GPU performance, animated interaction FPS, or a before/after performance gain. Browser emulation is not physical mobile hardware.

Source changes: one persistent desktop scroll loop, coalesced refresh, no JS pins, no blanket tween killing, pointer capability cached outside R3F render loop, finite transitions and non-moving button hit targets. These are architectural improvements, not measured runtime memory improvements. No new runtime libraries, assets, textures or video derivatives. Live heap, long tasks, GPU, hydration, LCP, INP, CLS, Lighthouse, before/after runtime tracing and route-leak measurement are unavailable; npm registry DNS EAI_AGAIN prevents installing missing dependencies. No lockfile. Runtime targets remain unverified.

Evidence: `docs/evidence/module12/browser-results.json`, `browser.txt`, `network.txt`, command exit logs. Staging next steps: install reviewed lockfile/dependencies, run build and isolated backend integration, use Chrome Performance/Memory and real mobile devices, repeat navigation and compare ScrollTrigger instance counts and heap snapshots, measure CWV on actual served routes.
