# Module 07 — Product data verification report

Review date: 15 December 2026. Scope: authorized public listing pages and selected detail-page samples, versus the Module 06 static source records. No database credentials were supplied; the current live MongoDB records were NOT compared or modified. A source listing is not independent evidence of regulatory approval, availability, species, clinical use or an approved pharmaceutical label.

## Source references
- Human catalog: https://rklifecare.com/human-dry-injection (19 displayed listings).
- Veterinary catalog: https://rklifecare.com/veterinary-dry-injections (15 displayed listings).
- Sample details: https://rklifecare.com/product/cefuroxime-sodium-for-injection-500mg ; https://rklifecare.com/product/ceftriaxone-sodium-tazobactam-sodium-for-injection-281-5mg ; https://rklifecare.com/product/ceftriaxone-sodium-and-tazobactam-sodium-for-injection-2252mg ; https://rklifecare.com/product/cefazolin-for-injection-l000mg .

## Comparison and migration decision
34/34 source listing titles match baseline names in their displayed category; 34 distinct slugs, 19 human and 15 veterinary. No missing category-listing records identified. 33 baseline records have a listed strength; one ambiguous Cefazolin title is retained exactly as published. 0 records have a populated approved image reference. The source pages contain image references, but their images and label identity were not independently authenticated or downloaded here. The detail sample for Cefazolin has a title with lowercase `l000mg` and body text `1000mg`; do not silently change the listing or infer a label. Some source product descriptions include clinical/marketing statements and species-ambiguous language, including in the veterinary catalog; do not treat those as approved prescribing information. One sampled source detail publishes a component breakdown for the 281.5mg combination; it is flagged for company QA review before populating a product composition field. No new pharmaceutical fields inferred and no clinical claims copied. Full per-product label/composition/packaging verification remains open. No migration was needed for missing listing titles; no production records were updated. Retain the original slugs and source URLs.

## Per-record listing comparison

| # | Source listing name | Category | Baseline strength field | Title comparison |
|---:|---|---|---|---|
| 1 | Cefuroxime Sodium for Injection 500mg | human | 500mg | Matches source listing |
| 2 | Cefuroxime Sodium for Injection 250mg | human | 250mg | Matches source listing |
| 3 | Cefuroxime Sodium for Injection 1500mg | human | 1500mg | Matches source listing |
| 4 | Cefuroxime Sodium for Injection 1000mg | human | 1000mg | Matches source listing |
| 5 | Ceftriaxone Sodium for Injection 125mg | human | 125mg | Matches source listing |
| 6 | Ceftriaxone Sodium & Tazobactam Sodium for Injection 281.5mg | human | 281.5mg | Matches source listing |
| 7 | Ceftriaxone Sodium and Sulbactam Sodium for Injection 1500mg | human | 1500mg | Matches source listing |
| 8 | Ceftriaxone Sodium and Sulbactam Sodium for Injection 750mg | human | 750mg | Matches source listing |
| 9 | Ceftriaxone Sodium and Sulbactam Sodium for Injection 187.5mg | human | 187.5mg | Matches source listing |
| 10 | Ceftiofur Sodium For Injection 500mg | human | 500mg | Matches source listing |
| 11 | Ceftazidime Pentahydrate for Injection 1000mg | human | 1000mg | Matches source listing |
| 12 | Cefpirome Sulphate & Sulbactam for Injection 750mg | human | 750mg | Matches source listing |
| 13 | Cefotaxime Sodium for injection 1000mg | human | 1000mg | Matches source listing |
| 14 | Cefotaxime Sodium for injection 500mg | human | 500mg | Matches source listing |
| 15 | Cefoperazone Sodium for Injection 1000mg | human | 1000mg | Matches source listing |
| 16 | Cefepime Hydrochloride and Tazobactam Sodium for Injection 1125mg | human | 1125mg | Matches source listing |
| 17 | Cefepime Hydrochloride and Tazobactam Sodium for Injection 281.25mg | human | 281.25mg | Matches source listing |
| 18 | Cefepime Hydrochloride and Sulbactam Sodium For Injection USP 1500mg | human | 1500mg | Matches source listing |
| 19 | Cefazolin for Injection 500mg | human | 500mg | Matches source listing |
| 20 | Cefpirome Sulphate & Sulbacatam for injection 750mg | veterinary | 750mg | Matches source listing |
| 21 | Ceftriaxone Sodium for Injection 4000mg | veterinary | 4000mg | Matches source listing |
| 22 | Ceftriaxone Sodium for Injection 3000mg | veterinary | 3000mg | Matches source listing |
| 23 | Ceftriaxone Sodium for Injection 1000mg | veterinary | 1000mg | Matches source listing |
| 24 | Ceftriaxone Sodium and Tazobactam Sodium for Injection 2252mg | veterinary | 2252mg | Matches source listing |
| 25 | Ceftriaxone Sodium and Tazobactam Sodium for Injection 1125mg | veterinary | 1125mg | Matches source listing |
| 26 | Ceftriaxone Sodium and Tazobactam Sodium for Injection 562.5mg | veterinary | 562.5mg | Matches source listing |
| 27 | Ceftiofur Sodium For Injection 1000mg | veterinary | 1000mg | Matches source listing |
| 28 | Ceftazidime Pentahydrate for injection 2000mg | veterinary | 2000mg | Matches source listing |
| 29 | Ceftazidime Pentahydrate and Tazobacatam for injection 1125mg | veterinary | 1125mg | Matches source listing |
| 30 | Cefpirome Sulphate and Sulbacatam for injection 1500mg | veterinary | 1500mg | Matches source listing |
| 31 | Cefotaxime Sodium & sulbactam for injection 1500mg | veterinary | 1500mg | Matches source listing |
| 32 | Cefoperazone Sodium and Sulbactam Sodium for Injection 3000mg | veterinary | 3000mg | Matches source listing |
| 33 | Cefoperazone Sodium and Sulbactam Sodium for Injection 1500mg | veterinary | 1500mg | Matches source listing |
| 34 | Cefazolin for Injection l000mg | veterinary | Not recorded — ambiguous source title | Matches source listing |

## Review required before further migration
- Obtain approved product labels, photos, formulation specifications, packaging documents, regulatory status and approved species/use from the company's quality/regulatory team.
- Resolve spelling/strength ambiguity (including `l000mg`, source spellings `Sulbacatam` and `Tazobacatam`, and unusual published strengths) using approved records, without changing existing slugs unless an approved redirect plan exists.
- Review source imagery identity, licensing and actual product correspondence. No AI artwork may be classified as product evidence.
- No authorized downloadable brochure was verified. No fictional approved catalogue created. Existing authorized CSV export retained; bulk import with preview and controlled writes not implemented.
