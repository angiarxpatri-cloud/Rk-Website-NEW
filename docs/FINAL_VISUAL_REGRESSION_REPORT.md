# Visual regression

Status: **PARTIAL**

`scripts/final-visual-audit.mjs` captures viewport screenshots and records status, overflow, broken images, canvas count, and console errors. Before and after sets:

- `docs/screenshots/final/before/`
- `docs/screenshots/final/after/desktop/`
- `docs/screenshots/final/after/tablet/`
- `docs/screenshots/final/after/mobile/`
- `docs/evidence/final-verification/before-routes.json`
- `docs/evidence/final-verification/after-routes.json`

Screenshots use `animations: 'disabled'` so they are comparable stills, not a recording of the entrance. There is no pixel-diff threshold in the test suite. A human compared the homepage hero and the introduction. The issue badge left the hero. The story seal no longer covers the caption.

Admin screens beyond `/admin/login` were not captured. No screen recording was saved.
