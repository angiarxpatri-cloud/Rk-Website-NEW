# Inner-page visual regression

`npx tsc --noEmit` completed with exit 0. `npm test` completed with 297 passed and 0 failed.

A light background was tried on the Quality Assurance hero and removed in the same session. The light type on that hero is written for the dark field. The after desktop frame shows the dark hero again.

The article hero was briefly given a light background and that rule was removed before the final screenshots, because the article heading is white.

Checked after the final CSS:

- Sampled public routes returned HTTP 200.
- Catalog search on `/search` still showed “74 results · Showing 10” and the category filters.
- Product, article, contact, and certificate routes still rendered their existing content.
- The missing-page outline link computed as `rgb(244, 250, 242)` with border `rgb(158, 212, 174)`.

The Next.js dev overlay still reported issues. That is the existing hydration warning, not a new layout.

Status: **PARTIAL**.
