Scalewing request from Teisoro.

Status: answered 2026-12-05 (Teisoro CAP-02, the POS design pass); nothing built.
Renderer: react
Missing surface: none. Needs of the pass that existing surfaces already meet, recorded so they are not built twice.

- A type floor of 13 px for captions, field help and errors, and key caps: the smallest variant is `caption` at 13 px, and the generated stylesheet states no smaller pixel size. `css/type-floor.test.ts` now holds that.
- A form's actions pinned to the bottom of their scroll area: `ActionBar` is `position: sticky` at the bottom of whatever scrolls it (`stickyBelow` limits that to narrow windows); a `Dialog`'s `footer` and a `WorkstationFrame`'s `mainFoot` and `sideFoot` are pinned.
- One style for an item's tags: `Badge` is the only tag (`size="sm"` beside words or in a cell; `appearance` `outline`, `soft` or `dot`); `ListRow tag` and `SectionNav` tags draw the same Badge.
- A muted dash for an empty figure: `TableCell numeric tone="muted"` holding the consumer's "—" (`Text color="muted"` elsewhere); a `DenominationGrid` has `zeroLabel`.
- A dialog's title that stays while its content scrolls: `Dialog appearance="banded"`.
- A footer figure and an inline notice: `Dialog summary` and `Dialog status`.
