# Master security audit

Date: 2026-12-16. No credentials are recorded here. No production data was modified. `npm audit fix --force` was not run.

## Observed headers and access control

Request: `GET http://127.0.0.1:3010/`.

Observed on the production response:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy` present
- Content-Security-Policy in report-only mode (`CSP_MODE=report-only` in `.env.example`)
- `X-Robots-Tag: noindex, nofollow` because `SEO_INDEXING` is not enabled

Unauthenticated admin:

- `GET /admin` returned 307, and following redirects ended at `/admin/login` with HTTP 200
- `GET /admin/dashboard` returned 307 to `/admin/login`
- The login page status text was “CMS is disabled. Configure MongoDB and initialize an administrator first.” The sign-in button was disabled

`GET /api/ready` returned HTTP 503 and `{"status":"unavailable"}`.

`.gitignore` ignores `.env*` and keeps `.env.example`. The example file contains empty values for database, SMTP, admin password, newsletter secret, and WhatsApp token.

Status for header and logged-out redirect behavior: VERIFIED for this local production process.

Status for a real session, expiry, logout, and role checks against MongoDB: BLOCKED. No administrator account was created.

## Upload and document controls

Source tests passed for:

- PNG, JPEG, and PDF header checks
- rejection of unsafe formats
- private asset reader UUID and symlink checks
- certificate delivery through the gated certificate route rather than generic public images
- gallery rows with `javascript:` URLs rejected

A live upload was not performed. There is no media storage directory configured and CMS is off.

Status: PARTIAL. Live upload and download remain BLOCKED.

## Newsletter and enquiry abuse cases

Newsletter POST without configuration returned 503 and did not claim a stored address. Origin checks and the rate-limit call exist in `app/api/newsletter/route.ts`. They were not exercised against a database.

Enquiry SMTP tests assert that disabled SMTP queues nothing.

WhatsApp Business delivery is not implemented. No message was sent.

Status: fail-closed paths VERIFIED. Delivery BLOCKED.

## Dependency audit

`npm audit` metadata: critical 1, high 3, moderate 10, low 0, info 0. Total 14.

High and critical titles reported by the registry:

- critical, `mongodb`: Node.js driver SRV validation can redirect database traffic outside the expected domain; OIDC ENVIRONMENT confusion can bypass ALLOWED_HOSTS
- high, `nodemailer`: SMTP command injection via unsanitized envelope size, and via CRLF in the transport name
- high, `postcss`: XSS via unescaped `</style>` in stringify output; arbitrary file read via `sourceMappingURL` in a CSS comment
- high, `zod`: memory exhaustion while validating oversized constrained collections

These packages are dependencies of the app or of the framework toolchain. They were not upgraded in this pass because a forced audit fix can change major versions. CMS and SMTP are disabled, which reduces exposure to the MongoDB and Nodemailer issues until those services are configured. PostCSS and Zod still run in build and validation paths.

Status: PARTIAL.

## Checks not executed

- Authenticated XSS and CSRF against a logged-in admin session
- NoSQL operator injection against a live collection
- Insecure direct object reference against a real media or certificate id
- Cookie flags on a real session cookie
- Backup and restore of a database

Status: BLOCKED pending an isolated database and an administrator account.
