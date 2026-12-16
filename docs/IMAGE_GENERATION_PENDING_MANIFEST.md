# Image generation pending

Date: 2026-12-16. Status: **BLOCKED** for new files. Image generation was available in the environment, and no new asset was written. A new public image must be converted, hashed, added to `docs/media-asset-manifest.json` and `RESERVED_AI_HASHES`, and kept out of facility or product evidence fields. That registration was not completed in this pass, so no file is claimed.

The prompts below are placement-specific briefs for a later generation pass. Each image must be captioned as a concept, never as a photograph of RK Life Care.

## 1. Homepage science study

- Placement: `/` science-study section, currently `/visuals/studio-glass.webp`.
- Brief: Three unbranded clear glass injection vials on a cool gray plane, soft north light, shallow depth, no logo, no drug name, no label text, no syringe needle in use. Landscape 16:10. Distinct from the existing ray-traced studio-glass study so the two homepage placements can diverge.
- Constraint: do not assign the bytes to a facility-evidence or product-evidence field.

## 2. Homepage scientific visualization poster

- Placement: `/` scientific-visualization fallback poster.
- Brief: A single unbranded glass vial in three-quarter view, pale green studio sweep, no amber vial, no carton, no text. This poster is the static fallback when 3D is closed. 4:3.
- Constraint: `CinematicHero` must keep a `studio-glass` visual key until the art-direction test is updated with the new file.

## 3. Manufacturing chapter panel

- Placement: a manufacturing interior section that currently repeats a conceptual still.
- Brief: Abstract stainless process piping and a clean corridor, no readable signage, no people, no company name. Cinematic 21:9 crop plus a 16:9 derivative. Caption must say the image is a concept, not the Jhajjar facility.

## 4. Quality laboratory field

- Placement: quality page hero or supporting panel.
- Brief: Empty glassware and a soft instrument silhouette on a white bench. No certificate seal, no ISO mark, no fake document, no readable screen.

## 5. Blog editorial plate

- Placement: one article card that still shares a family with another route.
- Brief: Abstract molecular lattice in forest green and paper white, no chemical formula, no drug identity. Square 1:1 and a 16:9 crop.

## 6. Global distribution concept

- Placement: only if a section still needs a non-map illustration.
- Brief: Soft paper parcels and glass vials on a table, no world map, no country pins, no shipping-route graphic. The interactive globe already carries location meaning and must not be replaced by this image.

Generation of items 1 and 2 is the only change that would clear `legacyReusedFamilies`. Do not empty that array by editing the audit JSON.
