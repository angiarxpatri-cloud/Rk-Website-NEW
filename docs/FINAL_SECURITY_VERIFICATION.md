# Final security verification

Date: 2026-12-16. No credentials are included.

## Confirmed in this application

- Logged-out admin HTML routes redirect to `/admin/login`.
- Login does not proceed while the CMS is disabled.
- Newsletter POST without configuration returns 503 and does not claim a saved address.
- Upload policy in source tests still allows only checked PNG, JPEG, and PDF bytes. No live upload was performed.
- `.gitignore` ignores `.env*` except `.env.example`.
- Response headers observed earlier remain the production configuration: `nosniff`, `DENY` framing, referrer policy, permissions policy, report-only CSP, and `noindex` while indexing is off.
- `npm test` still includes the session, URL, CSV, and upload assertions. 291 passed after the contrast and film-button edits.

## Not confirmed

- A real session cookie, expiry, or logout.
- CSRF against an authenticated admin action.
- NoSQL injection against a live collection.
- Object-level access to a private certificate or media id.
- A live malicious upload.

## Dependencies

`npm audit` from the previous pass: 1 critical (`mongodb` driver SRV and OIDC host handling), 3 high (`nodemailer`, `postcss`, `zod`), 10 moderate. `npm audit fix --force` was not run. CMS and SMTP are disabled, which limits the MongoDB and Nodemailer issues until those services are configured. PostCSS and Zod still participate in the build and validation paths.

These are known dependency findings. They were not demonstrated as an exploit against this running site. They are not closed.

Status: PARTIAL.
