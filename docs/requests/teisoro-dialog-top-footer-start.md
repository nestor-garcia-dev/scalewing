Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass: the lane's sheets, tables and close); staged as `@scalewing/react` 2.7.0.
Renderer: react
Missing surface: `Dialog placement="top"` and `Dialog footerStart`; the footer's parts on one baseline.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the lane's sheets open centred, so a sheet moves up when an error line arrives and covers the sale's total in the side column. A third action (skip with a manager, stop selling) had no place in the footer but beside Cancel, where it reads as one of the pair. A footer's figure stood centred on the buttons, its baseline 5 px under theirs. A dialog's position and its footer are private chrome.
Existing surface this might already be: `placement="end"` (a full-height panel), `summary` and `status` (kept: the figure at the footer's start and the one status line, which is where a "too many tries" line goes instead of a second dialog), `appearance="banded"` (kept: the title row that stays while the content scrolls).
Workaround I almost used: a second Dialog for the error, and the third action in the content.

## Accepted API (2026-12-05)

- `Dialog placement="top"` (`dialogPlacements`: `center`, `end`, `top`): from md up the dialog is a space-8 step (48 px) under the window's top edge at its `size`'s one width, a space-5 strip of backdrop under it at its tallest; it grows downward and its title never moves. While a `WorkstationFrame` with a side column is on the page and is two columns, the dialog is centred over the main column and never wider than it: the frame states `--sw-workstation-side-inset` on the document (`:root:has(.sw-workstation-side)`), which the dialog's inline-end inset and width cap read. Below md it changes nothing (centred, or the bottom sheet with `sheetBelow`).
- `Dialog footerStart`: one more action at the footer's start, before the summary and status, apart from the actions at its end; first in the Tab order, as drawn. It makes a footer on its own.
- The footer's parts share one baseline (`align-items: baseline` on the footer and its status region): a summary's label and value, the status words and the buttons' words. A footer with a summary moves by a few pixels; nothing else changes.
- `dialogPlacements` moved to `css/dialog-placement.ts`; `DialogProps` to `components/dialog/dialog-props.ts`. Public exports unchanged.
- New classes: `sw-dialog-top`, `sw-dialog-footer-start`. No new tokens or dependencies.

Not built: a fixed header for the glass appearance (`banded` is the one with a title band), a status tone prop (the line takes a `Text` in the danger colour or a `Badge`), a non-modal pane dialog (the backdrop still covers the window).

Evidence: `dialog-top.test.tsx`; gallery "Dialog: top placement and footer start" and "WorkstationFrame" (Find bird) and `apps/gallery/e2e/sheet-design-pass.spec.ts` (48 px from the top, the title unmoved as the status arrives, the bottom sheet on a phone, centred over the main column at 1366 px and inside it at 820 px).
