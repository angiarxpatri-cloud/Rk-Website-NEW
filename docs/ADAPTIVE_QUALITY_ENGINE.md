# Adaptive quality

Status: PARTIAL

The live selector is `effectsTier` in `src/visualization/effects-tier.mjs`. It does not collect a device identifier.

| Condition | Tier |
| --- | --- |
| Reduced motion, or CMS motion mode `off` | `off` |
| Motion mode `light`, save-data, coarse pointer, width under 1051, or 2 or fewer cores | `light` |
| Fewer than 8 cores, or width under 1440 | `balanced` |
| Otherwise | `high` |

`high` is the premium desktop path: hero WebGL when the hero’s own width check also passes, fluid still, and the existing shader work. `light` and `off` keep content and skip those effects. There is no separate ultra profile and no runtime frame-time governor that switches tiers mid-session. Rapid tier flapping was not added.

Frame pacing was not measured. 60 FPS is not claimed.
