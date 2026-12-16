# Master database verification report

Date: 2026-12-16.

## Environment

`.env.example` sets `CMS_ENABLED=false` and leaves `MONGODB_URI` and `MONGODB_TEST_URI` empty. No `.env.local` file is present. `.gitignore` excludes env files other than the example.

`GET http://127.0.0.1:3010/api/ready` returned HTTP 503 and `{"status":"unavailable"}`.

No MongoDB client connection was opened. No document was inserted, updated, or deleted. Production data was not available and was not touched.

Status: BLOCKED.

## What the code contains, unproven against a server

| Area | Code | Live result |
| --- | --- | --- |
| Connection | Existing CMS client in `src/cms/db.mjs` | Not connected |
| Newsletter indexes | Unique `email`, plus `status` and `createdAt` | Not created on a server |
| Scheduled publish | `publishDueArticles` updates approved scheduled blogs whose `publishAt` is due | Unit-tested only. Worker was not run against a database |
| Public reads | `publicData()` uses `content/site.json` when CMS is off | Browser showed source products and articles. That is file content, not a database read |
| Admin writes | Existing admin API | Login disabled. No write |

## CRUD

Create, read, update, and delete were not executed.

Status: BLOCKED.

Required to continue: an isolated MongoDB URI that is not the production database, a database name, `CMS_ENABLED=true` only for that instance, and an administrator created through the existing bootstrap. After that, CRUD should be repeated and the results written here. Do not point this verification at production.
