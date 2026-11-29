---
'@scalewing/react-native': minor
---

New `SummaryCard` and `SummaryGrid`: figures that open their lists, like the
cards in a health app's summary. A card shows a consumer `icon` and `label`
in a `tone` (`accent` by default, `warning`, or `success`) with a chevron, a
large `value` (optional, a number or a short phrase), optional `crests`
(`{ name, initials?, crest? }` round marks; past four, three and a "+N"
mark), and one muted `detail` line. It draws the filled card's fill and
large radius, quiets while pressed, and is one `button` named by its label,
value, and detail unless `accessibilityLabel` replaces it, with an optional
`accessibilityHint` and `testID`. `SummaryGrid` puts its cards in two equal
columns a standard gap apart with level rows; a `wide` card takes its own
row, and at accessibility text sizes every card takes the full width. New
types `SummaryCardProps`, `SummaryCardTone`, `SummaryGridProps`, and
`CrestSide` (the round mark's team, now shared with `MatchCardSide`). No new
tokens and no new dependency.
