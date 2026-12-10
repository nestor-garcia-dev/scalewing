Scalewing request from Teisoro.

Status: accepted 2026-12-09 (Teisoro CAP-02, F-015's cashier activity report, whose segmented views scrolled sideways on a phone); staged for the next `@scalewing/react` minor.
Renderer: react
Missing surface: `SectionNav` `fullWidthBelow`, for `appearance="segmented"`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a report's two or three views on a phone should share the width, as `SegmentedControl fullWidthBelow` does, not scroll a short row sideways.
Existing surface this might already be: `SegmentedControl fullWidthBelow` (a choice, not links that keep the address).
Workaround I almost used: a `SegmentedControl` in place of the views' links, losing the address.

## Accepted API (2026-12-09)

- `SectionNav fullWidthBelow` (a `Breakpoint`, `md`): below it a segmented track fills its column and its links share the width equally; a label past its share ends in "…" on its own box (every link's words now sit in `sw-section-nav-label`), the link's name keeping the whole label. Only with `appearance="segmented"`; another appearance or an unknown breakpoint is a `RangeError`. New classes `sw-section-nav-full-below-md` and `sw-section-nav-label`. No new tokens or dependencies.

Evidence: `section-nav-segmented.test.tsx`; gallery "SectionNav" (Log views) and `apps/gallery/e2e/order-to-shelf-wave2.spec.ts`.
