# WebGL shaders

Status: PARTIAL

Custom shaders in the hero field and the fluid still were inspected in earlier modules and left in place. This pass did not rewrite GLSL.

- The hero fragment shader still drives the field, the point seeds, and the glass fresnel. It is not mounted on routes that do not render `HeroField`.
- The fluid still still uses one context and starts only when the hero canvas is gone, the section is in view, the effects tier is high or balanced, and the pointer is fine.
- Shader compile time was not measured. Context-loss handling remains the existing `webglcontextlost` path and `WEBGL_lose_context` cleanup on the fluid still.
- No second full-screen particle canvas was added.
