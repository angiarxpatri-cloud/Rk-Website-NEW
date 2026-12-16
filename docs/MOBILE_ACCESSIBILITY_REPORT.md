# Mobile accessibility report

The viewport still allows user zoom. `initialScale` is 1 and there is no `maximumScale` lock.

Menu: the close control receives focus, Escape dismisses the dialog, and focus returns to the button that opened it. Body scroll was `hidden` while the dialog was open.

At 390px, sampled buttons were at least 40px tall. The phone menu rows were already styled to 44–48px. Form controls are 16px, which avoids the browser zoom-on-focus behavior on iOS when a phone reports a wide width.

Contrast was not measured with an automated contrast tool. The homepage hero in the 390px screenshot uses light type on the dark film.

Status: **PARTIAL**.
