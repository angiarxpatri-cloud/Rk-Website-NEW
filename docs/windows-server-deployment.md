# RK Life Care V9 — deployment runbook (Windows Server 2019)

**Not approved for production.** Existing V8 app has no lockfile and no verified build. Do not cut over DNS. This runbook supersedes older database names and instructions. Commands below are for the authorized operator and must be run sequentially, not pasted as a single batch. No server access was available to the author.

## 1. Read-only discovery — do this first

Extract ZIP into a separate working directory, open Windows PowerShell 5.1, enter the extracted project folder and run ` .\scripts\server-audit.ps1 `. If execution policy prevents running a reviewed script, use the inline commands in the delivery answer or have your security administrator approve/sign it; do not weaken machine-wide execution policy. Check Windows build, available RAM and disk, versions, services, listening ports, IIS bindings and firewall profiles. Do not share full process command lines, tunnel configuration files or secrets. Confirm MongoDB listener only on loopback and that 3100 and 3101 are available. Inspect Cloudflare's tunnel dashboard separately without sharing credentials.

## 2. Runtime and source resolution (local build machine)

Select a current patched Node 24 LTS x64 after staging compatibility testing (official v24 platform table supports Server 2016 or later on x64). Node 22 LTS may be used for the initial compatibility test; do not upgrade the shared global Node installation without approval. Use official Windows ZIP binaries in an ACL-restricted dedicated runtime directory if needed. Set nodeExe/npmCli paths in deployment/settings.example.json accordingly. Verify `node -v`, `npm -v`. Check the project's current Next 15 security advisories and update compatible versions on a development branch. V8 has no lockfile; on internet-enabled workstation with selected Node use `npm install --package-lock-only`, review the resolved package versions, `npm ci`, `npm audit --audit-level=high`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` (build may require staged env). Do not bypass security checks. Commit reviewed package-lock.json; never manufacture a lockfile. Any high/critical unresolved vulnerability, failed semantic check, lint or build blocks promotion.

## 3. Create isolated deployment directories (modifies only approved RK paths)

Copy `deployment/settings.example.json` to a private settings file. Staging root `C:\WebHosting\RKLifeCare\staging`, production root `C:\WebHosting\RKLifeCare\production`. Use distinct free ports (3100/3101 are examples). Run `.\scripts\prepare-environment.ps1 -Settings <settings-path> -WhatIf`, review, then repeat without `-WhatIf` only after approval. Each environment has releases, shared/config, shared/private, shared/logs, shared/backups and scripts; `deployment/current.txt` is a release pointer instead of a junction. No existing directories are overwritten. Create approved dedicated nonadmin Windows accounts for web/worker and backup; grant Log on as a batch job using approved policy. Before entering secrets, restrict NTFS inheritance on the dedicated root (not a shared parent), grant SYSTEM/Administrators full control, web account read/execute to releases/config/scripts and Modify to shared/private, shared/logs and Next runtime cache directory as needed, backup account read to media and password config and Modify to backups/logs. Web account must not read dump password or backups. Do not grant write to stable scripts, release source or pointers. Restrict settings and build evidence. Verify using `Get-Acl` and `icacls` on these exact dedicated directories; use local security UI or approved ACL commands to avoid accidental lockout. Copy app.env.example to shared/config/app.env after ACL review and edit locally. Do not paste credentials in chat.

## 4. Dedicated database (explicit authorized operator only)

In authenticated mongosh using password prompt (not URI in process arguments), `use rklifecare_staging`; `db.createUser({user:'rk_web_staging',pwd:passwordPrompt(),roles:[{role:'readWrite',db:'rklifecare_staging'}]})` only if user absent. Check existing user with `db.getUser('rk_web_staging')`; don't reset existing users. For test and production create independent users with corresponding exact database names, after separate authorization. Do not use admin/root for the app. Test user can read its own DB but must get Unauthorized for another RK/HRMS database (test with collection find, not merely ping). Check `Get-NetTCPConnection -LocalPort 27017 -State Listen`; investigate any non-loopback listener without changing existing Mongo configuration. Verify replica set/transactions only if required; existing core uses single-document atomic operations. No Mongo service restart. Use URI `mongodb://rk_web_staging:URL_ENCODED_PASSWORD@127.0.0.1:27017/rklifecare_staging?authSource=rklifecare_staging` in restricted app.env. Set exact matching HTTPS staging SITE_URL and ADMIN_ORIGIN, SEO_INDEXING=false, SMTP_ENABLED=false. Never place actual secrets in templates or source.

