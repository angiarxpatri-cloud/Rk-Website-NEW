# Database schema

Use a new database `rk_lifecare`, separate from HRMS. Collections:

- `users`: string ID, normalized email (unique), name, role, bcrypt hash, active, createdAt. Bootstrap uses fixed singleton ID.
- `sessions`: hashed opaque token as ID, userId, expiry timestamp; TTL and user index.
- `limits`: hashed bucket ID, count, expiry; TTL.
- `content`: module/key unique, draft object, published object or null, state, version, author, order, history (last 25 events), source, updatedAt. Sparse unique routeKey protects custom page/service/manufacturing route collisions; module/published slug index. Modules share collection intentionally rather than creating a collection per content type.
- `config`: seed completion marker.
- `enquiries`: UUID id unique, contact fields, consent, sourcePage, type (quote vs enquiry), status, notes, assignedTo, followUp, history, createdAt/updatedAt.
- `media`: UUID id unique, original sanitized name, MIME, size, actor, timestamp. File bytes outside public root.
- `audit`: actor ID, action, module, record, createdAt (indexed).

Schema validation at API boundaries; MongoDB collection validators, transactional cross-document constraints, independent tamper-resistant audit storage, backup records and notification collections are future hardening. Index creation occurs during initialization/seed. Role policy is code-defined, not user-editable. Limit admin lists to 500 content and 200 operation rows, exports to 10,000; server pagination is pending.

## V5 additions
`enquiries` remains central lead/quotation store. Adds reference (unique sparse), dedupeKey (unique sparse), payloadHash, productSlug, serviceSlug, product snapshot {id,name,category,url}, quantity, packaging, priority, history, assignedTo, followUp, readBy (staff IDs), jobs [{id,kind,status,attempts,nextAt,worker?,leaseUntil?,finishedAt?,quoteVersion?}], quotation {reference,version,state,items,currency,expiry,terms,author,reviewer?,approvedAt?,company,updatedAt}, quotationRevisions (last 30). Existing records missing new fields remain readable. Composite indexes for type/status/createdAt, assignedTo/followUp, jobs.status/jobs.nextAt. `notifications`: userId,eventKey,kind,module,reference,createdAt,read; unique (userId,eventKey), user/date index. `config` contains worker heartbeat. No separate jobs or quotation collections (embedded atomicity). Zod validates request schemas; Mongo collection validators not yet installed. Content remains existing generic module/key collection; no duplication of content.
