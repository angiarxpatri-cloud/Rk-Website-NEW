# Animation and 3D verification

Date: 2026-12-16. Status: **VERIFIED** for the two scenes exercised below. Status for other scenes and for physical devices: **PARTIAL**.

## Motion system

`components/Motion.tsx` still statically imports GSAP, ScrollTrigger, and Lenis. The earlier dynamic-import experiment was already reverted because it increased main-thread time. This pass did not change that file. Reduced-motion CSS in `cinematic.css` disables the new hover transitions. Existing brand rules still cancel button transforms under reduced motion.

A GSAP timeline was not traced frame by frame. Evidence that motion did not break layout is the Lighthouse CLS score of 0 on the post-fix mobile run, and overflow of 0 on the routes listed in `docs/VISUAL_REGRESSION_REPORT.md`.

## Homepage vial

Headless Chrome, system executable, Playwright, viewport 1440×900, `http://127.0.0.1:3010/`.

- Button text before click: `Explore 3D ↗`. The control was enabled.
- After click: status `Interactive visualization`, button `Close 3D`.
- Canvas: drawing buffer 783×630, client width 627.
- Screenshot: `docs/screenshots/visual-transformation/after/desktop/webgl.png`.
- The frame shows three unbranded conceptual vials (two clear, one amber) on a gray plane, with rotate, zoom, resume, reset, and scroll-story controls. On-screen copy says the view is conceptual artwork, not product photography.

## Globe

Same browser, `http://127.0.0.1:3010/global-presence`, control `[data-science-kind="globe"]`.

- Button before click: `Explore 3D ↗`, enabled.
- After click: status `Interactive visualization`, button `Close 3D`.
- Canvas: drawing buffer 980×735, client width 785.
- Screenshot: `docs/screenshots/visual-transformation/after/desktop/globe.png`.
- The frame shows a green land-and-ocean sphere centered near South Asia, with one visible marker. The directory lists New Delhi (corporate office) and Jhajjar (manufacturing facility). Copy states that country-level export markets are not published and that the pins are approximate city references.

## Not exercised

- Molecule scene activation.
- Drag, zoom, and scroll-story after the canvas appeared. The controls were present. Their numeric camera changes were not measured.
- A phone GPU, Firefox, and WebKit. Headless Chrome created both canvases. That is not a physical-device result.
- Continuous rotation was left on the existing demand renderer. This pass did not add a new animation loop.
