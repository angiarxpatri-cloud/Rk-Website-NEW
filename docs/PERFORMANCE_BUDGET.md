# Performance budget

Status: PARTIAL

Budgets below are limits for future production checks. They are not measurements of a production build.

| Route class | Budget |
| --- | --- |
| Public pages that do not render a 3D scene | Do not download Three.js, Fiber, or Drei in the initial graph |
| Every public route, first view | Do not request an `.mp4` until the visitor plays it |
| Header search | Do not mount the search module until the search control is used |
| Viewports under 1050px | No header `backdrop-filter` |
| Custom cursor | `will-change` only while the cue is visible |
| Motion | One Lenis instance, no pinned ScrollTrigger, no global `will-change` |

`tests/performance-pass.test.mjs` locks the search split, the blur rule, the hero dynamic import, and `preload="none"` on the facility film. It does not replace a production bundle-size or Lighthouse gate. Those gates are not wired because no production build was produced in this session.
