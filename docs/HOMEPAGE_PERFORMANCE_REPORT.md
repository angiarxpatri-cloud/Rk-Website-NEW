# Homepage performance

Date: 2026-12-16. Dev server. Not a production build and not a Lighthouse run.

| Check | Result | Status |
| --- | --- | --- |
| New WebGL contexts | None. The hero shader and the manufacturing ripple are the ones already measured. | IMPLEMENTED AND VERIFIED |
| Scroll pinning | Not added. | IMPLEMENTED AND VERIFIED |
| Horizontal overflow at the widths in the responsive report | 0 px | IMPLEMENTED AND VERIFIED |
| Frame rate this pass | Not measured again. The previous Edge session recorded 61 animation callbacks in one second while the hero shader was visible. | PARTIAL |
| JS heap | Not measured again. The previous four-route sample rose from about 117 MB to about 155 MB in `next dev`. | PARTIAL |
| Image generation | No new masters. Existing responsive WebP derivatives stay in place. | IMPLEMENTED AND VERIFIED |
| Artificial delay | None added. | IMPLEMENTED AND VERIFIED |

The sticky manufacturing visual is CSS only and is disabled under 1051 px and when reduced motion is requested. The new GSAP tweens are `once: true`.
