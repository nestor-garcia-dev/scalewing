# Several answers as grid pills

Status: implemented for the react-native 1.27.0 release.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: `variant="grid"` on `MultiSelect`.
Problem: F-031-S13's Where and when page asks which days and fields the next
season plays on, beside questions answered with `SingleSelect`'s grid.
`MultiSelect` had only wrapping chips and rows, so one page showed two looks
for the same kind of question.
FutMas use: F-031-S13 (the days and fields of a playing time).
Proposed behaviour:

- `MultiSelect variant="grid"` with `columns` (2 to 5, default 3) and
  `testID`, drawn by the private grid `SingleSelect` uses: equal pills under
  an eyebrow label, words kept whole at the largest text sizes, and the
  chosen ones filled inside an accent edge.
- Each pill is a checkbox, and the grid is not a radiogroup. `onChange`
  gives every chosen id in item order, as the other variants do.
- Out of scope: an item-level `disabled`, which only `SingleSelect` has.

Failure boundary: none new; a disabled control disables every pill.
Tests: roles and states, the fill of each chosen pill, the order of the
value, the eyebrow label and disabled.
