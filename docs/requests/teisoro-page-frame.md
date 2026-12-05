Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass, second round: task 4328, the lane's and the back office's screens); staged as `@scalewing/react` 2.8.0.
Renderer: react
Missing surface: `PageFrame` (with `PageFrameFoot`), a page's frame with a pinned foot.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a back office page (a count, a delivery, an order) ends in an `ActionBar`. The bar is sticky at the bottom of what scrolls it, but on a short page nothing scrolls, so it rests under the last row, halfway up a 1080 px window, and moves as rows are added. Putting it at the window's bottom needs a page at least the window's height whose last part takes the slack, and the bar is rendered deep in the page, two `Stack`s down from the shell.
Existing surface this might already be: `WorkstationFrame` (pins feet, but owns the window and scrolls its columns, wrong for a long form), `AppShell` (a side navigation; its `main` is not window-tall), `ActionBar` (kept, unchanged, as the foot's content).
Workaround I almost used: `min-height: calc(100vh - 12rem)` on the page's `Stack` in app CSS.

## Accepted API (2026-12-05)

- Decision: a frame, not a min-height column. A column's least height is the window less everything above and below it, which only the frame knows without measuring; a frame is CSS alone.
- `PageFrame` (`header?`, `children`, `foot?`, `contentMaxWidth?: 'none' | 'container'`): a flex column at least the window tall: the header, `main` (takes the room left; the page's gutter and block padding), and a foot sticky at the window's bottom edge, a step above it and clear of the home indicator, on the bottom-chrome layer. The document scrolls. An empty foot takes no room.
- `PageFrameFoot` (`children`): draws its children in the nearest frame's foot, from anywhere inside the frame (a portal, after mount; nothing on the server). The foot follows `main` in the document. Outside a frame it throws a `RangeError`.
- Not inside an `AppShell` (a second `main`). An unknown `contentMaxWidth` throws a `RangeError`.
- New classes: `sw-page-frame`, `sw-page-frame-header`, `sw-page-frame-main`, `sw-page-frame-foot`, `sw-page-frame-foot-inner`. No new tokens or dependencies.

Evidence: `page-frame.test.tsx`; gallery "PageFrame" (`?frame=page-frame`, and `&rows=30`) and `apps/gallery/e2e/pos-design-pass-2.spec.ts` (a short page does not scroll and its bar is 8 px above the window's bottom; a long page scrolls under the bar, and its last field is clear of it at the end).