## 5. Release build

Extract reviewed source (including the reviewed lockfile) into a fresh `releases\v0.9.0-01` folder. Build from that folder via `.\scripts\build-production.ps1 -Settings <stable-settings-path> -Release v0.9.0-01`. This performs configuration checks, clean install, high-severity npm audit, lint, semantic typecheck, unit tests, syntax parse, DB ping and production build. It writes a private build marker with config and lockfile hashes. It does not perform migrations. Use a fresh shell with no inherited RK/SMTP/Mongo environment overrides; environment variables override Node env-file values. Keep release immutable except Next runtime cache. Build or configuration changes invalidate evidence; rebuild before activation. Standard `next start`, not standalone or dev mode. Reserve port separately before candidate startup.

## 6. Initial data (staging only first)

From candidate directory, use selected node executable (`$node`) and shared app.env (`$envFile`) for direct scripts:

```powershell
& $node "--env-file=$envFile" scripts/backend-check.mjs
& $node "--env-file=$envFile" scripts/cms-seed.mjs
```

Review dry-run count. Before applying, take verified backup (even empty namespace: confirm database state) and obtain approval. Then run `& $node "--env-file=$envFile" scripts/backend-indexes.mjs` and `& $node "--env-file=$envFile" scripts/cms-seed.mjs --apply --backup-confirmed`. Existing records are preserved; no automated rollback of database schema. Initialize only once with secure local prompt:

```powershell
$env:RK_ADMIN_EMAIL = Read-Host 'Admin email'
$secret = Read-Host 'Strong admin password (14–72 bytes)' -AsSecureString
try {
  $env:RK_ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('', $secret).Password
  & $node "--env-file=$envFile" scripts/cms-init.mjs
  if ($LASTEXITCODE -ne 0) { throw 'Bootstrap failed' }
} finally {
  Remove-Item Env:RK_ADMIN_PASSWORD,Env:RK_ADMIN_EMAIL -ErrorAction SilentlyContinue
  $secret=$null
}
```

No default credentials. Existing accounts cause bootstrap refusal. MFA/password reset are pending features, use approved controlled recovery procedures rather than deleting users. Create an independent reviewer in admin after login. Seed and init do not run during build or activation.

## 7. Candidate QA and task startup

Run `.\scripts\start-production.ps1 -Settings <stable-settings-path> -Release v0.9.0-01` in a dedicated console, using the restricted account. This blocks occupied ports and writes a per-run log to restricted storage. From second console `Invoke-RestMethod http://127.0.0.1:3100/api/health` must return status ok. This is liveness only. Use the chosen port. Test with `npm run test:e2e -- --url=http://127.0.0.1:3100 --all-engines`, `npm run security:smoke -- --url=http://127.0.0.1:3100`, `npm run seo:check -- --url=http://127.0.0.1:3100 --expect-noindex`. Browser engines must be installed. Secure admin cookies require HTTPS staging through approved tunnel, not local HTTP. Use dedicated `rklifecare_test` and MONGODB_TEST_URI/RK_ENV=test for backend integration, not staging/prod. Test all V8 remaining issues, content, photos, CMS publication, enquiries, quotes, uploads, RBAC, backup and restore. Stop candidate and verify port is free. Do not mark QA approved until required workflows pass.

