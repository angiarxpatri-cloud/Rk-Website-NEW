# Final visual perfection

Overall status: **PARTIAL**

Checkpoint before this pass: `fa8a4e1`. The site was opened in headless Edge against `next dev` at `http://127.0.0.1:3040`. This is not a production server.

## What was wrong in the running site

- GSAP wrote inline styles on the homepage kicker, the manufacturing rail, and inner-page headings before those nodes finished hydrating. Next.js showed a red “1 Issue” badge. Evidence: `docs/screenshots/final/before/desktop/home.png` and the console dump.
- Homepage-only tweens for `.intro-copy h2`, `.portfolio-panel`, and `.home-service-row` ran on routes that do not have those elements. GSAP logged missing-target warnings on `/gallery`, `/blog`, and `/our-locations`.
- The “01 / Our story” seal sat on the introduction caption.

## What changed

- `components/PageReady.tsx` is rendered by the homepage, the public catch-all, and the not-found screen. Motion and the cinematic shell wait for `data-page-ready` before creating tweens.
- Those three homepage tweens are created only when their targets exist.
- The introduction seal sits above the caption, with extra caption padding. A geometry check reported no overlap.

## Re-check

After the change, the same Edge session recorded zero console errors on 20 routes. The homepage kicker still received a GSAP animation (`_gsap` present) after the page marked itself ready. The “1 Issue” badge is not in `docs/screenshots/final/after/desktop/home.png`. Overflow stayed 0 at 1440, 768, and 390 on the sampled routes.

`npx tsc --noEmit` exited 0. `npm test` finished with 303 passed, 0 failed.

## Not treated as finished

The development Next badge can still sit over the lower-left film link. That control is part of `next dev`, not the production page. Production build, Lighthouse, Firefox, WebKit, and physical devices were not run.
