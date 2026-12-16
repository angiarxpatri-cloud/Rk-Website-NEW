# Mobile Three.js optimization

At 320px and 390px, the nine sampled public pages reported `canvas` count 0. The homepage hero study still starts only at 1180px wide, and only when motion and WebGL are allowed. The phone shows the film poster and the “Explore interactive 3D” link instead of a live canvas.

The globe, vial, and industrial viewers remain opt-in. Their existing DPR and offscreen rules were not rewritten in this pass. No new mobile shader was added.

Status: **PARTIAL**. Small screens already avoid a hero canvas. Touch rotation of the globe was not retested here.
