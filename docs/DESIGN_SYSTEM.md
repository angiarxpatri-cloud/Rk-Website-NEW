# Design foundation — Module 01

Implementation: authoritative `.rk-public` declaration at the start of `app/(public)/brand.css`. Public scope isolates it from the existing admin CSS. Legacy variables `--navy` and `--blue` alias forest/green so older layouts remain usable; legacy page-specific CSS overrides retained intentionally to avoid regressions before later module redesigns. Consolidated repeated motion tokens into the public root. This is a staged foundation, not a complete CSS rewrite.

- Typography: installed-system fallback stack `Inter, Segoe UI, Arial, sans-serif`; Georgia/Times serif editorial emphasis. No font file or external font service added; Inter only if installed. Font choice deliberately avoids external requests and unverified font redistribution. Body 1–1.125rem via clamp, section 2–4.5rem, label .75rem, weights 400/600/700, body leading 1.72. Existing hero and page headings keep their individual responsive art direction. Use line wrapping and `text-wrap:balance` in the new heading primitive.
- Spacing: .5rem, 1rem, 1.5rem, fluid 2–4rem, sections 3.5–7.5rem; container max 1430px, fluid 20–50px base gutter. Existing mobile overrides keep intentional 14–20px in compact areas.
- Surfaces: 4px control radius for foundation CTAs, 44px minimum touch target, visible offset focus, clear focus on dark film hero. Images: 16:10 editorial and 16:9 film recommended, actual aspect ratios respected where existing components have specific compositions. No universal forced cards.
- `EditorialHeading.tsx` is a reusable H2 + eyebrow + optional description/CTA composition, adopted in the actual homepage scientific campaign. Keep existing EditorialImage/SourceImage/VisualZoom, native dialogs, form controls, error/loading states, CorporateFilm, FacilityHero, Header and SceneFrame. Do not create duplicate components just to rename them.
- Responsive targets: 320–430 phones, 768–1024 tablets, 1051+ desktop pointer-specific effects, 1440+ wide, 2560+ large. This module browser-tested 390 and 1440 on 11 routes. Expand the matrix in later modules.
- Contrast: primary foreground/background and body pairings tested numerically in report. Full WCAG compliance is not established. Reduced-motion rules keep content visible, and native scroll remains on small devices.

Future module rule: use tokens and meaningful semantic elements, add design exceptions only where required; refactor legacy overrides incrementally after live regression evidence.

## Module 18 responsive extension
See `RESPONSIVE_DESIGN_SYSTEM.md` for the mobile text-first hero, tablet layout, safe area and admin control strategy. No new imagery. Module 17 was unavailable.
