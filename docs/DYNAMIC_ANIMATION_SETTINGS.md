# Dynamic animation settings

Status: **PARTIAL**

Motion mode was already `auto`, `light`, or `off`. Reduced motion still disables decorative motion in CSS.

This pass adds a transition preset on the homepage record:

| Preset | Behavior |
| --- | --- |
| curtain | Existing curtain. Default. |
| fade | Short opacity change. No curtain. |
| minimal | Shorter route animation. No curtain. |
| instant | No route animation and no curtain. |

Duration is not a free number, so an administrator cannot add a navigation delay. GSAP timelines are not editable as scripts. Card hover, magnetic buttons, and counters stay in code.
