# Design system — cinematic layer on the approved brand

Date: 2026-12-16. Status: **PARTIAL**. The approved tokens remain authoritative. The cinematic file adds surfaces and type treatment without replacing `brand.css`.

## Brand colors that stay

Declared on `.rk-public` in `app/(public)/brand.css` and required by the existing test suite:

| Token | Value | Role |
|---|---|---|
| `--logo-green` | `#005f00` | Logo green |
| `--green` | `#075b16` | Primary action and rules |
| `--campaign` | `#0c251b` | Dark campaign field |
| `--forest` | `#102d23` | Deep green surface |
| `--ink` | `#14241c` | Body text on paper |
| `--cream` / `--paper` | `#f8faf5` / `#f3f7f2` | Light fields |
| `--font-body` | Inter, Segoe UI, Arial, sans-serif | UI and body |
| `--font-editorial` | Georgia, Times New Roman, serif | Editorial emphasis |
| `--type-section` | `clamp(2rem, 4.4vw, 4.5rem)` | Section titles |
| `--container-max` | `1430px` | Content width |
| `--motion-dialog` | `340ms` | Dialog timing |

Legacy `--navy` and `--blue` still alias forest and green. No external font files were added.

## Cinematic surfaces

Declared only in `app/(public)/cinematic.css`:

| Token | Value | Use |
|---|---|---|
| `--cinema-night` | `#07140f` | Portfolio band, footer, film, media hero |
| `--cinema-canopy` | `#10291d` | Reserved deep green |
| `--cinema-paper` | `#f4f7f1` | Introduction and interior field |
| `--cinema-mist` | `#e6efe4` | Reserved mist |
| `--cinema-ink` | `#10241a` | Dark-section ink |
| `--cinema-mute` | `#3e5c4a` | Reserved muted green |

Hero headline: `clamp(48px, 6.6vw, 108px)` on desktop, `clamp(42px, 11vw, 64px)` below 768px. Body copy on the hero is `#d7e8da`. Footer text, links, and the copyright line are `#e7f3ea` on `#07140f`.

Interaction: buttons and service rows transition only when `prefers-reduced-motion: no-preference`. Reduced motion removes those transitions. Existing reduced-motion rules in `brand.css` still force `transform: none` on button hover.

## Admin

`.rk-admin` accent is `#075b16`. The login panel, primary button, and sidebar use the night green. Admin animation was not added.

## Palette that was considered and set aside

Midnight navy `#071827`, deep ocean `#102D40`, scientific teal `#008C95`, and aqua `#36D8D0` were reviewed against the logo. They were not introduced. The live identity is forest green on glacier paper.
