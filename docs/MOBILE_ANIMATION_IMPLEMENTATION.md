# Mobile animation implementation

Lenis is created only when the viewport is at least 1051px wide, the pointer is fine, and the user has not asked for reduced motion. Phones and tablets keep native scrolling. That gate was not changed.

Page entry tweens in `CinematicShell` stay inside the same desktop, non-light branch. They do not run on a 390px phone.

The route curtain is the existing one. No second transition system was added.

The new landscape rule only removes the full-height hero when the screen is under 1051px wide and under 520px tall. It does not pin or trap scroll.

Status: **PARTIAL**. Mobile motion was left on the existing native-scroll path. It was not given a new GSAP timeline.
