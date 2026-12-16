# Cinematic homepage transformation

Date: 2026-12-16. Local server `http://127.0.0.1:3040`. Not deployed.

Recovery checkpoint before the composition edits: `12a466a`.

## What changed

The homepage order is now a single narrative, with the constraints the tests already enforce. The conceptual vial stays before the company introduction. After that, the page runs introduction, campaign art, product categories and the published catalog, manufacturing, the corporate film, quality and credentials, services, the abstract science studies, the globe, the published counts, insights, questions, and the closing enquiry.

`app/(public)/homepage-composition.css` is the composition layer. It does not add another animation engine.

- The introduction is only the story and the concept still. The counts moved to their own band.
- The vial band is dark, so it no longer repeats the paper introduction.
- Manufacturing chapters keep a sticky visual on wide screens and stack on small screens. JavaScript pinning was not added.
- The capability index no longer draws its line over the labels. On narrow screens the four links wrap.
- Statistics are large numerals, 34 published listings, 2 categories, 5 services, and India. The note still says these are website records, not capacity.
- Services keep one editorial row per published service. The first title is larger.
- The globe section uses a larger headline. No route lines were added.

Motion already owned by `CinematicShell` now also eases the introduction heading, the category panels, and the service rows. Those tweens use `immediateRender: false`, so the text is present before the scroll trigger. They do not run in light mode, reduced motion, or on a coarse pointer.

## Scores from the frames that were inspected

These are qualitative scores from the Edge screenshots in `docs/screenshots/homepage-transformation/`. They are not awards and they are not measured quality indexes.

| Section | Score | What the frame showed |
| --- | --- | --- |
| Hero | 8 | Large headline, company film, small orbital study, two actions. The 3D inset does not cover the type. |
| Introduction | 8 | Asymmetric still and the published Delhi / Jhajjar sentence. The count grid is no longer under it. |
| Scientific vial | 8 | Dark band, unbranded vials, caption that it is not a product specification. 3D stays opt-in. |
| Manufacturing | 8 | Two-column chapters on desktop. Mobile stacks the capability, the caption, and the link. |
| Product categories | 8 | Dark field, human and veterinary panels with different artwork. |
| Services | 8 | Five published services in one ledger, not a card grid. |
| Published counts | 8 | 34, 2, 5, and India, with the capacity disclaimer. |
| Global presence | 8 | Large headline, earth poster, Explore 3D, and the line that no shipping routes are asserted. |
| Quality, film, insights, footer, closing enquiry | 7 | Markup and the existing players remain. This pass did not isolate a new frame for each of them. |

A dated company timeline was not added. The about source has no verified year-by-year history.

Unit tests after the edit: 297 passed, 0 failed.
