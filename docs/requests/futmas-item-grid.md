Status: implemented for the react-native 1.23.0 release.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: a grid of things to open, two to a row: a round mark and
a name on a quiet fill, each a button (board X4b, a new season's teams).
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a consumer
would hand-write the cell's fill, radius, padding and pressed state,
which FutMas's rules forbid, and the grid pills (`SingleSelect` grid) are
radio choices, not buttons that open something.
FutMas use: F-031-S07, the start-a-league Teams page: up to 100 teams in a
division, each opening the native action sheet (Move, Rename, Remove).
Existing surface this might already be: `SingleSelect variant="grid"`
(choices), `ListGroup` (full-width rows), `SummaryGrid` (figures).
Workaround I almost used: a FutMas `TeamGrid` with its own styles.
Proposed API: `ItemGrid` with `items` (`id`, `label`, optional
`accessibilityLabel`, optional `mark { initials, tone }` drawn as the
crest mark, small, with a categorical tone), `onPress(id)`, optional
`actions(id)` and `onAction(id, name)` for named accessibility actions,
and `testID` (cells `<testID>-<id>`).
Behavior and failure boundary: two columns, one at an accessibility text
size, where labels also lose their two-line cap; a short last row keeps
the cells' width; cells are memoised by what they show, so a long list
re-renders only what changed, even when the consumer rebuilds `items`,
as long as `actions` and the handlers stay stable.
