# One width for a card whose steps change in place

Status: implemented for the react 2.22.1 release.

Scalewing request from FutMas.

Renderer: react
Missing surface: `Article measure="form"`.
Problem: An `Article` is as wide as its words, so a sign-in card changes
width at each step.
FutMas use: F-022-S09, the website's sign-in page.
Proposed behaviour: `measure` is `reading` (default, nothing changes) or
`form`, 34rem or the width there is, whatever the card holds.
Failure boundary: an unknown measure throws a `RangeError`.
