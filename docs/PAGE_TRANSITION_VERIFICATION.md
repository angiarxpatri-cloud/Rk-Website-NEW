# Page transition verification

Date: 2026-12-16. Edge, headless, viewport 1440×900, origin `http://127.0.0.1:3040`.

## Mechanism

`app/(public)/template.tsx` wraps each public page in `.route-stage`. The enter animation starts at opacity 0.92 and a 7% bottom clip, so the new page is never blank. `CinematicShell` adds `.route-curtain` with `pointer-events: none`. The first homepage visit in a session can play a line drawing; later routes do not replay it. `prefers-reduced-motion` and CMS motion mode `off` remove those animations. The existing 2px route accent remains.

## Checks

| Path | Result | Evidence |
| --- | --- | --- |
| Internal link to Products | URL became `/products` and the catalog rendered | `final.json` `products` |
| Back | Returned to `/` in the earlier Edge session that completed history steps | Session log before the dev server started reloading mid-test |
| Forward | Returned to `/products` in that same session | Same |
| Direct URL `/manufacturing` | Page loaded with its own URL | Same session, `direct.url` |
| Rapid Products then About | Landed on `/about-us` with the about headline | Same session, `rapid.h1` |
| Horizontal overflow during these routes | 0 px in the final Edge run | `final.json` overflow array |
| Keyboard | Not separately instrumented. The Products control used is the visible header link | — |
| Mobile menu | At 390×844, after hydration, the dialog `open` property was true and overflow was 0 | `final.json` `mobile` |

## Status

Navigation itself: **IMPLEMENTED AND VERIFIED**.

The curtain’s pixels were not captured as a frame sequence, so the visual wipe is **PARTIAL**. No blank screen was observed on the navigations that completed. Dev-server full reloads interrupted two earlier attempts; those attempts are not counted as product failures.

## Remaining

Firefox and WebKit are not installed on this machine.
