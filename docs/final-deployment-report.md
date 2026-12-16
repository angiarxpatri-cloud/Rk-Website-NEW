# V9 final deployment audit — NOT APPROVED

Baseline V8 archive extracted; original application code/content retained. Version 0.9.0 adds deployment configuration, scripts and 11 pure configuration tests. Standard Next start + Windows Task Scheduler chosen. No server connection, Windows PowerShell runtime, live deployment, DNS or DB writes were available/performed.

| Component | Result | Status | Action |
|---|---|---|---|
| Original content | SHA256 11d34866a4dd643685a75af01028e91ccadbb9a8395c259a3151c87945dd3ebc | PASS | preserve |
| Regression | 91 passed, 0 failed, 0 skipped | PASS | repeat on Windows |
| TS syntax | 65 files, 0 parse errors | PASS | semantic check separate |
| npm registry | EAI_AGAIN from npm ping | FAIL | internet-enabled build machine |
| Clean install | EUSAGE: missing lockfile | FAIL | generate/review lockfile |
| npm audit | ENOLOCK | FAIL | audit resolved deps |
| Production build | next not found | FAIL | install, lint, typecheck, build |
| Windows scripts | created, no PowerShell executable in container | NOT TESTED | run WhatIf and validate on staging |
| Windows OS, RAM, SSD, firewall, Node, port, IIS, tunnel | prior user-reported only | NOT TESTED | server-audit.ps1 |
| Database authentication, migration, indexes, admin | isolated config/guards, no runtime | CONFIGURATION REQUIRED | staging first |
| Persistent storage & ACLs | templates and checks | CONFIGURATION REQUIRED | create and inspect ACLs |
| Tasks & restart | task scripts; no actual registration | NOT TESTED | verify startup/worker stop/restart |
| Cloudflare / HTTPS / DNS | design only | APPROVAL REQUIRED | verify existing route, preserve mail DNS |
| SMTP | existing code, disabled templates | CONFIGURATION REQUIRED | safe test recipients |
| WhatsApp | not implemented | PARTIAL | official integration later |
| DB/media backup | scripts and hashes; no execution | NOT TESTED | restore drill, consistency approval |
| Retention | preview only | PARTIAL | approved cleanup/off-server copy |
| Monitoring | local liveness/resources/task status; no alert delivery | PARTIAL | external monitor and real service checks |
| SEO | noindex staging configuration | NOT TESTED | check real HTML/headers/sitemap |
| Production acceptance | V8 runtime/security/content blockers remain | FAIL | do not cut over |

The source-level tests are not Windows, MongoDB or browser integration tests. Required unresolved items include dependency supply chain audit, actual build, authorization testing, CMS/public/CRM/quote workflows, original content and legal approval, recovery/MFA, scheduled publication, full media support, WhatsApp and actual performance measurements. No Windows restart, service changes, public exposure, DNS edits or DB mutations were performed. See windows-server-deployment.md and production-backup.md for exact operator procedures. Automatic activation only checks liveness; full manual QA and external verification remain necessary. No automatic destructive rollback or retention deletion. Separate build marker uses hash of private env file; protect it. PowerShell wrappers require staging validation (including task registration, child process termination, log retention and scheduled trigger behavior) before operational use.
