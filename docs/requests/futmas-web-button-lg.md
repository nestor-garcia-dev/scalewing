# A page's one large action, on the web

Status: implemented for the react 2.19.0 release.

Scalewing request from FutMas.

Renderer: react
Missing surface: `Button size="lg"` (and `ButtonLink`).
Problem: Native has `FloatingAction size="lg"`; the web Button stops at
`md`.
FutMas use: F-031-S16 and S17, starting a league on the website.
Proposed behaviour:

- The `lg` control (56 px, 48 compact) in `actionLg` type. `webButtonSizes`
  is the web's own list; the shared `buttonSizes` is unchanged.
- A primary one carries native's soft glow of its own fill. It is the one
  shadow on a Button, limited to a page's single action so it reads as
  lifted; disabled and pressed ones have none.

Failure boundary: An unknown size on `ButtonLink` throws a `RangeError`, as
before.
