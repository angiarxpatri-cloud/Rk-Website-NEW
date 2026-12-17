# Database readiness

Date: 2026-12-16. Status: **BLOCKED**.

## What was checked

| Check | Command or request | Result |
| --- | --- | --- |
| Environment file | Look for `.env.local` | Absent. `.env.example` is present and contains empty secrets. |
| Database process | `mongod` on `PATH` | Not installed. |
| Readiness | `GET http://127.0.0.1:3050/api/ready` | HTTP 503. |
| Health | `GET /api/health` | HTTP 200. This does not mean the database is up. |
| Enquiry write | `POST /api/enquiry` with an invalid body | HTTP 503. Body: `{"message":"Online submissions are not configured. Please use the contact details on our website."}` |
| Admin session | Not attempted | Creating a session would require credentials that are not in the repo. |
| SMTP and WhatsApp | Configuration only | `SMTP_ENABLED=false`. WhatsApp variables are empty. No message was sent. |
| Newsletter | Configuration only | `NEWSLETTER_UNSUBSCRIBE_SECRET` is empty. No subscribe or unsubscribe request was stored. |

No fake URI was written. No production database was contacted. Readiness was not bypassed.

## What the owner needs to supply

Copy `.env.example` to `.env.local` on the machine that will run the isolated test. Fill these without committing the file:

- `MONGODB_URI` — an isolated test instance, not the production cluster.
- `MONGODB_TEST_URI` — only if the integration script should use a second URI.
- `MONGODB_DB=rklifecare_test`
- `CMS_ENABLED=true` after the URI answers a ping.
- `RK_ADMIN_EMAIL` and `RK_ADMIN_PASSWORD` as process variables for the first staff user. Do not commit them.
- `NEWSLETTER_UNSUBSCRIBE_SECRET` — a long random value generated locally.
- SMTP, only for a sandbox recipient: `SMTP_ENABLED`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `ENQUIRY_NOTIFICATION_EMAIL`, `SMTP_TEST_RECIPIENT`.
- WhatsApp, only with an approved test number: `WHATSAPP_PROVIDER`, `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`.

Then run `npm run cms:init`, `npm run backend:indexes`, and `npm run backend:check` with `--env-file=.env.local` as the package scripts already do. A successful `/api/ready` is the gate before any signed-in CMS, lead, newsletter, or scheduled-publish claim.

Until that gate passes, signed-in CMS, enquiry persistence, notification delivery, newsletter unsubscribe, and scheduled publishing stay **BLOCKED**. A unit test that mocks the database is not a live pass.
