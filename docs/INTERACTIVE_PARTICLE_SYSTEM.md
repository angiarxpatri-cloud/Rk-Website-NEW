# Interactive particle system

Date: 2026-12-16.

## Previous status

The hero inset drew up to 36 static points with `pointsMaterial`. They did not respond to the pointer.

## Actual implementation

The points now use the particle shaders in `components/motion/HeroFieldScene.tsx`.

- A seeded `aSeed` attribute drives a small vertical drift. Positions are not chosen with `Math.random`.
- The vertex shader moves each point toward the pointer and falls off with distance.
- High tier draws 42 points. The simplified scene draws 16.
- Points are inside the existing hero canvas. A second full-screen particle canvas was not added, so it cannot sit on top of the film or the headline.

## Placement

Homepage hero inset only.

## Browser evidence

`docs/evidence/effects-pass/effects.json`

- Moving the pointer from the left of the canvas to the right changed `data-pointer-x` from −0.907 to 0.907.
- Consecutive frames differed while the study was playing.
- Shader program count was 6, which includes the point program.

## Desktop

Active while the study is playing and the canvas is on screen. Pause still stops the frameloop.

## Mobile

The hero canvas is not mounted below 1180 px. No particle canvas is created. Tier at 390 px was `light`.

## Fallback

Reduced motion and blocked WebGL leave the SVG mark. There is no particle loop in those states.

## Performance

42 points and one shader plane share the hero context. The 1 second frame count on this Edge session was 61 while that context was visible.

## Remaining

Particles do not cover the page. They only exist inside the inset, so they cannot be dragged across the headline.

## Status

IMPLEMENTED AND VERIFIED.