Task Scheduler chosen over service wrapper to avoid adding services/dependencies. `.\scripts\install-scheduled-tasks.ps1 -Settings <stable-settings-path> -ServiceAccount 'SERVER\rk_web_staging' -WhatIf` then approved actual registration; tasks initially disabled. Web boot task has three restart attempts, worker runs every five minutes; existing worker handles email and follow-up jobs only. Staged activation ` .\scripts\deploy-production.ps1 -Settings <stable-settings-path> -Release v0.9.0-01 -QAApproved -WhatIf ` then approved actual activation after review. Local liveness gate and application pointer rollback are provided; no zero downtime guarantee, task child-process termination/graceful shutdown not verified. If port remains occupied, stop and inspect owning PID; do not kill unrelated processes. Use `Get-ScheduledTask -TaskName 'RKLifeCare-staging-*'`, `Get-ScheduledTaskInfo -TaskName 'RKLifeCare-staging-Web'`, `Start-ScheduledTask`, `Stop-ScheduledTask`, `Disable-ScheduledTask`, `Enable-ScheduledTask` only on exact RK task names. For removal, disable, stop, verify port, then `Unregister-ScheduledTask -TaskName 'RKLifeCare-staging-Web' -Confirm`. Do not touch other tasks. Logs under shared/logs; review raw application output for PII, apply ACLs and approved retention; automated live-file rotation not implemented.

## 8. Cloudflare staging

Existing rk.avoviba.com may be in use. Inspect the existing route in Cloudflare dashboard and choose an unused staging hostname if needed. With approved hostname and free port, map that hostname to `http://127.0.0.1:3100` via the existing healthy tunnel (remotely managed: Networking/Tunnels published application; locally managed: add approved ingress before catch-all and validate config). No need IIS reverse proxy or inbound router forwarding; Jio CGNAT is handled by outbound tunnel. Never expose MongoDB/RDP/VNC. Do not reinstall cloudflared or replace its token. Enable HTTPS redirect, verify public certificate, no mixed content, exact origin and secure cookies. Protect entire staging hostname with Access where suitable; keep public production forms accessible. Verify cache bypass for admin, API and private files; only immutable assets can be aggressively cached. Free WAF includes limited managed rules and one rate limiting rule; check actual plan for Access/advanced rules. No live changes authorized here. Test on independent external network and verify noindex staging. Inspect service status without printing cloudflared command line/token.

## 9. Production promotion and DNS cutover — separate approval

Resolve all blockers in final-deployment-report.md, migrate verified remaining original content and approve legal and security controls. Prepare a separate production root, port, DB, credentials, storage and tasks. Use `SITE_URL=https://rklifecare.com`, `ADMIN_ORIGIN` same; initially SEO_INDEXING=false; build and test with approved staging/candidate environment. Before domain changes export existing DNS zone, note A/AAAA/CNAME/TTL, MX/SPF/DKIM/DMARC and other TXT records, email host, all subdomains and old web hosting; keep old hosting and backup available. Do not change nameservers casually. After approval map apex through Cloudflare tunnel to verified production loopback port; configure www redirect to apex preserving path/query; preserve mail DNS. Verify certificate, redirection and external routes. Only enable SEO_INDEXING=true after approval, rebuild (config hash changes), activate and verify robots/sitemap/canonicals/redirects. Search Console verify through authorized account, no ranking guarantees. Rollback DNS to saved web records if failed; never change MX/TXT unrelated records. Application rollback does not revert database schema or data. Restore configuration matching previous build via protected versioned copies if needed; review backward compatibility first.

## 10. Operational sequence

Run health-check.ps1 regularly; health result is liveness, not full readiness. Monitor MongoDB, task status, worker heartbeat in /admin/health, disk, CPU/RAM, application logs and external URL; add independent off-server monitoring. Use the separate production-backup.md procedure. Plan maintenance windows and restart test only after approval. UPS, redundant network and off-server encrypted backups reduce physical-server risk; tunnel cannot keep the site online when server/ISP/power fail. Suggested RPO 24h/RTO 4h subject to successful drill and business approval. Avoid adding Docker/Redis/Kubernetes for this server. Measure resource consumption with `Get-Process node,mongod,cloudflared` and performance counters before deciding upgrades.

Official references: https://nodejs.org/en/about/previous-releases ; https://github.com/nodejs/node/blob/v24.x/BUILDING.md ; https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2019 ; https://developers.cloudflare.com/tunnel/get-started/ ; https://developers.cloudflare.com/waf/ ; https://www.mongodb.com/docs/database-tools/mongodump/ ; https://www.mongodb.com/docs/database-tools/mongorestore/ .
