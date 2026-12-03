Scalewing request from Teisoro.

Status: accepted 2026-12-03 (Teisoro CAP-02 F-002, the POS selling screen, 1366 × 768, touch and keyboard); staged as `@scalewing/react` 2.6.0.
Renderer: react
Missing surface: `WorkstationFrame`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the lane is exactly the window (768 px) with the sale's lines scrolling over a pinned row of keys, beside a flush white column whose totals and Pay never move. No surface bounds a page to the window, and a height is not a token.
Existing surface this might already be: `AppShell` (its page scrolls with the document), `Split` (a dragged separator).
Workaround I almost used: `calc(100vh - …)` in the product's CSS.

## Accepted API (2026-12-03)

- `WorkstationFrame` (`header`, `children`, `mainFoot`, `side`, `sideFoot`, `sideLabel`): exactly the window's height (100dvh) from `md` in a window at least 30rem tall; the side is 25rem (at most 44 % of a narrow tablet), on the surface, flush, with an inner hairline; only the main content and the side's content scroll, each a keyboard stop only while it does; the two feet end on one line. Elsewhere, and printed, one column. A side without a name throws.
- New classes: `sw-workstation*`. No new tokens or dependencies.

Evidence: `workstation-frame.test.tsx`; gallery "WorkstationFrame" and `apps/gallery/e2e/workstation-frame.spec.ts`.
