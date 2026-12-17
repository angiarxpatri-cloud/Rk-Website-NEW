# Dynamic website implementation

Overall status: **PARTIAL**

Checkpoint before this pass: `0c22db6`.

The site already had a MongoDB CMS: products, categories, services, manufacturing, pages, about, homepage, blogs, quality, certifications, FAQs, testimonials, gallery, careers, global markets, navigation, SEO, company settings, media, enquiries, quotes, users, and an audit log. Publishing is draft, pending, approved, published, archived. This pass did not replace that system.

## Added

Authorized editors can set these fields on the existing homepage record. Empty values keep the current site.

- Section visibility for the film, quality band, science study, molecular viewer, global band, and published-record band. Insights and FAQ visibility were already present.
- Transition preset: curtain, fade, minimal, or instant. Instant and the lighter presets do not add a delay.
- Theme preset: brand or paper. Paper only lightens the page background and header. It does not recolor type.
- 3D scene mode: auto or static. Static keeps the scientific mark and does not mount the hero WebGL scene.

The public layout reads the published homepage and sets `data-theme`, `data-transition`, and `data-scene`. The hero field reads `data-scene`.

The dashboard now counts draft pages and media files when the signed-in role may view those modules, and lists the latest audit rows for a super administrator. Counts come from MongoDB. They are not invented.

## Not added

No drag-and-drop page builder, no free color picker, no custom GSAP or shader field, and no new database collection. Those would either duplicate the working editor or allow unsafe layout and script input.

`npx tsc --noEmit` exited 0. `npm test` finished with 312 passed, 0 failed.
