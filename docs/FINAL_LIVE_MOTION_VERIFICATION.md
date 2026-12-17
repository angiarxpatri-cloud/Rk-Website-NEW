# Live motion verification

Date: 2026-12-16. Status: **PARTIAL** for GSAP timelines, **VERIFIED** for the three opt-in 3D viewers.

Server: `next start` at `http://127.0.0.1:3050`. Browser: headless Edge. Evidence: `docs/evidence/targeted-blocker-closure/production-scenes.json` and `docs/screenshots/targeted-blocker-closure/production/`.

## Page-ready guard

`PageReady` sets `data-page-ready` on `<html>` after hydration. On the production homepage and on `/our-locations`, `document.documentElement.hasAttribute('data-page-ready')` was true. The guard did not stop the 3D viewers from mounting after Explore 3D.

## Interactive 3D

The homepage renders three controls, all labeled Explore 3D, for kinds `vial`, `molecule`, and `globe`. Each was opened through that button.

| Scene | Canvas | Size | Status text |
| --- | --- | --- | --- |
| vial | yes | 702×560 | Interactive visualization |
| molecule | yes | 702×560 | Interactive visualization |
| globe | yes | 702×560 | Interactive visualization |

An earlier production check of the vial alone recorded 796×630 at a 1440-wide viewport. Screenshots: `production/vial-3d.png`, `production/molecule-3d.png`, `production/globe-3d.png`. The scenes stay closed until the button is used. First paint still has no canvas. That opt-in behavior was kept so the heavy viewers are not started automatically.

WebGL-disabled, reduced-motion, touch, and close-and-cleanup were not repeated as separate browser passes in this production run. Source tests still cover context-loss fallback, reduced-motion safeguards, and buffer release.

## GSAP

Homepage entrance, scroll timelines, menu transitions, gallery transitions, Lenis, back/forward, and rapid navigation were not recorded as a performance trace. Static screenshots are not treated as proof of those timelines. The earlier hydration mismatch and missing-target warnings stay fixed: the production homepage console error list in `production-smoke.json` is empty, and the test suite that guards motion teardown passed (310 tests).

## Gallery motion

On `next dev`, the media dialog opened (`dialogOpen` 1) and closed with Escape (`dialogAfter` 0). That interaction was not repeated on the production server. The production gallery page itself returned 200 with the public label and overflow 0.
