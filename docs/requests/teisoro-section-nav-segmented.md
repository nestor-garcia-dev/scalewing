Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.74.0 (PR #333; requested 2026-11-30; Teisoro CAP-01 F-020-S08, the sales dashboard's view switch, board D-23).
Renderer: react
Missing surface: `SectionNav` `appearance="segmented"`, a page-level segmented control that switches a page's views by link, so the address keeps the view, and scrolls sideways inside itself on a phone.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the board's Sales area switches its views (Overview, Items, Trends, Suppliers, Holidays) with a segmented control whose choice must live in the page address (links, back and forward, a shared link opens the same view) and that scrolls inside its own row on a phone.
Existing surface this might already be: `SegmentedControl` (radios: one exclusive choice that is not a place; no `href`, so the address would not keep it); `Tabs` (panels on one page, not addresses); `SectionNav` (links with `aria-current` and a router hook: the right semantics), so this extends SectionNav with SegmentedControl's raised look rather than adding a `ViewSwitch` component.
Workaround I almost used: a SegmentedControl writing the address in `onChange`, which a screen reader would announce as radios, not links.
Teisoro use: the Sales view switch (F-020 S09 to S11, S14, S16, S18, S24); Reports could reuse it.

## API (2026-11-30)

The piece is named "ViewSwitch" by the board the product owner approved on 2026-11-30 (Teisoro F-020 D-23: "A page-level segmented control that switches a page's views and keeps the address; scrolls inside on a phone"); it is delivered as a SectionNav appearance, since SectionNav already is links between an area's places with `aria-current` and `onNavigate`.

`sectionNavAppearances` gains `segmented`. New class: `sw-section-nav-segmented`. No new exports, tokens, layers or dependencies.

- The track: the quiet grey fill (SegmentedControl raised's), corners one track inset rounder than the links' small radius, the track inset as padding, as wide as its links and never wider than its column.
- The links: one row (`nowrap`), each the md control height (44 px on a coarse pointer) in label type at weight 500 in the text colour; the current one (`aria-current`) the surface raised by the small elevation (clipped at the track's edge) at the label weight, a muted inset ring in the dark scheme; focus rings inside the link.
- Too many to fit: the track scrolls sideways inside itself (`overflow-x: auto`, a thin scrollbar, `overscroll-behavior-x: contain`), never the page.
- Forced colours: the track outlined in CanvasText, the current link outlined in Highlight, a thicker CanvasText ring when it has the focus.
- Fails closed: with `verticalFrom` it throws a `RangeError` (it is one row).

Evidence: `packages/react/src/section-nav-segmented.test.tsx` (a labelled nav of links with `href` and `aria-current`, `onNavigate` on a plain press and the browser on a modified one, the `verticalFrom` refusal, the generated rules); gallery "SectionNav" (five survey views, switched by link) and `apps/gallery/e2e/section-nav.spec.ts` on desktop-en, mobile-es and forced-colors (Tab and Enter switch views, one row at every width, the track scrolling inside itself on a phone with 44 px links and no page scroll, the current link raised, text at 4.5:1 in light and dark, the dark ring, forced-colours outlines, axe WCAG A/AA).

Not verified: Safari and Firefox. The current view was not scrolled into the track's view on load; `teisoro-section-nav-segmented-fixes.md` adds it.

## The pill's inset (2026-12-02, Teisoro F-020-S20, owner's review)

The selected item looked much bigger than the others: its 44 px surface sat 2 px inside the 48 px track and its elevation was cut off at the track's edge. Both raised controls (`raised-track.ts`) now paint the selected item as a pill on its `::before`, 40 px tall with 4 px of grey above, below and at the track's two ends, and a fainter shadow that fits that inset; in the dark scheme the muted ring is on the pill. Each item is the track's whole height (48 px; 40 px in the compact density), so its target grew. The track's corners are `calc(var(--sw-radius-sm) + 4px)`, and it has no border: the raised SegmentedControl is 48 px tall (it was 50 with its transparent border), and its error is a 1 px danger outline inside the edge. A hovered view in SectionNav is tinted as a pill too. No API change. Where this differs from the text above, this is the current behavior. Evidence: `raised-track.test.tsx`, `segmented-raised.test.tsx`, `section-nav-segmented.test.tsx`, and the gallery specs `segmented-raised.spec.ts` and `section-nav.spec.ts`.
