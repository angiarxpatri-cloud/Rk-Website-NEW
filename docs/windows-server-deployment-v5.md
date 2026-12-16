# RK Life Care V5 — Windows Server 2019

## 1. Test instance only
Extract to a separate folder; do not overwrite V4. Node.js 22+ and existing MongoDB server required. Check `node -v`, `npm -v`, `Get-Service MongoDB`. Do not change HRMS server configuration. Create `rklifecare_test` with separate readWrite account (see mongodb-configuration.md). Ensure internet access for npm dependencies. From project folder:

```powershell
npm install
Copy-Item .env.example .env.local
```

Set RK_ENV=development, SITE_URL=http://localhost:3000, ADMIN_ORIGIN=http://localhost:3000, MONGODB_DB=rklifecare_test, MONGODB_URI to dedicated test user, CMS_MEDIA_DIR to ACL-restricted absolute path outside project, CMS_ENABLED=false initially, ENQUIRY_ENABLED=false, SMTP_ENABLED=false. Verify config and indexes:

```powershell
npm run backend:check
npm run backend:indexes
$env:RK_ADMIN_EMAIL = Read-Host 'Admin email'
$pw = Read-Host 'Admin password (14-72 bytes)' -AsSecureString
$env:RK_ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('', $pw).Password
npm run cms:init
Remove-Item Env:RK_ADMIN_PASSWORD
Remove-Item Env:RK_ADMIN_EMAIL
npm run cms:seed
```

After verified backup (or verified empty test database snapshot), explicitly apply seed: `npm run cms:seed -- --apply --backup-confirmed`. Set CMS_ENABLED=true in .env.local, then `npm run dev`. Browse localhost:3000/admin/login. Test content approval/publication, then enable enquiries. Add second authorized website admin for quotation approval. Do not use real customer data.

## 2. Verification
`npm test`, `npm run check:syntax`, `npm run typecheck`, `npm run build`. For integration, change test environment to RK_ENV=test, populate MONGODB_TEST_URI, keep _test DB name; `npm run backend:integration`. Restore prior dev configuration afterward. No test messages until SMTP test recipient configured. Follow integration-testing-report.md for unverified areas; run complete E2E and security review first. Do not publish a failed build.

## 3. Production (only after testing and approval)
Use a separate `rklifecare_production` DB (or existing RK-only legacy `rk_lifecare`), separate credentials and storage, restricted service account, HTTPS site origin. `.env.local`: RK_ENV=production, real SITE_URL/ADMIN_ORIGIN, dedicated production Mongo URI/DB. Set `$env:NODE_ENV='production'` for production CLI initialization/seed/index/worker commands. Next build/start use production mode. Keep live site unchanged until rollback and restore drill done. Run `npm run build`; `npm start -- -p 3000` binds loopback via existing start script (choose unused port to avoid existing apps). Use separate Cloudflare Tunnel hostname mapped to `http://127.0.0.1:3000` or your chosen unused port; do not expose MongoDB or admin origin directly. Secure admin access additionally via Cloudflare Access where appropriate; validate session and origin behavior. Worker: see background-jobs.md. Configure SMTP test override only in nonproduction; require separate explicit approval for real sends. Backup DB and media separately, verify restoration to test. No server-side actions have been executed for you.
