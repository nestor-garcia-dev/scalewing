Status: implemented for the react-native 1.22.0 release.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: answers laid out as equal pills in a grid, the chosen
one filled, under a small capital label.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: SingleSelect's
chips wrap to their own widths and never fill (by design, so they cannot
read as buttons); its list variant is one row per answer. A page with
three questions needs compact, aligned answers.
FutMas use: F-031 boards X2–X5 (who plays, age, divisions, season, day,
season length as two-line tiles).
Existing surface this might already be: SingleSelect `chips` and `list`
(this is a third variant of the same control).
Workaround I almost used: rows of Buttons, which are not radios.
Proposed API: `variant="grid"`, `columns?: 2 | 3 | 4 | 5` (default 3),
`testID` (each pill `<testID>-<id>`). Rows are built with spacers so a
short last row keeps the cell width. Unchosen: outlined in `border`.
Chosen: filled with `primary`, words `onPrimary` at weight 700, and a
1.5-point `accent` edge, so the state reads without colour where the
fill is pale on a pale page (lime: 1.27:1); tested in every palette. An
item with `detail` is a two-line tile (76 points, `radius.md`, start
aligned). At an accessibility text size the columns halve, rounding up.
The label is an eyebrow (`LabeledControl labelTone="eyebrow"`). Pressed
pills dim. Radio semantics as the chips; pressing the chosen pill again
does nothing. The pill is a shared private `GridPill` so MultiSelect
can take the grid later.
