---
'@scalewing/react': minor
---

`EmptyState` takes `steps` (opt-in, `readonly string[]`): numbered steps under its line and before its actions, such as how to set something up. They are an ordered list (`sw-empty-state-steps`) in the text colour, centred as a block at most the reading width but read from its start edge, so the numbers line up in the margin (tabular figures; on the right in right-to-left text). The hanging-list rules are now shared with `MarkdownView`'s lists, whose CSS is unchanged. An empty array draws no list; a blank step throws a `RangeError`. Request: `docs/requests/teisoro-empty-state-steps.md`.

`ListRow` fixes for rows with a `note`, facts or cells, and for plain lists:

- The top line lays out as a row without a note's: the `tag` and value stay beside the title however long the detail (a long detail used to push the tag under the title).
- The row's `action` stays on that top line, centred where a row without a note would have it, instead of on the whole row with its note (where `:has()` is supported).
- The note is the row's text (the label size at the body weight), never larger than the title; a `Text` inside it takes that size and keeps its colour, so a muted note still reads muted, in compact density too. `DataTable rowNote` on a phone follows.
- **A change to a documented look:** `ListGroup variant="plain"` no longer draws a hairline above its first row, only between rows (the card's edge or heading is above it). This reaches every plain list, including `DataTable inCard`'s rows on a phone, which are a plain `ListGroup`. There is no prop to restore the old hairline; a consumer that wants a line between a heading and the list draws a `Separator` above it.

No new tokens or dependencies. Request: `docs/requests/teisoro-list-row-noted-line.md`.
