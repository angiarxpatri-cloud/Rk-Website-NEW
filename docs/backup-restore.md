# Backup and restore — Windows Server

Operate from trusted server console; no browser command execution or live restore endpoint. Use a dedicated backup account with only necessary privileges; never store credentials in source or command history. Create an ACL-restricted backup directory outside the public web root. Pause writes during consistent database/media backup or use a properly configured replica set snapshot procedure.

1. Use `mongodump --host 127.0.0.1 --port 27017 --db rk_lifecare --username <backup-user> --authenticationDatabase <auth-db> --archive=<restricted-path> --gzip` with interactive password prompt. Check exit status and file existence.
2. Copy configured CMS_MEDIA_DIR with a restricted service account, recording a manifest and SHA-256 hashes (`Get-FileHash`). Keep encrypted off-server copies and test retention. Include configuration separately without plaintext secrets.
3. Restore only to a separate test database using `mongorestore --archive=<path> --gzip --nsFrom='rk_lifecare.*' --nsTo='rk_lifecare_restore.*'` and appropriately scoped credentials. Review tool/version options and ensure no production namespace is targeted. Do not use `--drop` on production. Verify counts, assets, login and publication behavior in isolated instance.
4. A production restore requires explicit authorized change plan, maintenance window, fresh backup, and independent validation. The backup admin route is documentation only; scheduling/history/downloads not implemented.

## V5 requirements
Use actual dedicated RK database name from V5 config (production may retain rk_lifecare). Backup includes embedded enquiry jobs/quotes and notifications; pause worker and writes during consistent backup. Do not send queued messages from a restored copy; configure RK_ENV=test and SMTP_ENABLED=false. Verify restore into isolated _restore DB, restricted media copy, sample counts, approval history, asset hashes and authentication. No automatic dump scheduling, retention cleanup, backup history or restore test implemented. These are manual procedures requiring authorized operator and MongoDB Database Tools. Record SHA256 manifests and test off-server encrypted copies.

## V7
Follow windows-server-hardening.md and disaster-recovery.md. Verify ACLs and hashes, pause writes and worker, restore only to isolated restore DB with SMTP disabled. Automated backup and restore still not tested.
