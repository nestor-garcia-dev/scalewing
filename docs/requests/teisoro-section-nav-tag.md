Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.75.0 (PR #335; requested 2026-11-30; Teisoro CAP-01 F-020-S23, Store settings as sections, board D-24).
Renderer: react
Missing surface: `SectionNavItem.tag`, a short status after a section link's label (and its count pill), read in the link's name.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: Store settings lists its sections in a SectionNav side list, and a feature's section shows "Needs setup" until its first setup is finished. The status must be inside the link (so it is read with the section's name) and sit at the item's end in the side list; a consumer cannot put a Badge inside SectionNav's link, since `label` is a string.
Existing surface this might already be: `SectionNav` `count` (a number pill, not words); `NavCount tone="warning"` (still a number); `ListRow` `tag` (the same idea on a list row, which is not navigation with `aria-current`). So this extends SectionNav with ListRow's `tag` rather than adding a component.
Workaround I almost used: a `ListGroup` of link rows with `tag`, which loses `aria-current`, the side-list bar and `onNavigate`; or putting the status in the label string, which cannot be a Badge.
Teisoro use: Store settings' section list (F-020-S23); any area whose sections can need attention.

## API (2026-11-30)

`SectionNavItem` gains `tag?: ReactNode`. New class: `sw-section-nav-tag`. No new exports, tokens, layers or dependencies.

- Inside the link, after the label and after the count pill (and its hidden `countLabel` words), after a space, so the link's name is "Sales Needs setup".
- A row (underline or `filled`): the tag follows the label after the link's gap (space-2).
- A side list (`verticalFrom`): the label keeps the link's start and the tag sits at its end (`margin-inline-start: auto`), on the label's line; the inline end is the left in right-to-left.
- The tag never shrinks or wraps (`flex: none`, `nowrap`), so a long label wraps beside it, inside the link.
- The link keeps its focus ring, 44 px coarse-pointer target, forced-colour and right-to-left rules; the Badge keeps its own forced-colour edge.
- A tag that draws nothing (`''`, a boolean, `null`) is left out.
- Fails closed: with `appearance="segmented"` it throws a `RangeError`. Segmented is one row of short view words on a raised track; a status there would crowd the current view and widen the track that scrolls on a phone. Say a view's state on the view.

Evidence: `packages/react/src/section-nav-tag.test.tsx` (the tag inside the link and read in its name, after the count and its words, an empty tag left out, the segmented refusal, the generated rules and catalog); gallery "SectionNav" (a side list's "Hides and boardwalks" with a Shut tag, the filled row's Reports with Needs setup) and `apps/gallery/e2e/section-nav.spec.ts` on desktop-en, mobile-es and forced-colors (the name, the tag after the label in a row with the small gap and the 44 px target, at the link's end in the side list and in right-to-left, a narrowed list wrapping the label with the tag whole inside the link, the focus ring, the filled link still 32 px, no page scroll, axe WCAG A/AA on both navs).

Not verified: Safari and Firefox.
