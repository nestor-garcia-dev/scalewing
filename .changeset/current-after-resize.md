---
'@scalewing/react': patch
---

A `SectionNav` row that scrolls (`appearance="segmented"` or `overflow="scroll"`) brings its current link into view again when the row's own width changes, such as a neighbour growing or a phone turning. It did so only on mount and when the current link changed.
