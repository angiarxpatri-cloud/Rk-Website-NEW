# Dedicated database on the existing Windows Server
No mongod.cfg changes required or authorized. Keep MongoDB bound to loopback/private authorized interfaces; do not open 27017 to internet. Use existing authenticated administrative mongosh access, then create dedicated users only for RK databases. Example for test (run manually as authorized database administrator; prompts password interactively):

```javascript
use rklifecare_test
db.createUser({user:'rk_web_test',pwd:passwordPrompt(),roles:[{role:'readWrite',db:'rklifecare_test'}]})
```

Use same pattern for production/staging with distinct usernames and passwords. Avoid root in app URI. Example syntax only: `mongodb://USER:URL_ENCODED_PASSWORD@127.0.0.1:27017/rklifecare_test?authSource=rklifecare_test`. Existing legacy `rk_lifecare` DB may be retained only in production mode. Do not modify other apps or their users. Verify authentication via mongosh and `npm run backend:check`. Run `npm run backend:indexes`; duplicate legacy values must be reviewed, not deleted automatically. Dedicated application account is readWrite, which supports initialization/indexes; more granular custom roles and operational backup account should be defined in production.

Initialize admin using existing `cms:init` script; bootstrap only when users collection is empty. For migration, take and verify backup, run `npm run cms:seed` dry run (92 records), then `npm run cms:seed -- --apply --backup-confirmed` if authorized. Existing records are preserved through `$setOnInsert`. No destructive changes; restore backup only after independent authorization. For existing V4 DB, index migration is still required. Tests use a fresh isolated collection and drop only that collection. Integration test requires `RK_ENV=test`, `MONGODB_TEST_URI`, `_test` database.
