# WebGL shader implementation

Date: 2026-12-16. Edge headless on this machine. Local only.

## Hero study

Previous status: real torus, sphere, and capsule geometry, with no custom GLSL.

Actual implementation: `components/motion/HeroFieldScene.tsx` adds three `ShaderMaterial`s.

- A full-frame plane runs a wave and a pointer ripple.
- Points use a vertex shader that pulls them toward the pointer and a fragment shader that draws soft discs.
- The capsule uses a fresnel shader. It does not use transmission, because there is no environment map.

The existing lights, rings, bonds, and helix spheres remain. The scene is still labelled as a conceptual orbital study.

Modified files: `components/motion/HeroFieldScene.tsx`.

Placement: the existing inset on the homepage film.

Browser evidence, `docs/evidence/effects-pass/effects.json`:

- `data-hero-field` was `live`.
- `data-shader-programs` was `6`.
- Two canvas screenshots 500 ms apart differed.
- Pointer X changed from −0.907 to 0.907.
- Screenshot: `effects-hero.png`. The headline stays readable. The company film stays in the frame.

Desktop: tier `high`, device pixel ratio cap still 1.35.

Mobile at 390 px: the field is not mounted. Tier was `light`.

Fallback: with `getContext` forced to refuse WebGL, the field was `svg`, the canvas count was 0, and the mark was present.

Performance: 61 animation frames were scheduled in 1000 ms while the hero was on screen. That is a main-thread count in headless Edge, not a guarantee for other devices.

Remaining: no bloom pass and no shadow map. The ripple is subtle on purpose.

Status: IMPLEMENTED AND VERIFIED.

## Manufacturing still

Previous status: a static concept illustration.

Actual implementation: `components/motion/FluidStill.tsx` compiles a vertex and fragment shader, samples the same illustration, and displaces the sample near the pointer. The canvas is removed, and the context is lost, when the block leaves the screen or the tab is hidden. It refuses to start while `[data-hero-field="live"] canvas` exists, so the page keeps one active WebGL context.

Placement: the manufacturing story image only. Certificate and quality pages do not use it. The figcaption still says “Concept visualization · not company photography”.

Browser evidence, `docs/evidence/effects-pass/fluid.json`:

- `data-fluid` was `live`.
- Canvas count on the page was 1.
- The hero field had dropped to `svg`.
- Two canvas screenshots differed.
- Still: `effects-fluid-canvas.png`.

Desktop: runs in `high` and `balanced`.

Mobile and reduced motion: the component stays on the original image. Reduced-motion measurement reported `fluid: static`.

Fallback: a compile or texture failure sets `data-fluid="fallback"` and removes the canvas. That failure path was not hit in this run.

Status: IMPLEMENTED AND VERIFIED.
