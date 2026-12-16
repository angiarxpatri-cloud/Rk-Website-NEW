# Inner-page remaining blockers

| Item | Status | Evidence |
| --- | --- | --- |
| Missing URL HTTP status | PARTIAL | `GET /this-page-does-not-exist` on the dev server returned `HTTP/1.1 200 OK` while the not-found screen rendered. `notFound()` is still called for unknown slugs. Production status was not measured. |
| Careers | NOT IMPLEMENTED | No published careers route. No vacancies were added. |
| Per-page WebGL | NOT IMPLEMENTED | Existing opt-in vial, industrial study, and globe were left in place. |
| New generated artwork | NOT IMPLEMENTED | Pending image briefs remain unresolved. |
| Entrance frame comparison | NOT IMPLEMENTED | Reading-bar scale was measured. Heading tweens were not frame-compared. |
| Firefox and WebKit | BLOCKED | Those browsers are not installed here. |
| Physical devices, 2560px, production Lighthouse | NOT IMPLEMENTED | Not run this pass. |
| Dev hydration overlay | PARTIAL | “1 Issue” on most sampled pages and “2 Issues” on `/search`. Pages still rendered. |
| MongoDB, SMTP, WhatsApp, admin CMS, public deploy | BLOCKED | Out of scope. Nothing was deployed. |

No company facts, products, certificates, markets, or job listings were invented.
