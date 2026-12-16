# Final bug-fix tracker

Date: 2026-12-16.

| ID | Module | Severity | Requirement | Problem | Root cause | Files | Fix | Verification | Evidence | Status | Remaining |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FDA-001 | 04 | Medium | Accessible film control | Lighthouse label/name mismatch | Button `aria-label` omitted the visible “INSIDE RK LIFE CARE ORIGINAL FILM / 00:28” text, and the image alt added more text | `components/CorporateFilm.tsx` | Accessible name includes the visible text. Image alt is empty. The AI-cover disclosure remains in the film footer | Lighthouse accessibility audit | `label-content-name-mismatch` score 1 | FIXED AND VERIFIED | None |
| FDA-002 | 13 | Medium | Readable globe note | Contrast 1.06 | `.global-earth .scientific-help` used `color:inherit`, so `#18382a` sat on `#173d2b` | `app/(public)/brand.css` | Help text on the globe is `#f4faf2`. Story tag text is `#143326` on `#f4faf2` | Lighthouse color-contrast | Score 1. Accessibility category 100 | FIXED AND VERIFIED | None |
| FDA-003 | 12 | High | Do not regress scrolling performance | Deferred GSAP/Lenis load | The deferred chunks executed inside the Lighthouse blocking window | `components/Motion.tsx` | Restored the static imports from `fe6dcf6` | Lighthouse before and after | TBT 4,240 ms with the deferral; 210 ms after revert | FIXED AND VERIFIED | None |
| FDA-004 | 16 | Medium | Performance 90 | First lab score was 80 | Main-thread work and LCP | No bundle deletion after the revert | Final mobile run | Performance 92, TBT 210 ms, CLS 0 | VERIFIED | LCP is still 2.8 s |
| FDA-005 | 16 | Medium | LCP at or under 2.5 s | 2.8 s on the final run | Hero poster and main-thread work on a throttled mobile lab | Not further changed | Lighthouse | `largest-contentful-paint` 2.8 s | FAILED | A faster hero without removing the film poster |
| FDA-006 | 16 | High | SEO 95 | Score 58 | `SEO_INDEXING` is false. robots disallow `/`. Sitemap is empty. Lighthouse also scores meta description 0 even though the HTML tag is present | Not enabled | curl and Lighthouse | Description tag observed earlier; `is-crawlable` score 0; SEO 58 | FAILED | Explicit production indexing decision |
| FDA-007 | 02 | Medium | No shared artwork across unrelated placements | `/visuals/studio-glass.webp` on two homepage sections | Hero tests require that visual key. A new family was not generated in this pass | Audit file unchanged | Validator | `legacyReusedFamilies` length 1 | PARTIAL | Two unique generated placements |
| FDA-008 | 15 | Critical | Live database | CMS disabled | No `MONGODB_URI` | None | `GET /api/ready` | HTTP 503 `unavailable` | BLOCKED | Isolated MongoDB |
| FDA-009 | 16 | High | Email and WhatsApp | No delivery | SMTP disabled. No WhatsApp provider client | None | Source inspection | No message sent | BLOCKED | Provider credentials |
| FDA-010 | 15 | High | Dependency vulnerabilities | npm audit 1 critical, 3 high, 10 moderate | Upstream packages | Not force-upgraded | `npm audit` from the prior pass | Titles recorded in `MASTER_SECURITY_AUDIT.md` | PARTIAL | A compatibility-checked upgrade |
| FDA-011 | 01 | Low | Lint warnings | Unused symbols and `<img>` warnings | Existing source style | Not mass-deleted | `npm run build` | Warnings printed. No lint errors. Build exit 0 | PARTIAL | Safe unused-import cleanup |
| FDA-012 | 03 | High | Internal links | Unknown until crawled | — | None required | Live crawl | 79 paths, no HTTP 4xx/5xx | VERIFIED | Hash-only and external links were not fetched |
