Status: implemented for the react-native 1.23.0 release.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: a team's round mark in a categorical colour, small enough
for a list cell (board X4b draws each new team's first letter on a hue).
Why the current mark cannot do this: `CrestMark` is always the `border`
grey at spacing step 6.
FutMas use: F-031-S07's team cells through `ItemGrid`'s `mark`.
Existing surface this might already be: the tokens' categorical scale
(`categoricalColorFor`, `onCategorical`).
Proposed API: the private `CrestMark` takes `tone` (a `CategoricalColor`)
and `size` (`md`, `sm` at spacing step 5). On a tone the initials are the
scale's white glyph, at 3:1 or more in both schemes; without one the mark
stays grey with text-coloured initials, so match cards do not change.
