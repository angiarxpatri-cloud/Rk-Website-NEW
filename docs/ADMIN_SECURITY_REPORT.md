# Admin security

Status: **PARTIAL**

Existing controls left in place: session checks, server-side `allowed()`, origin checks on uploads, upload type and size limits, certificate downloads gated by publication, enquiry validation, and audit writes on content changes.

New homepage values are enums. `javascript:`, script tags, and raw colors fail `heroIssue` before save. There is no field that accepts GSAP, HTML, or shader source.

This pass did not add a new authentication method, and it did not run a penetration test. Secrets were not printed.
