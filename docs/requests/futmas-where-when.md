# Options that can't be chosen, and a button inside a field

Status: implemented for the react-native 1.25.0 release.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: an item-level `disabled` on `SingleSelect` (every
variant), and a `trailingAction` on an outlined `Field`.
Problem: F-031-S08's Where and when page offers two season lengths as
tiles; one may be unplayable (too few game times, playoffs that need more
teams) and must show off with its reason while the other stays live. Only
the whole control could be disabled. The Where field on Your league needs a
"Use my location" button inside its box, as board X2 draws; a `Field`
had no slot for one.
FutMas use: F-031-S08 (Where and when, and Your league's location).
Proposed behaviour:

- `SingleSelectItem.disabled`: that option is dimmed, announced disabled,
  and its press does nothing; its `detail` still reads (a tile is named
  "5 weeks, Not enough game times"). The grid, list and chips all honour
  it, alongside the control's own `disabled`.
- `Field` `trailingAction` (`icon`, `label`, `onPress`, optional
  `disabled` and `testID`), outlined single-line only: a 44-point button
  at the box's end, named by `label`, with the input padded so typed text
  never runs under it. The field's `disabled` disables it too.
  Failure boundary: a disabled option can't be chosen by tap or by
  assistive technology; a trailing action on a search, title or multi-line
  field is a type error where the types can say so, and throws otherwise.
  Tests: an option disabled in each variant; the trailing action's target,
  name, padding, press and disabled state.
