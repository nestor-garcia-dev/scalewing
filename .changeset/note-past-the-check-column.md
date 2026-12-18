---
'@scalewing/react': patch
---

A `DataTable` row's `rowNote` in a table with a `selection` starts at the first column, under the row's own words, not under its box (Teisoro CAP-02, F-018 S03 task 5235): the note's row has an empty check cell, as the total's has. A table with no selection, and a phone's rows, are unchanged. No prop, class or token is added, removed or renamed, and no new dependency.
