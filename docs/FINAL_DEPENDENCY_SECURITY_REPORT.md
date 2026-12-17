# Dependency security

Date: 2026-12-16. Status: **PARTIAL**.

Command: `npm audit --json` in this repository. Result: 1 critical, 3 high, 10 moderate, 14 total. `npm audit fix --force` was not run. No non-major fix is offered for these advisories.

| Package | Installed | Vulnerable range | Fix offered | Direct | Where it runs | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| mongodb | 6.22.0 | `>=3.3.3 <7.8.0` (SRV redirect, critical) and `>=6.7.0 <7.9.0` (OIDC host check, moderate) | 7.10.0, major | Yes | Only when `MONGODB_URI` is set. It is unset. The app does not use OIDC. | Not upgraded. A major driver upgrade needs a migration check, and an earlier install attempt was blocked because the resolver treated 7.10.0 as an unusual version. `npm view` does list 7.10.0. |
| nodemailer | 7.0.13 | Several issues through `<=10.1.3`. Highest is address-parser denial of service, high. | 10.6.7, major | Yes | SMTP is disabled. No message is sent. | Not upgraded. Live exposure is none until `SMTP_ENABLED=true`. |
| zod | 3.25.76 | `<4.6.6`, memory use on oversized collections, high | 4.6.7, major | Yes | Enquiry and CMS validation. | Not upgraded. Zod 4 changes the API. Body size limits already bound declared request sizes. |
| postcss | 8.4.31 inside `next@15.5.31` | `<=8.5.22`, including source-map file read, high | Next 16.5.2, major | Transitive through Next | Build-time CSS parsing, not a public CSS upload endpoint. The project’s own Tailwind postcss is 8.5.35 and is not the vulnerable copy. | Not upgraded. Next 16 is a framework migration. |
| cheerio, css-what | cheerio 1.2.0 | css-what `<8.1.0`, moderate selector and stack issues | The audit’s fix is cheerio 0.22.0, a downgrade | cheerio is direct | Server HTML parsing in tooling and content paths. | Not downgraded. |
| eslint, glob, rimraf | eslint 8.57.1 | glob `<=14.0.5` and the eslint cache chain, moderate | eslint 10.17.0, major | eslint is a devDependency | Lint only. | Not upgraded. `eslint-config-next@15.5.31` is paired with ESLint 8. |

Application exposure today is limited: the database client is not connected, SMTP is off, and the vulnerable PostCSS copy is Next’s build dependency. That is mitigation, not a patch. The critical MongoDB SRV issue matters as soon as a `mongodb+srv://` URI is configured. Upgrade mongodb to 7.10.0 or later, nodemailer to 10.6.7 or later, and zod through a 4.x migration before connecting those services. Re-run `npm test` and `npm run build` after any of those upgrades.

Nothing in this pass was exploited. No advisory was suppressed in `package.json`.
