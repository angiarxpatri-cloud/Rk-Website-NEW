# Environment setup — V5 (overrides older V4 guides)
Use Node.js 22+ compatible with Next.js and MongoDB packages; validate on the server. `npm install`, then `Copy-Item .env.example .env.local`. Never commit the filled file. Keep `CMS_ENABLED=false`, `ENQUIRY_ENABLED=false`, `SMTP_ENABLED=false` until configured. No default credentials.

- `RK_ENV=development`: use `rklifecare_test` (MONGODB_URI) or a dedicated staging database; never production. `RK_ENV=test` requires `MONGODB_TEST_URI` and an isolated `_test`/`_restore` DB. `RK_ENV=staging` requires `_staging`. `RK_ENV=production` requires `NODE_ENV=production` and either `rklifecare_production` or the legacy `rk_lifecare` name; both are refused from development/test.
- `MONGODB_DB`, URI: explicitly set the dedicated account/DB. URL-encode credentials. Use least privilege. No HRMS names accepted.
- `SITE_URL` and `ADMIN_ORIGIN`: exact browser origin, HTTPS in production. No paths. Session cookies use production Secure flag. Production local preview needs HTTPS; use a dev instance on loopback for HTTP.
- `CMS_MEDIA_DIR`: absolute directory outside app tree, restricted NTFS ACL, no reparse points. `ENQUIRY_FILE_FALLBACK` is legacy opt-in only, not a CMS/automation workflow.
- `DEFAULT_SALES_USER_ID`: optional active authorized staff identifier; invalid ID leaves lead unassigned.
- `SMTP_ENABLED`, `SMTP_HOST`, `SMTP_PORT` (587 STARTTLS / 465 TLS), `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `ENQUIRY_NOTIFICATION_EMAIL`, `SMTP_ACKNOWLEDGEMENT`, `SMTP_TEST_RECIPIENT` (required outside prod). Disabled unless configured. No WhatsApp variables because no WhatsApp implementation is enabled.
- Bootstrap email/password are process-only variables, clear immediately.

Before enabling submissions, run `npm run backend:indexes` and `npm run backend:check` after configuration. Never point tests at live DB. No cloud dependencies required for core functionality.
