# MongoDB and API

Status: PARTIAL

`src/cms/db.mjs` reuses one `MongoClient` on `globalThis.__rkMongo` with `maxPoolSize: 15` and 5 second connect and selection timeouts. `indexes()` already defines unique and query indexes for users, sessions, content, enquiries, media, limits, audit, notifications, and newsletter. No index was created or dropped. No production database was contacted. No `explain()` plan was captured. No query timing was recorded.

Public layout remains `force-dynamic` so a shared cache cannot serve unpublished CMS data. Admin and enquiry routes were not given a public cache. Authentication, rate limits, and validation were not weakened.

API response times were not measured in this pass.
