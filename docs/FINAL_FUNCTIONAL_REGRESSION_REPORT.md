# Functional regression

Status: **PARTIAL**

`npx tsc --noEmit` exited 0. `npm test` finished with 303 passed and 0 failed, including the hydration guard in `tests/performance-pass.test.mjs`.

Runtime, headless Edge, development server:

| Check | Result |
| --- | --- |
| 20 representative routes, including one product, one article, search, gallery, locations, exports, the unknown URL, and admin login | HTTP 200, main content present, no broken image, no console error after the fix |
| Unknown URL UI | The not-found screen renders. The HTTP status on `next dev` is still 200. |
| Search dialog | Deferred until opened, from the previous pass. Not re-clicked in this pass. |
| Homepage motion | `data-page-ready` true and the kicker animated, with no console error. |
| Signed-in admin, MongoDB writes, SMTP, WhatsApp | **BLOCKED**. Not exercised. No production record was changed. |
| Corporate video playback | **NOT IMPLEMENTED** this pass. Files were not modified. First views did not log a media error. |

ESLint was not run to a clean report in this pass.
