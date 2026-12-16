# API documentation

JSON POST operations under `/api/admin/` require configured CMS and exact Origin. Session required except login; role permission checked at each protected operation.

- `login`: `{email,password}`; creates an HttpOnly SameSite Strict session cookie (Secure in production).
- `logout`: `{}`; deletes session and cookie.
- `password`: `{current,next}`; updates bcrypt hash and revokes sessions.
- `content/<module>`: `{action,key?,version?,value?,comment?}`. Actions create/edit/submit/approve/publish/archive/restore. Create and edit validate the module's field allowlist. Other actions require matching version. Sensitive review cannot be self-approved.
- `users`: create (email/name/password/role), active (id/active), revoke (id). Super account cannot be changed via this endpoint.
- `lead/enquiries` or `lead/quotes`: `{id,status,notes,followUp,assignedTo}`; quote and nonquote records separated.
- `PUT media`: raw JPEG/PNG/PDF bytes; Content-Type and URL-encoded X-Filename; maximum 8 MB, file signature and extension checked.
- `GET media/<id>`: protected private attachment download.
- `GET export/<module>`: authorized, audited CSV; formula-prefix protection; hard limit 10,000 records.
- `GET /api/media/<id>`: public PNG/JPEG only if explicitly referenced by a published image field; no PDF public serving.
- `POST /api/enquiry`: existing validated public form; saves to MongoDB when CMS enabled; legacy file storage when disabled and explicitly configured.

Errors use 400 invalid data, 401 unauthenticated, 403 denied, 404 missing, 409 conflict, 413 oversized, 429 rate limited, 503 unavailable. Successful operations require actual database/file writes. There is no public administrative CRUD endpoint.

## V5 endpoints
- POST `/api/enquiry`: JSON; new required requestKey UUID; optional productSlug/serviceSlug (mutually exclusive), quantity, packaging; product enquiry requires published product slug. 201 inserted, 200 idempotent replay, 400 validation, 409 conflict, 429 rate limit, 503 unavailable. Exact origin required. `{message,reference}` on saved lead.
- POST `/api/admin/quotation`: authorized quotes/edit; `{action,id,version,...}`. draft requires currency, expiry, terms, items [{slug,quantity,unitMinor,packaging}]; submit, approve, reject, queue use id/version only. Approval separate actor and admin role. 409 stale/invalid state. Queue is not delivery.
- GET `/api/admin/quotation/:id`: private approved PDF, quotes/view. No public download.
- GET `/api/admin/inbox`: authorized notification role; unread count and latest entries, no customer message bodies.
- POST `/api/admin/notification`: `{kind:'lead'|'followup',id}` or `{kind:'all'}`; authenticated, origin-checked, per-user state.
- GET `/api/health`: process liveness only; no DB details. Admin health is super_admin only.
