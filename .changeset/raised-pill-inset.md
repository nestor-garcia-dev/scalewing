---
'@scalewing/react': patch
---

The raised track (`SegmentedControl` `variant="raised"` and `SectionNav` `appearance="segmented"`) paints its selected item as a pill with 4 px of grey around it (40 px in the 48 px track; it was 44 px with 2 px) and a fainter shadow that fits that inset, so the track no longer cuts it off above or below. Each item is now the track's whole height, so its target is 48 px (40 px in the compact density). The track's corners are 2 px rounder and it has no border: `SectionNav`'s keeps its height and is 4 px wider; `SegmentedControl`'s is 48 px tall (it was 50 px with its transparent border) and 2 px wider, its error a 1 px danger outline inside the edge instead of a border. A hovered `SectionNav` view is tinted as a pill. The pill is the item's `::before`: CSS that read or overrode the selected item's own background or shadow needs that selector. No API changes.
