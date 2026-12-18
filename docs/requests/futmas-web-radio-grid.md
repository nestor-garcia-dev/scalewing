# Short answers as a grid of pills, on the web

Status: implemented for the react 2.19.0 release.

Scalewing request from FutMas.

Renderer: react
Missing surface: `RadioGroup variant="grid"` with `columns`.
Problem: Native's `SingleSelect` grid has no web twin. `FilterChips` wraps
at its words' widths and fills with the accent; `RadioGroup` is a list of
rows.
FutMas use: F-031-S16 and S17, starting a league on the website.
Proposed behaviour:

- Equal cells, 2 to 7 a row (native has 2 to 5; a wide window fits more),
  under an eyebrow legend. The same native radios, so arrow keys, names,
  errors and `required` are unchanged.
- The chosen cell has the primary fill, an accent edge and heavier words.
  An option with a `description` is a two-line tile.
- The group's own width decides the columns (a container query), so words
  stay whole on a phone and at 320 px.
- Focus is the ring, since a filled cell would cover the row's tint.
  Forced colours draw the chosen cell in Highlight.

Failure boundary: `columns` without the grid, or `density`,
`descriptionLayout` or an option `icon` with it, throws a `TypeError`; an
unknown variant or column count a `RangeError`.
