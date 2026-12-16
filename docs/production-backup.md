# Backup, verification and recovery

The new scripts are untested on Windows; no backup was executed. Use a dedicated backup account with read on only the intended RK DB and permissions required by the installed Database Tools. Create its password-only config `shared/config/dump-password.yml` with a single YAML line `password: "<locally entered escaped password>"` under backup-only ACL. Never use `--password` or URI containing password on command line. Verify installed tools support --config. App account must not read this file. Mongo dump uses explicit loopback, exact DB, authSource and compressed archive.

For a coherent backup, coordinate approved maintenance: block RK writes and wait for worker completion (do not pause unrelated databases), then run from a restricted console:

```powershell
$id='rk-'+(Get-Date -Format yyyyMMdd-HHmmss)
.\scripts\backup-mongodb.ps1 -Settings $settings -BackupUser rk_backup_staging -BackupId $id -ConsistencyReviewed
.\scripts\backup-media.ps1 -Settings $settings -BackupId $id -ConsistencyReviewed
.\scripts\verify-backup.ps1 -Settings $settings -BackupId $id
```

`backup-run.ps1` performs the same three operations under a single file lock. `install-backup-task.ps1 -Settings $settings -ServiceAccount 'SERVER\rk_backup' -BackupUser rk_backup_staging -ConsistencyReviewed -WhatIf` previews optional daily 02:00 task; register after approval, stays disabled until tested. **An online DB+media backup is not atomic**; do not rely on online copies for coherent restoration without a separate approved strategy. Choose approved write-quiescence or tested snapshot procedure. Copy configuration and reviewed release separately to encrypted storage (including password-protected config backup through approved secret management); scripts do not automatically copy credentials. Database and media manifests validate SHA256 and file count, not restorable content or authenticity against malicious change. Use encrypted off-server copies; record backup success in restricted logs. Run backup-retention.ps1 for preview only (default 30 days). Proposed daily 7, weekly 4, monthly 6 months subject to capacity, off-server verification and approval. Automatic deletion is intentionally not implemented.

For restore drill, create an empty `rklifecare_restore` namespace and dedicated readWrite restore account scoped to it, verify source archive, run `.\scripts\restore-test-database.ps1 -Settings $settings -BackupId $id -RestoreUser rk_restore -EmptyRestoreDatabaseConfirmed -WhatIf` then approved actual command. It maps only selected source namespace to restore namespace and does not use --drop. Test using separate media copy, RK_ENV=test, MONGODB_TEST_URI, SMTP_ENABLED=false, worker disabled and nonpublic app. Compare counts, media hashes, authentication and workflows; redact personal information in results. If restore fails, do not retry into populated DB without authorized cleanup. Production recovery requires fresh verified backup and separate approval. Do not automatically restore production DB on application rollback. Protect backups from web account, use separate encrypted copies, and document periodic restore testing.
