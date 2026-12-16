# Mobile visual regression

`npx tsc --noEmit` exited 0. `npm test` passed 299 tests, including the two new mobile checks and the existing header test.

After the edits, overflow was 0 at 390, 768, and 1440 for home, products, and contact. The 1440 homepage still shows the desktop hero. The quote button and desktop navigation were not removed.

Screenshots:

- Before: `docs/screenshots/mobile-transformation/before/`
- After: `docs/screenshots/mobile-transformation/after/mobile/`, `after/tablet/`, and `after/desktop/`

The dev hydration overlay can still appear. It is not a layout element.

Status: **PARTIAL**.
