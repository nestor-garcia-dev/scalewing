Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.74.0 (PR #330; requested 2026-11-30; Teisoro CAP-01 F-020-S08, the sales dashboard's tiles, board D-23).
Renderer: react
Missing surface: `StatTile` `change` (how the figure moved: signed words, an arrow, a tone, muted detail), `secondary` (a second figure under a hairline) and `compactBelow="md"` (a phone form).
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the board's tiles are a label, a figure, a change line ("▲ +8.2% vs $1,960 last year") and a margin block under a divider, three to a row; composing them in Teisoro would repeat a tile Scalewing already has and invent an arrow glyph and a compact phone size there.
Existing surface this might already be: `StatTile` (a label, a value, a caption, a glyph): extended here rather than a new component. `caption` holds words, not a toned change with an arrow, and has no second block.
Workaround I almost used: a Teisoro `SalesTile` composing `Card`, `Text` and a Lucide arrow, with a media query for the phone.
Teisoro use: the Sales views' tiles (last day, this week, month to date; or one total tile), each with its change against last year and its margin block (F-020 S09 and S10).

## API (2026-11-30)

The pieces are named by the board the product owner approved on 2026-11-30 (Teisoro F-020 D-23: "StatTile: a label, a figure, a change line (arrow, sign, words) and an optional second block under a divider; a compact form for phones"); the props below are this repository's reading of it.

New exports: `StatTileChange`, `StatTileChangeDirection`, `StatTileChangeTone`, `StatTileSecondary`, `statTileChangeDirections`, `statTileChangeTones`. New classes: `sw-stat-tile-stacked`, `sw-stat-tile-change`, `sw-stat-tile-change-value`, `sw-stat-tile-change-detail`, `sw-stat-tile-arrow` (with `-up`, `-down`, `-flat`), `sw-stat-tile-secondary`, `sw-stat-tile-secondary-label`, `sw-stat-tile-secondary-value`, `sw-stat-tile-compact-below-md`. No tokens, layers or dependencies.

```ts
type StatTileChange = {
  value: ReactNode; // the consumer's words with their sign: "+12.4%", "−0.6 pts", "4 → 66 units"
  direction?: 'up' | 'down' | 'flat'; // an arrow before the words; none by default
  tone?: 'default' | 'muted' | 'success' | 'danger' | 'warning'; // default: the text colour
  detail?: ReactNode; // muted words after it: "vs $12,340 last year"
};
type StatTileSecondary = {
  label?: ReactNode;
  value: ReactNode;
  change?: StatTileChange;
  caption?: ReactNode;
};
// StatTileProps gains:
change?: StatTileChange; // a line under the value
secondary?: StatTileSecondary; // under a hairline, after the caption
compactBelow?: 'md';
```

- The change line is a wrapping row: a `Text` caption at weight 600 in the change's tone holding an `aria-hidden` arrow (private chrome: a triangle by `clip-path`, a bar for flat, in the words' colour) and the words, then the muted detail. The words carry the sign, so a move never rests on colour or the arrow alone. The consumer picks the tone (up is not always good); `muted` is a change with nothing to compare. On a primary tile every word is in `onAccent`.
- A tile with a change or a second figure is `sw-stat-tile-stacked`: top-aligned, its words the tile's width, so a row of tiles lines up and the second figure's hairline spans the tile.
- `compactBelow="md"`: below `md` a card tile's padding is spacing step 3, the value is at the title size, and the caption and every change's detail are left out (`display: none`): put nothing there the tile needs.
- Fails closed: blank change or second-figure words, an unknown direction or tone, or a `compactBelow` other than `md` throws a `RangeError`.

Evidence: `packages/react/src/stat-tile-change.test.tsx` (the arrow, toned words and muted detail in reading order, the default text colour with no arrow, muted for nothing to compare, flat, the primary tile's ink, the second figure after the caption, compact only on request and its rules, the fail-closed cases); gallery "StatTile" (three tiles with changes, second figures and `compactBelow`) and `apps/gallery/e2e/stat-tile.spec.ts` on desktop-en, mobile-es and forced-colors (a warning change and a primary tile's change in the accent's ink, the 8 px arrow leading the words, the hairline, compact on a phone with the detail and caption hidden and no sideways scroll, every change's words at 4.5:1 in light and dark, axe WCAG A/AA).

Not verified: Safari and Firefox (the browser specs are Chromium); Teisoro's tiles, which its own specs check when they use the release (F-020 S09).
