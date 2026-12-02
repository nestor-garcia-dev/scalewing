---
'@scalewing/react': patch
---

`LevelGrid` packs its tiles closer below `md`: one pixel between tiles, a one-pixel inset in each tile, the value pill's sides at two pixels and the headers at one, so a week's seven columns of short `compactValue`s ("1.4K") fit a 390 px phone's card without widening the page. From `md` up nothing changes.
