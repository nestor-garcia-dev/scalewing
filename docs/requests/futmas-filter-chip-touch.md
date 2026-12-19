# A short filter chip as wide as a touch needs

Status: implemented for the react 2.27.1 release.

Scalewing request from FutMas.

Renderers: react
Missing surface: none; a defect in `FilterChips`.
Problem: on a touch screen a chip is 44 px tall, but as narrow as its words.
"Fri" is 43 px wide, and FutMas's touch target test fails on it.
FutMas use: F-031-S19, the days of a playing time.
Proposed behaviour: on a coarse pointer a chip is at least 44 px wide, its
label centred. Nothing changes for a mouse.
Accessibility: WCAG 2.5.5.
