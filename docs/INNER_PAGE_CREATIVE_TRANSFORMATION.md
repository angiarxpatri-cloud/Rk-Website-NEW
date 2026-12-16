# Inner-page creative transformation

Checkpoint before these edits: `c08eaf5`.

The public site already had separate story components for about, products, manufacturing, services, quality, global presence, gallery, editorial, and contact. This pass did not replace those compositions with a homepage clone and did not add a WebGL canvas to every route.

What changed:

- Search (`/search`) uses a larger editorial heading. Computed size was 112px at 1440px wide and 54.6px at 390px wide.
- Product listings keep the existing product template. The sampled listing `/product/cefazolin-for-injection-500mg` used a 63.36px heading at 1440px wide.
- Certifications use a warm paper hero (`#f6f1e8`). Quality Control stays on a light green field. Quality Assurance stays on the existing dark green field so its light type remains readable.
- Article pages show a 2px reading bar. On `/blog/leading-dry-injection-manufacturer-and-exporter`, after 1.5s at the top of a 1440px desktop viewport, the bar was visible and its horizontal scale was 0.1369.
- The missing-page screen uses the existing scientific orbital mark, a dark field, and links home and to products. Outline-button text computed as `rgb(244, 250, 242)` on the dark field.
- Desktop motion, when the existing full-motion gate is on, enters each page type on a different axis. The global route curtain is unchanged.

Overall status: **PARTIAL**. The distinct page systems were already present and still render. This pass separated the surfaces that still looked alike and replaced the generic missing page. It did not art-direct every service, capability, or product URL as a new scene.

Careers: **NOT IMPLEMENTED**. `publicRoutes` adds `/careers` only when published vacancies exist, and the published path tests exclude it. No vacancies were invented.
