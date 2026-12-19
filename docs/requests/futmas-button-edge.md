# A clear edge for a page's main choices

Status: implemented for the tokens 1.14.1, react 2.22.1 and react-native 1.28.1 releases.

Scalewing request from FutMas.

Renderers: react, react-native
Missing surface: `Button edge="strong"`.
Problem: Three equal ways to sign in are outlined pills. The hairline nearly
disappears on a dark card, so they read as loose words.
FutMas use: F-022-S09, the sign-in screen and page (the owner's rule: 3:1 in
the dark).
Proposed behaviour:

- `edge` is `hairline` (default, nothing changes) or `strong`.
- `strong` moves the palette's hairline toward the text colour until it
  stands 3:1 from the page, the grouped canvas, and an outlined, filled or
  glass card (WCAG 1.4.11). A secondary a palette fills solid keeps its own
  edge. The colour is derived in `@scalewing/tokens` (`strongActionBorder`), never picked.
- It is for `secondary` and, on the web, `outline`.

Failure boundary: `strong` on a variant with no edge throws a `TypeError`; an
unknown edge a `RangeError`.
Accessibility: contrast tested for every palette in light and dark, on
all of those.
