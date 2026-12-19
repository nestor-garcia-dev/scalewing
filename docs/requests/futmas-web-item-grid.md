# Things to open, two to a row, on the web

Status: implemented for the react 2.20.0 release.

Scalewing request from FutMas.

Renderer: react
Missing surface: `ItemGrid`, the twin of native's.
Problem: a page that edits a list of teams needs each one to open its own
choices. `ListGroup` tiles are bordered panels one to a row on a phone with a
separate ••• button, and a grid `RadioGroup` is for answers.
FutMas use: F-031-S16, the Teams page of starting a league on the website.
Proposed behaviour:

- `label`, `items` (`id`, `label`, `accessibilityLabel`, `mark`),
  `actions(id)` and `onAction(id, name)`, as native's names; an action may be
  `destructive`. Native's `onPress` opens the consumer's action sheet; here
  the cell opens its menu, so there is none.
- The cell is a button across its column on the subtle fill, and shares the
  `ActionMenu`'s keyboard, Escape, dismissal and placement through one
  private part.
- A command that takes the focused cell away, at once or after a dialog that
  asked, moves the focus to the cell now in its place, or the last one. With none left, `onEmptied` places it. The
  grid never takes the focus from something that has it.
- One to a row where the grid itself is under about 20rem wide. A name takes
  two lines at most in its cell, and is whole at the top of the menu and to
  assistive technology.

Failure boundary: a blank `label` or item label, an item with no action, or
a mark of no letters or more than three, throws a `RangeError`.
