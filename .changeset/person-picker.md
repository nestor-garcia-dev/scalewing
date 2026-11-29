---
'@scalewing/react': minor
---

New `PersonPicker` (with `PersonPickerProps`, `PersonPickerPerson`, `PersonPickerLabels`): people to choose from as large tiles, a `ListGroup` of `lg` tiles three across from `md` and one a row on a phone, each a button named by the person (or its `aria-label`) with an optional `tag`; `onChoose(id)`. From `searchFrom` people (13 by default) a search field narrows them to names starting with what was typed, ignoring capitals and accents, and the tiles scroll inside a named region four rows at a time; nobody left is a muted `role="status"` line. The first tile takes the focus on mount (`autoFocus`, default true). Every word comes from `labels` (`list`, `find`, `noMatch`). The pure filter is exported as `peopleStartingWith` with `comparableName`. No new classes, tokens or dependencies. Request: `docs/requests/teisoro-person-picker.md`.
