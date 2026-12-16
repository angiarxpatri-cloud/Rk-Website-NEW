# V5 backend architecture and initial audit

Baseline: V4 ZIP (0.4.0), reused without starting a new project. Original site.json preserved byte-for-byte. Public 3D, animations, layouts and CMS publication model remain in place. No production DB access or changes.

## Initial audit findings and implemented fixes
- V4 enquiry API accepted display names only and inserted a bare lead: V5 adds server-resolved product/service snapshots, persistent rate limits, unique reference, idempotency digest, initial history and embedded email jobs in one insert.
- V4 quotation request module had no commercial approval or PDF: V5 adds explicit integer minor-unit prices, multiple published products, revisions, separate approval, private download and queued email.
- V4 had no worker or persistent notification inbox: V5 adds conditional job claims, status, safe retry rules, per-user lead read state and assigned follow-up records.
- V4 DB configuration accepted arbitrary database names: V5 restricts dedicated RK names and blocks production during development/test.
- V4 media accepted any absolute path: V5 rejects storage inside application root and adds upload rate limiting. Windows ACLs and junction/symlink safety remain operational requirements.
- V4 search used published data but title-only: V5 ranks title/description matches, filters, paginates. In-memory published dataset remains suitable for this small catalog; Mongo text search not added.
- V4 health/notification dashboard lacked metrics: V5 includes protected worker/storage/queue diagnostics, actual total and converted leads, unread enquiry count.

## Architecture
Public browser -> Next.js public pages (existing server data loader) -> published content projection in MongoDB. Forms -> validated API -> enquiry document including jobs, read state and history. Authorized admin API -> RBAC -> lead/quotation and content updates. Windows worker -> atomic claim of embedded due job -> SMTP -> persisted result. Follow-up notification collection uses unique user/event key. Sensitive data stays on server except role-authorized admin views. No MongoDB public listener required. Native MongoDB driver is retained instead of Mongoose. Structured content collection is retained rather than creating a collection per content type.

## Limitations
Single-document atomicity covers enquiry/outbox and quotation updates; cross-record content/audit/notifications operations are not fully transactional. Legacy role policy permits sales/website administrators to see all business leads; assigned-owner-only isolation is not implemented. Full schema validators, scheduled publishing, password recovery, 2FA, career submissions, WhatsApp, configurable round-robin, backup automation, full analytics, data retention enforcement, detailed log rotation and browser E2E remain incomplete. See final report.
