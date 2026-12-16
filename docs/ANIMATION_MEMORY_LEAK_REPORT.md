# Animation and scene lifecycle

Status: PARTIAL

Repeated navigation stress, heap snapshots across routes, and a listener census were not run in this pass.

JavaScript heap from `performance.memory` during one pass of four routes, development server, headless Edge:

| Route | Before (bytes) | After (bytes) |
| --- | ---: | ---: |
| `/` | 67,069,418 | 99,732,010 |
| `/products` | 61,807,318 | 111,210,420 |
| `/contact-us` | 74,302,554 | 97,769,228 |
| `/about-us` | 84,683,011 | 107,304,638 |

The after homepage also created a canvas. Heap rose across the session. One increasing sample is not proof of a leak, and it is not proof of a clean lifecycle. GPU memory was not measured.

Existing disposal remains: hero geometries and materials dispose on unmount, the fluid still loses its context, and motion listeners are removed in the effect cleanup. Those paths were not newly tested for a climb over many navigations.
