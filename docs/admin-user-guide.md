# Admin user guide

1. Configure the isolated RK database, initialize the first administrator and seed using the deployment guide. Enable CMS only after seed succeeds.
2. Open `/admin/login`, sign in, then create a separate compliance reviewer account via Users. Never share accounts.
3. Choose a content module; search/filter loaded records; open a record or create a new draft. Save draft, submit, then have a different authorized reviewer approve sensitive content. A website administrator or super administrator publishes. The last published snapshot remains live until replaced. Archive removes the public snapshot; restore returns to draft. Slugs are immutable after creation.
4. Product category must be published before product publication. Existing published product dependencies prevent category archival. Source fields and claims must be verified by a human reviewer.
5. Media uploads accept JPEG/PNG/PDF up to 8 MB. Use the listed `/api/media/<id>` URL in an image field; public image delivery requires a published reference. PDFs are private downloads only. Do not upload confidential files intended for public use.
6. Enquiries and quotes have separate tables, assignment, status, follow-up, notes and CSV export. No automatic quote price or document sending.
7. Change password from Profile; sessions are revoked and sign-in is required again. Super administrator creation is bootstrap-only; existing super account cannot be disabled in the dashboard. Backup/restore is an operator task, not a browser shell.

This is a review-stage implementation. See admin-testing-report.md for incomplete features and mandatory verification.
