# A round mark, on the web

Status: implemented for the react 2.20.0 release.

Scalewing request from FutMas.

Renderer: react
Missing surface: `GlyphTile shape="round"`.
Problem: a team's mark is a circle in the app (`CrestMark`). `GlyphTile` has
the hues, the letters and their contrast, but only as a rounded square.
FutMas use: F-031-S16, inside `ItemGrid`.
Proposed behaviour: `shape` is `square` (default, unchanged) or `round`. Hues,
sizes, letters and forced colours are the same for both.

Failure boundary: an unknown shape throws a `RangeError`.
