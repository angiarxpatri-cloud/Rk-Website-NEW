# Master production readiness report

Date: 2026-12-16.

The site builds, starts, and serves the public pages that were checked. It is not ready for a public production launch.

## Ready on this machine

- Node v26.13.1, npm 11.20.0, Next.js 15.5.31
- `npm test`: 291 passed, 0 failed
- `npm run build`: exit 0, with unused-variable and `<img>` warnings
- `npm run start -- -p 3010`: Ready
- Git checkpoint `d95fa72` on `recovery/pre-master-completion` before these edits. Current branch `work/master-completion`. The completion edits are uncommitted
- Corporate film checksum unchanged
- Logged-out admin routes redirect to `/admin/login`
- Security headers present, CSP report-only, indexing off
- Gallery, newsletter fail-closed API, and design-system tokens are in the production bundle that was restarted after the last CSS change
- Mobile Lighthouse on `/`: Accessibility 96, Best Practices 100

## Not ready

| Gate | Status | Why |
| --- | --- | --- |
| Public launch | BLOCKED | Indexing is off by policy. Do not deploy until that decision is explicit |
| MongoDB | BLOCKED | `/api/ready` is unavailable. No CRUD |
| Admin CMS | BLOCKED | Login states that CMS is disabled |
| Enquiry email | BLOCKED | SMTP disabled, no credentials, no message sent |
| WhatsApp | BLOCKED | No provider call |
| Newsletter storage | BLOCKED | POST returns 503 and stores nothing |
| Scheduled articles | BLOCKED | Worker function is unit-tested only |
| Image uniqueness | PARTIAL | One generated family added. `/visuals/studio-glass.webp` is still used by two homepage sections |
| WebGL | PARTIAL | No canvas in the automated homepage session |
| Lighthouse performance | FAILED | 80, target 90. LCP 3.1 s, TBT 550 ms |
| Lighthouse SEO | FAILED | 58, because indexing is off and the homepage response had no meta description in the audit |
| INP | BLOCKED | Event timing buffer empty |
| npm audit | PARTIAL | 1 critical, 3 high, 10 moderate. Not force-fixed |
| Physical devices, Firefox, Safari | NOT STARTED | Only Chromium emulation and one headless Chrome Lighthouse run |
| Modules 19–25 | NOT STARTED | No requirements were provided |

## Decision

Use this build for local review. Do not treat it as production-approved. The next external dependencies are an isolated MongoDB, SMTP credentials if email must send, a WhatsApp provider if that channel is required, and a decision to enable indexing only on the real HTTPS host.

## Second-pass update

A later mobile Lighthouse run scored Performance 92 and Accessibility 100. LCP was 2.8 s, which is still above 2.5 s. SEO stayed 58. Database, mail, WhatsApp, and live admin workflows are still blocked. The acceptance decision is unchanged. See `docs/FINAL_PRODUCTION_ACCEPTANCE_REPORT.md`.
