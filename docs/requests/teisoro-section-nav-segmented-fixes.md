Scalewing request from Teisoro.

Status: implemented on `teisoro/section-nav-segmented-fixes` (requested 2026-11-30; Teisoro CAP-01 F-020-S09, the Sales views, follow-ups from F-020-S08 task 3370's review).
Renderer: react
Missing surface: none new. Two fixes to `SectionNav appearance="segmented"` (`teisoro-section-nav-segmented.md`, released in 1.74.0).
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the behaviour and the CSS are inside SectionNav; a consumer cannot scroll its private track or share its generated rules.
Existing surface this might already be: `SegmentedControl variant="raised"` draws the same track; its rules and SectionNav's were written twice.
Workaround I almost used: scrolling the track from Teisoro with a DOM query on Scalewing's private class, which Teisoro may not do (it owns no CSS or private markup).
Teisoro use: POS › Sales' view switch (Overview · Items · Trends · Suppliers · Holidays) on a phone, opened on a later view from its address.

## Fixes (2026-11-30)

1. **The raised track, defined once.** `css/raised-track.ts` holds the track's fill and concentric corners, an item's corners, words, weight and height, the selected item raised by the small elevation at the label weight, and its dark-scheme hairline ring. `css-segmented-raised.ts` and `css-section-nav-segmented.ts` both interpolate them and add only what is their own (borders, label type, scrolling, the coarse-pointer target, forced colours). The generated CSS keeps every declaration and its value; some move within their rule (the raised track's `border-color` after its corners, the raised segment's label type after the shared item declarations, the segmented list's `border-bottom` after its corners, the link's `border` and `margin-bottom` after the shared ones), and none is added, dropped or set twice, so nothing computes differently.
2. **The current view in sight.** On mount and whenever the current item changes, a segmented SectionNav scrolls its track (never the page) so the item marked `aria-current` is wholly in the track's content box: the nearer edge brought in, the start when the item is wider (`inlineShiftIntoView`, from `getBoundingClientRect`). A hidden client marker, `CurrentInTrack`, does it before the browser paints the client render (a server render's first paint shows the track unscrolled until hydration), so SectionNav itself still renders from a server component. A track mounted while hidden is scrolled the next time the current view changes. The shift uses the layout when it runs, so a font or orientation change afterwards is not followed until the current view changes. Right-to-left is not verified. No new props, classes, tokens or dependencies.

Evidence: `packages/react/src/raised-track.test.tsx` (each of the two controls' rules holds the shared declarations); `packages/react/src/scroll-into-track.test.tsx` (the shift in view, past either end and wider than the view; a narrow track scrolled to its last, current view without moving the page, and inside its padding; an underline row left alone; a new current view followed; a track mounted with nothing to measure scrolled when the view changes; the server render draws the hidden marker); the existing SegmentedControl raised and SectionNav suites; gallery "SectionNav" opened at `#section-nav?view=seasons` and `apps/gallery/e2e/section-nav.spec.ts` on desktop-en, mobile-es and forced-colors (Seasons wholly inside the track, the track scrolled on a phone, no page scroll).

Not verified: Safari and Firefox.
