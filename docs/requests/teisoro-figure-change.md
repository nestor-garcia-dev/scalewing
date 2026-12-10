Scalewing request from Teisoro.

Status: accepted 2026-12-09 (Teisoro CAP-02, order to shelf: the back office's Price changes, the invoice, Items and the item's history, and the lane's ticket, customer display and receipt; `docs/design/order-to-shelf-2026-12/notes-bo.md` and `notes-lane.md`); staged as `@scalewing/react` 2.9.0.
Renderer: react
Missing surface: `FigureChange`, one before-and-after figure in three variants.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a case cost or price that moved is drawn "14.40 → 13.20" in a table cell, "↑ was 18.00" under the field that holds the new one, and on the lane the regular price struck before the price paid. Each needs its direction in words, colour and an arrow, so it is never the colour alone.
Existing surface this might already be: `StatTile change` (a line in a tile, not a cell or a field), `DataBar` (a bar), `TableRow struck` (a whole voided row).
Workaround I almost used: spans with a hand-picked colour and a `text-decoration` in the product.

## Accepted API (2026-12-09)

- `FigureChange` (`variant`: `arrow`, the default, `was` or `struck`; `from`; `to` for arrow and struck; `direction`: `up` or `down`; `directionLabel`, needed with a direction; `wasLabel`, needed for and only for `was`; `fromLabel` and `toLabel`, words said and not drawn, needed on arrow and struck, by type and by a `RangeError`, so the figures are always said with their words; `id`, so a field can point `aria-describedby` at a was line). `FigureChangeVariant`, `FigureChangeDirection`, `figureChangeVariants`, `figureChangeDirections`.
- Up is amber (warning) and down green (success): the new figure in arrow and struck, the whole line in was. Arrows are decorative text (`→`, mirrored right to left; `↑`, `↓`); `directionLabel` is a visually hidden word read first. The parts are apart by spaces, so the two figures are not run together. struck's old figure is an `s` element, muted and struck through.
- Inline and on one line, so it sits in a `TableCell numeric` (or a consumer's figure cell wrapping one) and under a field. In a table's current row the tones move toward the text colour; on a pressable row's fill they read as text; a struck row mutes them.
- New classes `sw-figure-change*`. Blank figures or words, a missing or stray part, or an unknown variant or direction throw a `RangeError`. No new tokens or dependencies.

Evidence: `figure-change.test.tsx`; gallery "FigureChange" and `apps/gallery/e2e/order-to-shelf-wave1.spec.ts`.
