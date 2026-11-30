---
'@scalewing/react': patch
---

`SectionNav appearance="segmented"` scrolls the current view into its track's view on mount and whenever the current view changes, so on a phone a later view opened from the address is in sight (after hydration for a server render); only the track scrolls, never the page. A hidden marker (`CurrentInTrack`, a client part) does it, so SectionNav still renders on the server. The raised track's declarations (the track's fill and corners, an item's corners, words and height, the selected item raised, its dark-scheme ring) are now defined once (`css/raised-track.ts`) for the raised `SegmentedControl` and `SectionNav` segmented; the generated rules keep every declaration and its value, some in another order within their rule (none added, dropped or set twice), so nothing computes differently. No new props, classes, tokens or dependencies. Request: `docs/requests/teisoro-section-nav-segmented-fixes.md`.
