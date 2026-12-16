# V8 source repairs

- QA-001 (P1): Clear incompatible fields and react to query changes — FIXED. Pure tests passed; browser/server submission not tested
- QA-002 (P1): Payload-bound key and synchronous submit lock; confirm new enquiry after uncertain attempt — FIXED. Pure test passed; actual network replay not tested
- QA-003 (P2): Token search, category-aware results, sorted copy, 12-item pagination — FIXED. Pure tests passed; browser pending
- QA-004 (P2): Clamp current page — FIXED. Pure test passed; runtime pending
- QA-005 (P1): Shared published route policy; filter orphan children; respect intentionally empty CMS menu — FIXED. Policy tests passed; CMS E2E pending
- QA-006 (P1): Version filter and increment; key uncontrolled editor by lead/version — FIXED. Policy/source passed; concurrent MongoDB writes not tested
- QA-007 (P1): Require existing image at publish; authorize verified unexpired certificate image — FIXED. Source assertion passed; upload/access E2E pending
- QA-008 (P2): Add public/admin/root error components — FIXED. Source assertions passed; runtime pending
- QA-009 (P2): Set active when observer unavailable — FIXED. No WebGL/browser test
- QA-010 (P2): Require ISO round-trip match — FIXED. Runtime validator not tested
- QA-011 (P2): Add min-width, wrapping, focus and mobile dialog rules — FIXED. No live visual verification
- QA-012 (P1): Add ESLint config, Playwright runner and route inventory — FIXED. Scripts authored; lint/browser execution blocked
- QA-013 (P0): No fabricated lockfile; require successful install and review — BLOCKED. No dependency audit, semantic check or build
- QA-014 (P0): Retain existing runner and safe verification guide — BLOCKED. MongoDB/SMTP/WhatsApp not tested; WhatsApp unimplemented
- QA-015 (P1): Preserve content checksum; recheck contact info only — OPEN. Original media/product specifications/full archive/approved legal pages pending
- QA-016 (P1): Do not expose fake controls; retain known restrictions — OPEN. Password recovery, 2FA, applicant uploads, backup automation, complete object-level authorization pending
- QA-017 (P1): Add read-only browser runner; no fabricated screenshots — BLOCKED. No live route audits or performance measurements
