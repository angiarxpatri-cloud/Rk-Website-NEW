# RK Life Care V4 — implementation and testing report

Version 0.4.0, 14 December 2026. Baseline: supplied V3 archive. This is a working-source development milestone, **not a verified production-ready release**. No live MongoDB or deployment changes occurred.

| Audit item | Status | Evidence / limitation |
|---|---|---|
| Existing V3 source content | PASS | SHA-256 unchanged: 11d34866a4dd643685a75af01028e91ccadbb9a8395c259a3151c87945dd3ebc |
| Existing and new automated tests | PASS | 26/26; 15 existing + 11 new policy/source/dry-run tests |
| TS/TSX syntax parsing | PASS | 48 files, zero parse diagnostics; not semantic type-check |
| Seed dry run | PASS | 92 planned records; no database access |
| Admin/public layout separation | FIXED | Route group preserves public URL paths; source-level checks only |
| Authentication, RBAC, sessions | PARTIAL | Implemented source, no runtime; password reset/2FA missing |
| Product, categories, services, manufacturing | PARTIAL | CRUD drafts, review, publish/archive, filtering, CSV export; import/bulk/reorder/hierarchy absent; runtime untested |
| Homepage, custom pages, blogs | PARTIAL | Selected hero copy/intro/CTA fields and plain text pages/blogs; no page-block builder, rich text, preview, scheduling or full original page editing |
| Certificates, FAQ, gallery, testimonials, markets, careers | PARTIAL | Field editors + public render paths; no expiry reminder, renewal UI, applicant upload or verified-country external validation |
| Navigation, SEO, settings | PARTIAL | Published navigation, product categories, metadata, sitemap and contact fields; no full footer/redirect/maintenance toggle editor |
| Media | PARTIAL | Local JPEG/PNG/PDF upload and private download, published-reference public image access; no video/replace/usage/preview UI, no malware scan, runtime untested |
| Enquiries and quotation requests | PARTIAL | MongoDB persistence, table, assignment/status/notes/follow-up/CSV; no Kanban, bulk, pricing, document generation, reminder delivery |
| Users / roles / audit | PARTIAL | Account creation, activation, session revoke, fixed roles, event listing; no role edit/reset/login history UI, external audit store |
| Backups | PARTIAL | Restricted operator runbook, no dashboard execution/history or scheduler |
| Notification center | PARTIAL | Not implemented; no SMTP/WhatsApp delivery claims |
| npm registry access | FAIL | npm ping EAI_AGAIN DNS resolution |
| Full dependency install | NOT TESTED | Registry unreachable; dependencies not installed |
| Semantic TypeScript check | FAIL | Command executed; missing Next.js/React/MongoDB/Zod declarations, not a meaningful semantic pass |
| Production build | FAIL | `next: not found` because dependencies unavailable |
| Lint | NOT TESTED | No lint script in baseline or V4 |
| Live browser admin/public integration | NOT TESTED | No Next.js runtime/MongoDB; no live preview claimed |
| MongoDB migration, session, API and upload E2E | NOT TESTED | No MongoDB service present |
| Mobile/desktop visual and 3D regressions | NOT TESTED | Existing V3 preview results do not prove V4 runtime behavior |

## Scope and release blockers

The project uses the native MongoDB driver rather than Mongoose, custom forms and CSS tables/charts rather than RHF/TanStack/Recharts, plain-text instead of TipTap. It has 16 content module definitions and seven other module pages plus dashboard/login. Published values are queried dynamically, preserving prior live snapshots during editing. No simulated database results. Existing 3D components retained, with published markets wired to the globe; animations untouched. V3 original assets/full blogs/legal content remain incomplete. Data migration is opt-in; no actual insertion, account initialization, or production migration executed. Full runtime build, staging integration, permissions/penetration testing, audit consistency, production database ACL and media validation must be completed before launch. Additional features listed above are deliberately not claimed complete.

## Required staging test checklist

Initialize separate database and seed twice, compare counts and preserve manual changes; login/logout and expired/revoked sessions; test each role via direct API and page URLs; create/edit/submit/approve/publish/restore product with two reviewers; verify draft changes invisible and published data visible; test category dependencies and concurrency; test all public links and sitemap; valid and invalid file types and private vs referenced published image; enquiry and quote creation, assignment and export; verify audit events; test dark/mobile layouts; test actual build and public 3D; test backup recovery in separate database. Record actual outcomes before production.
