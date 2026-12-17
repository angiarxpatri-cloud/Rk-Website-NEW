# Dynamic content end-to-end

Status: **PARTIAL**

What ran:

- `npx tsc --noEmit` exited 0.
- `npm test` finished with 312 passed, 0 failed.
- The new tests check preset defaults, script rejection, viewer and editor denial, and that the public page and hero read the published settings.

What did not run:

- Creating a draft in MongoDB.
- Publishing it.
- Confirming the live page changed.
- Rollback against a database.
- A signed-in browser session.

Those steps need an isolated CMS database. None was used. Production records were not modified. No successful email or WhatsApp delivery was simulated.
