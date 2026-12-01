Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.77.0 (PR #341; requested 2026-12-01; Teisoro CAP-01 F-020-S27 task 3760, the design pass, owner decision D-27).
Renderer: react
Missing surface: `Badge appearance` (`dot`, `soft`) and words that never wrap.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a card's status beside its title ("Connection ● Connected") and a row marker after a name ("New") need a quiet dot-and-words state and a filled marker; Teisoro owns no CSS and cannot draw a dot or a tint.
Existing surface this might already be: `Badge` (one outlined pill for every job), `ListRow tag` (a slot, not a look). So Badge gains appearances rather than a new component.
Workaround I almost used: `Text color="success"` with a glyph, which loses the tone's ink rules and the forced-colour mark.
Teisoro use: Store settings card titles, Import status, the Departments table's "New", the Items list's row markers.

## API (2026-12-01)

- `appearance?: 'outline' | 'dot' | 'soft'`, default `outline` (today's pill). New export `badgeAppearances`, type `BadgeAppearance`. New classes `sw-badge-dot`, `sw-badge-soft`.
- `dot`: an 8 px dot in the tone (neutral: muted) before words in the text colour; no edge, fill, padding or least height, at either size. The dot is a border, kept in CanvasText under forced colours.
- `soft`: the tone's tint with the tone's ink (a Notice's), no edge; neutral is the subtle fill with the text colour; forced colours give it a CanvasText hairline. In the two palettes whose own danger is under 4.5:1 on their dark surface (harvest and mocha), the danger soft badge's ink is under 4.5:1 too, but above the bare danger's own contrast there: the same exception a danger `Notice` has.
- Every badge: `white-space: nowrap` (default change; a phone's "Conectad / a" no longer breaks inside the pill).
- `size="sm"` is the explicit size for a table cell and beside words: it already has no least height, so no context rule was added.
- An unknown appearance throws a `RangeError`.

Evidence: `packages/react/src/badge-appearance.test.tsx`; gallery "Badge appearance".
