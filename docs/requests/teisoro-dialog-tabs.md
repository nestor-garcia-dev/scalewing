Scalewing request from Teisoro.

Status: accepted 2026-12-12 (Teisoro CAP-02, F-012 S09 the first wave's UX pass, task 4891, review items UX-35 and UX-26, owner-approved "Approve, build all"); staged as `@scalewing/react` 2.12.0.
Renderer: react
Missing surface: a dialog whose tabs stay under its title while only its content scrolls, and whose height holds across its tabs: `Dialog tabs` and `Dialog fillHeight`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the back office's item sheet (a banded `Dialog`, `size="lg"`, with `Tabs` for Price, Sale and deals, Item and History) puts the tabs in the dialog's content, so they scroll away with a long tab, and the dialog is as tall as its content, so it changes height and (centred) jumps up and down from one tab to the next. Only the dialog can pin a row under its title and scroll the part below it; the product cannot reach the title band or the dialog's own scrollport.
Existing surface this might already be: `Dialog placement="top"` (fixes the top edge only: UX-26, used as is); `Tabs sticky` (sticks to the viewport's top, not under a dialog's title band).
Workaround I almost used: a `min-height` in the product's CSS on the dialog, and a sticky wrapper with a guessed offset under the title band.

## Accepted API (2026-12-12)

- `Dialog` `tabs?: ReactNode`: a row under the title that switches what the dialog shows (`Tabs`, with their `TabPanel`s as the children). With it the open dialog is a column that never scrolls itself (`sw-dialog-tabbed`); the title, the row (`sw-dialog-tabs`) and the footer keep their height and the content (`sw-dialog-body`) takes the rest and scrolls inside it. The body's scrollport reaches a space-5 step past the content's sides and a space-1 step past its top and bottom, so a focus ring at its edge is not clipped. Nothing (`undefined`, `null`, `false`, `''`) leaves it out, with the markup unchanged.
- `Dialog` `scrollKey?: string` (with `tabs`): what the content shows, such as the tab chosen; when it changes the body scrolls back to its top (one body scrolls for every tab, so without it a short tab would open where a long one was left).
- `Dialog` `fillHeight?: boolean` (default `false`): the dialog's height is its placement's height cap (`sw-dialog-fill-height`, `height: 100%` under the existing `max-height`), so it holds one height whatever its content. The open dialog is a column whose Stack grows to that height and its footer takes `margin-top: auto`, so the footer sits on the bottom edge with short content, with or without `tabs`. It works with every placement and the bottom sheet, whose body bleeds as far as the sheet's safe-area side padding.
- A back office sheet with tabs passes both with `placement="top"`.
- New classes: `sw-dialog-tabbed`, `sw-dialog-tabs`, `sw-dialog-body`, `sw-dialog-fill-height`. No new tokens or dependencies.

Evidence: `dialog-tabbed.test.tsx` (the parts in order, tabs switching the body, `scrollKey` resetting the body's scroll, no change without tabs, the rules and their specificity over the fill-height and side-panel rules); `apps/gallery/e2e/ux-pass.spec.ts` (one top, height, tabs row and footer across tabs, the scroll reset, and a fill-height dialog with no tabs and short content with its footer on its bottom edge); the dialog tests unchanged and passing; gallery "Dialog" (a tabbed sheet at the top placement, one height across its tabs).
