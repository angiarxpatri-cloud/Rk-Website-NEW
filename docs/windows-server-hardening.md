# Windows Server 2019 + Cloudflare hardening checklist (operator review)

Do not run disruptive commands on your shared HRMS/MongoDB server without authorization. All inspection commands below are read-only. Existing HRMS ports/data must stay unchanged. Use a separate RK staging database and service account. No changes were applied remotely.

```powershell
Get-ComputerInfo | Select-Object WindowsProductName, WindowsVersion, OsBuildNumber
Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10
Get-NetFirewallProfile | Select-Object Name, Enabled, DefaultInboundAction
Get-MpComputerStatus | Select-Object AntivirusEnabled, RealTimeProtectionEnabled, AntivirusSignatureLastUpdated
Get-NetTCPConnection -State Listen | Where-Object LocalPort -in 27017,3000,3389,5900 | Select-Object LocalAddress,LocalPort,OwningProcess
Get-CimInstance Win32_Service | Where-Object Name -in 'MongoDB','cloudflared' | Select-Object Name,State,StartName
Get-Volume | Select-Object DriveLetter,SizeRemaining,Size
```

1. Apply approved Windows updates and restart during maintenance. Keep Defender/approved EDR and firewall enabled. If Defender cmdlet absent, verify installed security product separately.
2. Use a dedicated restricted Windows service identity for Next.js and worker; no Administrator or LocalSystem for app if avoidable. Application code read/execute only; separate writable media and logs. Restrict `.env.local`, private assets, backups and logs to appropriate account, authorized administrators and SYSTEM. Review `icacls C:\RKLifeCare\PrivateMedia` (read-only). Do not copy generic ACL commands into shared folders without reviewing effective rights. Restrict parent directory and reparse-point changes; Node mode bits are not NTFS ACLs.
3. Use MongoDB authenticated loopback; dedicated least-privilege application user with readWrite on the RK database only. Verify from authorized shell with `mongosh` and interactive password; do not print URI/password. Confirm no access to HRMS database and no root privileges. Leave MongoDB configuration untouched unless explicitly approved. Never tunnel port 27017 or allow direct WAN access.
4. `npm start` binds loopback. Map approved hostname to `http://127.0.0.1:<RK_PORT>` with Cloudflare Tunnel; if another app uses 3000 choose a different port via `npm start -- -p 3100`. Configure public SITE_URL and ADMIN_ORIGIN to exactly the same HTTPS origin. Do not use a quick tunnel in production. Restrict external RDP/VNC through approved VPN or private access; never expose management ports directly. Do not trust client-supplied forwarding headers.
5. Configure Cloudflare Access for `/admin` and `/admin/*`, `/api/admin` and `/api/admin/*` with explicit authorized employee groups; keep public website and `/api/enquiry` accessible. Verify path coverage and deny unauthenticated access; application login remains required. Bypass shared cache for all admin/API/private routes and any response with session cookie; do not use Cache Everything for HTML. Validate WAF, request body limits and login throttling using isolated staging. Tunnel/basic CDN available on free offerings; Access, rate-limit/WAF rule quotas and advanced features depend on account plan, verify before purchasing. No live account changes made.
6. Set `CSP_MODE=report-only` first. In staging inspect DevTools CSP violations on every public/admin page, 3D and optional analytics. Only switch to enforce after resolving violations, rebuild and verify. Existing inline styles/scripts allowed, nonce CSP is a future task. Verify HTTPS HSTS and private no-store at origin and through tunnel.
7. Schedule the existing worker under restricted account with non-overlapping task executions. Use separate logs (never secrets), rotation/retention per company policy. Back up MongoDB and media in consistent snapshot; protect archives and maintain encrypted off-server copies. Restore to isolated `_restore` only; disable SMTP/worker delivery before restore test. Document and approve proposed RPO 24h / RTO 4h; actual restoration duration unmeasured.
8. On this shared server, initially keep database pool max 15 as existing configuration; monitor memory, disk and worker activity. Use distinct app/worker services and ports. No claims on actual throughput or memory.

## Release gate
Run `npm install` on internet-enabled staging, review resolved package versions and audit, commit lockfile (no secrets). Then use `npm ci`. Run unit/syntax/semantic type checks, add/verify project lint configuration, run staging database integration tests with RK_ENV=test and dedicated credentials, successful production build, local smoke and browser tests. Never enable production CMS/enquiry/indexing or replace the live site until all critical/high findings and legal/privacy checks are approved.
