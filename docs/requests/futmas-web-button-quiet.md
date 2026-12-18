# A quiet second choice, on the web

Status: implemented for the react 2.19.0 release.

Scalewing request from FutMas.

Renderer: react
Missing surface: `Button variant="quiet"`.
Problem: Native's `quiet` has no web twin. `ghost` is drawn in the accent
and reads as a link; `neutral` has a fill and competes with the action.
FutMas use: F-031-S16 and S17, starting a league on the website.
Proposed behaviour:

- Words in the text colour with no fill and no edge, and a quiet grey fill
  on hover. It counts as unfilled: it fades when disabled, and a badge
  inside keeps its colours.

Failure boundary: None new.
