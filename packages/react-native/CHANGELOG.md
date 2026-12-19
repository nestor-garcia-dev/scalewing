# @scalewing/react-native

## 1.28.1

### Patch Changes

- 47e0bf5: The first published version with `Button edge` and `Article measure`. The one before it was tagged and never reached npm: the gallery's test ran past its time limit on the runner. No other change.
- Updated dependencies [47e0bf5]
  - @scalewing/tokens@1.14.1

## 1.28.0

### Minor Changes

- 83a67ba: A clear edge for a page's main choices, and one width for a form's card (FutMas F-022-S09). Additive: no prop, class or token is removed or renamed, every default looks as before, and no new dependency. `Button edge="strong"` draws the edge of a `secondary` (and on the web an `outline`) button at 3:1 or more against the page and any card in every palette, from the new `strongActionBorder` token function (`buttonEdges`, `groupedCanvasColor`, `--sw-button-strong-border`). The web `Article measure="form"` keeps one width whatever it holds. Requests: `docs/requests/futmas-button-edge.md`, `futmas-article-measure.md`.

### Patch Changes

- Updated dependencies [83a67ba]
  - @scalewing/tokens@1.14.0

## 1.27.0

### Minor Changes

- For FutMas F-031-S13. Additive: no prop is removed or renamed, and no new dependency.
  - `MultiSelect` `variant="grid"`: equal checkbox pills in rows of `columns` (2 to 5, default 3), each chosen one filled, under an eyebrow label, as `SingleSelect`'s grid draws one choice. With `testID` each pill is `<testID>-<id>`.
  - Request: `docs/requests/futmas-multi-select-grid.md`.

## 1.26.0

### Minor Changes

- For FutMas F-031-S10's first page. Additive: no prop is removed or renamed, and no new dependency.
  - `StepPage` `titleVariant="opening"`: a larger title for the one page that opens an app; `headline` stays the default.
  - `CrestMark` is exported: a team's round mark (a crest or initials, on grey or a categorical tone) for content that names the team in words.
  - Request: `docs/requests/futmas-opening-page.md`.

## 1.25.0

### Minor Changes

- For FutMas F-031-S08. Additive: no prop is removed or renamed, and no new dependency.
  - `SingleSelectItem.disabled`: one option can't be chosen while the others can. It is dimmed, announced disabled and keeps its `detail` (which may say why), in the grid, list and chips variants.
  - `Field` `trailingAction` (`icon`, `label`, `onPress`, optional `disabled`, `testID`) on an outlined single-line field: a 44-point button inside the box at its end, such as "Use my location", with the text kept clear of it.
  - Request: `docs/requests/futmas-where-when.md`.

## 1.24.0

### Minor Changes

- For FutMas F-031: the `SingleSelect` grid (`variant="grid"`) keeps words whole at the largest text sizes. At an accessibility text size the grid still halves its columns, then measures its own width and drops columns until its longest word, label or detail, fits a pill. Labels and details then wrap between words, never inside one ("Wednesday", "Mujeres"), while short answers ("1" to "5") keep their columns. No prop changes. Request: `docs/requests/futmas-grid-fit.md`.

## 1.23.0

### Minor Changes

- For FutMas F-031-S07's Teams page. Additive: no prop is removed or renamed, and no new dependency.
  - New `ItemGrid`: things to open, two to a row (one at an accessibility text size, where labels lose their two-line cap). Each cell is a button with an optional round `mark` (`initials` and a categorical `tone`), an optional `accessibilityLabel`, and named accessibility actions from `actions(id)` and `onAction`. Cells are memoised by what they show, so a rebuilt `items` array re-renders only the cells that changed. New types `ItemGridItem`, `ItemGridAction`, `ItemGridProps`. Request: `docs/requests/futmas-item-grid.md`.
  - New `ActionSheet`: choices that rise from the bottom over a dimmed page, Cancel apart below them, for Android, whose alert shows at most three buttons (iOS keeps `ActionSheetIOS`). A transparent `Modal` that covers modal routes, `accessibilityViewIsModal`, Back and a tap on the dimmed page cancel, choices that outgrow the window scroll with Cancel kept in place, the dark scheme dims with black, and it fades under Reduce Motion. New types `ActionSheetOption`, `ActionSheetProps`. Request: `docs/requests/futmas-action-sheet.md`.
  - The private crest mark takes a categorical `tone` (white initials, 3:1 or more) and a small `size`; match cards keep the grey mark. Request: `docs/requests/futmas-crest-tone.md`.

## 1.22.0

### Minor Changes

- The step page kit (FutMas F-031, "start a league"). Additive: no prop is removed or renamed, and no new dependency.
  - New `StepPage`: one full-screen page of a stepped task. Optional `progress { step, steps, label }` draws equal segments, reached ones in the accent, as one `progressbar` named by the label; `close { label, onPress }` is a 44-point close mark at the progress row's end; `back { label, onPress }` makes the escape gesture and a named accessibility action on the title go back one page (without it escape closes); `header`, a `title` (a header) and the scrolling body; `action` and `quietAction` pinned in a bottom band that keyboard avoidance lifts, dropping the home indicator's inset while the keyboard is up (the quiet choice scrolls with the body at an accessibility text size); consumer `insets`; `onTopBandLayout` reports the top band's height to bound a dismiss gesture; `testID` with `-progress`, `-close` and `-body`. New types `StepPageProps`, `StepPageProgress`, `StepPageControl`. Request: `docs/requests/futmas-step-page.md`.
  - `SingleSelect variant="grid"`: equal pills in rows of `columns` (2 to 5; default 3), the chosen one filled with `primary`, its words in `onPrimary` at weight 700, inside a 1.5-point `accent` edge (at least 3:1 against the page in every palette); an item's `detail` makes a two-line tile; at an accessibility text size the columns halve and labels wrap without a cap; one radiogroup; `testID` names the grid and each pill as `<testID>-<id>`. Request: `docs/requests/futmas-single-select-grid.md`.
  - `Field variant="title"`: a name typed as a page's headline, in `heading` type at weight 700 with no box, under an `eyebrow` label, one line (pasted line breaks become spaces), return blurs and submits. `Field` also takes a `ref` to the native input, typed by the input's component ref so it fits React Native 0.86 and 0.88 alike. Request: `docs/requests/futmas-field-title.md`.
  - `Button variant="quiet"`: a native-only plain text choice in the text colour that dims while pressed, for the one quiet choice under a page's action; `Button` passes `testID`. Request: `docs/requests/futmas-button-quiet.md`.
  - `FloatingAction size="lg"`: the 56-point capsule with `actionLg` words, and `trailing` content (a glyph) after them. Request: `docs/requests/futmas-floating-action-lg.md`.
  - `Text` applies a variant's `textTransform`, so `eyebrow` draws in capitals. The search field's clear disc and the step page's close mark share one private `ClearMark`.

### Patch Changes

- Updated dependencies
  - @scalewing/tokens@1.12.0

## 1.21.0

### Minor Changes

- `Button variant="primary"` and `FloatingAction` fill with `theme.colors.primary` and draw `onPrimary` (tokens 1.11.0), which are the accent pair unless a palette or `colors` overlay sets them, so nothing moves in an existing palette. `ThemeProvider palette="lime"` sets them: a lime fill with dark words under a dark-green light accent. SegmentedControl, Calendar and chips stay on `accent`/`onAccent`. No new props or dependencies. Request: `docs/requests/futmas-lime-palette.md`.

### Patch Changes

- Updated dependencies
  - @scalewing/tokens@1.11.0

## 1.20.0

### Minor Changes

- f3c19eb: New `SummaryCard` and `SummaryGrid`: figures that open their lists, like the
  cards in a health app's summary. A card shows a consumer `icon` and `label`
  in a `tone` (`accent` by default, `warning`, or `success`) with a chevron, a
  large `value` (optional, a number or a short phrase), optional `crests`
  (`{ name, initials?, crest? }` round marks; past four, three and a "+N"
  mark), and one muted `detail` line. It draws the filled card's fill and
  large radius, quiets while pressed, and is one `button` named by its label,
  value, and detail unless `accessibilityLabel` replaces it, with an optional
  `accessibilityHint` and `testID`. `SummaryGrid` puts its cards in two equal
  columns a standard gap apart with level rows; a `wide` card takes its own
  row, and at accessibility text sizes every card takes the full width. New
  types `SummaryCardProps`, `SummaryCardTone`, `SummaryGridProps`, and
  `CrestSide` (the round mark's team, now shared with `MatchCardSide`). No new
  tokens and no new dependency.

## 1.19.0

### Minor Changes

- 03907c9: `TabBar` destinations take an optional `badge` count: a danger pill with the
  `onDanger` count over the icon's top end corner, shown only for a positive
  whole number and reading `99+` past 99. The tab announces it as its
  accessibility value after the label, the way iOS reads a tab badge
  ("Inbox, 3 items"); `badgeAccessibilityLabel` replaces the default English
  "1 item" / "N items" with the consumer's words. Destination labels now
  shrink to 70% of their size (`adjustsFontSizeToFit`) before they ellipsize,
  destinations drop their 4-point side padding, and the gap before the
  trailing control narrows from space step 3 to 2, so five labels of up to 13
  characters fit beside the trailing control on a 390-point phone at the
  default text size. No new tokens and no new dependency.

## 1.18.0

### Minor Changes

- dd47ad5: New `MatchCard`: one upcoming match as a card that opens it. It shows an
  optional muted `leading` line, the large `when` line with a chevron, two
  `sides` (`{ name, caption?, crest?, initials? }`, home first) each with a
  round mark holding the consumer's crest or the side's initials, the `versus`
  word between them (default "vs"), and up to two centred muted `details`
  lines (a third throws a `RangeError`). It draws the outlined card's surface,
  hairline and large radius, fills with `subtle` while pressed, and is one
  `button` named by its visible lines unless `accessibilityLabel` replaces it,
  with an optional `accessibilityHint` and `testID`. Long names wrap; at
  accessibility text sizes the sides stack. New types `MatchCardProps` and
  `MatchCardSide`. No new tokens and no new dependency.

## 1.17.0

### Minor Changes

- 12779ae: `ListRow` takes `accessory="switch"` with `switchValue` and
  `onSwitchChange(value)`: a row that turns a setting on or off in place, like
  iOS Settings, with a native `Switch` on its end side (on in `success`, off in
  `border`, the platform's thumb). The row is one `switch` element named by its
  lines that announces its checked and disabled state, and a tap anywhere on it
  toggles; it has no chevron, no `onPress`, and no pressed fill. New types
  `ListRowPressProps` and `ListRowSwitchProps`; `ListRowProps` is their union,
  and existing rows are unchanged. No new dependency.

## 1.16.0

### Minor Changes

- e8357da: Add `Bracket`, a knockout bracket one round at a time (radio chips for the rounds, full-width match cards, the next round peeking in at the end edge joined by bracket lines, and a plain list at accessibility text sizes), and `BracketMatch`, its match card with a status line, seeds, scores, and a winner marker. No new dependency.
- affffa6: `SegmentedControl` takes `scrollable`: the track scrolls sideways so each label keeps its width, for more sections than share a phone's width. Without it nothing changes.

## 1.15.0

### Minor Changes

- 3e39c14: `Field` takes `variant="search"` (new type `FieldVariant`,
  `'outlined' | 'search'`, default `outlined`): a filled capsule with no
  visible label, a consumer `leading` glyph, the search return key and
  accessibility role, and a clear button named by the required `clearLabel`
  while there is text. Existing fields are unchanged. No new dependency.
- 3e39c14: New `StepperRow`: a `ListGroup` row with a title, an optional detail and
  leading slot, and a compact minus, count, and plus on its end side. The
  title and detail are one adjustable element; `testID` names the
  `-decrement`, `-value`, and `-increment` parts as on `Stepper`. No new
  dependency.

## 1.14.0

### Minor Changes

- a2986ee: `ListGroup` takes `variant="plain"` for rows inside a surface that already
  has a panel (no border, background, or corners; a hairline above the first
  row too), and `Accordion` takes `flush` so that list runs to its edges. The
  defaults are unchanged. No new dependency.

## 1.13.0

### Minor Changes

- 84febff: `FloatingAction` is a screen's one action as a lifted accent capsule over a
  fade from clear to the page colour, for the consumer to place at the bottom
  of a screen above the keyboard. No new dependency.

## 1.12.0

### Minor Changes

- 0e80385: `ListRow` takes `tone="danger"`, which draws the title in the danger colour
  for a row that ends something, such as Sign out. The default tone is
  unchanged. No new dependency.

## 1.11.0

### Minor Changes

- 72f9584: Additive. `ActionRow`: the actions for what a screen shows as tinted tiles
  under its title (iOS Contacts style), with the `ActionRowAction`,
  `ActionRowMore`, and `ActionRowProps` types. Each tile is a consumer glyph
  over a one-line label on the new `accentSubtle` tint, a button named by its
  label or a longer `accessibilityLabel`, and `disabled` dims it in place.
  Four equal slots keep tiles the same size and place for one to four
  actions; past four, the fourth slot is `more`, whose `onPress` receives the
  remaining actions, and `more` is required. `testID` works on the row, each
  action, and More. Needs `@scalewing/tokens` with `accentSubtle`
  (`futmas-accent-subtle.md`). Consumer request:
  `docs/requests/futmas-action-row.md`.

### Patch Changes

- Updated dependencies [6bc2412]
  - @scalewing/tokens@1.4.0

## 1.10.0

### Minor Changes

- 2444ec5: Button `variant="tertiary"` is a solid fill on `tertiary` with
  `onTertiary`. `secondary` now fills with `secondary` and keeps its hairline
  only while that fill is the surface, so default and cerulean themes look
  unchanged and the `signal` palette gives three filled actions.
- 622ab77: `Card variant="filled"` is a quiet `subtle` fill with no border, for plain
  information apart from pressable rows.
- 1c8e7a1: `ListGroup` and `ListRow`: one bordered panel of rows with hairlines
  between them. A row opens another screen with a chevron, picks one option
  in place with `selected` and a check, or only shows a value when it has no
  `onPress`. Rows take a muted `detail`, a trailing `value`, and a `leading`
  slot. Consumer request: `docs/requests/futmas-list-row.md`.
- 7f96f82: `MultiSelect` and `SingleSelect` chips are outlined and never fill. A
  selected chip has an accent outline and label and leads with a check, so it
  no longer looks like a primary Button. No API change. Consumer request:
  `docs/requests/futmas-outlined-chips.md`.

### Patch Changes

- Updated dependencies [b5a56b7]
- Updated dependencies [2444ec5]
- Updated dependencies [622ab77]
  - @scalewing/tokens@1.3.0

## 1.9.0

### Minor Changes

- 0a95c64: `SingleSelect` takes `variant="list"` for full-width radio rows in one
  radiogroup, with a check mark on the chosen row, instead of chips. List items
  of `SingleSelect` and `MultiSelect` take an optional `detail`, a muted line
  under the label that is read as part of the row's name (see
  `docs/requests/futmas-new-season-steps.md`).

## 1.8.0

### Minor Changes

- 9182792: Native `Calendar` shows the `DateField` month grid inline and always open,
  with the same value, bounds, locale, and navigation labels; it opens on the
  selected month and stays open after a pick. `MultiSelect` takes
  `variant="list"` for full-width checkbox rows with a check mark instead of
  chips (see `docs/requests/futmas-schedule-steps.md`).

## 1.7.0

### Minor Changes

- 671eefa: Native `Progress` joins the web one with the same props: `label`, `value`,
  `max`, and `tone` (`accent`, `success`, or `danger`). It shows the label,
  a muted "value / max" count, and a pill track filled to value / max, and it
  is one accessible progress bar with its value range. Invalid labels and
  ranges throw a `RangeError` (see `docs/requests/futmas-native-progress.md`).

## 1.6.0

### Minor Changes

- 8e6713a: Native `Accordion` takes an optional `subtitle`, a muted one-line caption
  below the title, and `truncateTitle`, which keeps the title on one line with a
  tail ellipsis instead of wrapping (see
  `docs/requests/futmas-accordion-subtitle.md`). A separate title action's
  default accessible name now reads the subtitle after the title. Existing
  headers are unchanged.

## 1.5.0

### Minor Changes

- 28ef041: Native `Field` takes `rows` for a multi-line field that starts that many body
  lines tall, aligns text to the top, and grows with its content (see
  `docs/requests/futmas-field-multiline.md`). The existing `multiline`
  passthrough is unchanged.
- 03faf65: Pickers close the way people expect (see `docs/requests/futmas-wheel-close.md`).
  A tapped row closes `WheelField`; `TimeField` stays open on a tapped hour and
  closes on a tapped minute or AM/PM row; a scroll that settles on a row selects
  and keeps the picker open. Opening a `DateField`, `TimeField`, or `WheelField`
  closes any other one open under the same `ThemeProvider`. No prop changes.

### Patch Changes

- 7d92139: `Stepper` announces its value as the number itself (see
  `docs/requests/futmas-stepper-value-text.md`). iOS read the adjustable value
  as a percentage of its range, so VoiceOver said "14 percent" for 1 of 1 to 8
  and UI tests read "14%". No prop changes.

## 1.4.0

### Minor Changes

- fba8568: Add `Stepper`, a labeled bounded number between raised round minus and plus
  buttons on a glass pill track that fills its column, so several can share a
  row (see `docs/requests/futmas-stepper.md`). Props: `label`, `value`,
  `onChange`, `min`, `max`, `step` (default 1), `decrementLabel`,
  `incrementLabel`, `disabled`, `hint`, `error`, and `testID` (parts
  `<testID>-decrement`, `-value`, `-increment`). A button fades and stops at
  its bound; the value is one adjustable element with increment and decrement
  actions. No new dependency.
- 03ef416: Add `WheelField`, a labeled field-shaped disclosure that opens one snapping
  wheel over an ordered list of `{ id, label }` items for choices that chips
  cannot hold, such as a year (see `docs/requests/futmas-wheel-field.md`). It
  reuses the wheel behind `TimeField` with no native module or new dependency:
  rows are radio targets, a settled scroll or a tap selects, an empty value
  rests on the first item and reports nothing until a tap or a scroll. Props:
  `items`, `value`, `onChange`, `label`, `placeholder`, `disabled`, `hint`,
  `error`, `wheelLabel`, and `testID` (the column is `<testID>-wheel`).

## 1.3.0

### Minor Changes

- 6254880: `TimeField` discloses scrolling wheels instead of hour and minute chips: an
  hour column on the locale's hour cycle, a minute column on `minuteStep`, and
  an AM/PM column on 12-hour locales, all snapping `ScrollView`s built from
  tokens with no native module or new dependency (see
  `docs/requests/futmas-time-field.md`, revision 2026-09-22). Rows are radio
  targets; a settled scroll or a tap selects. New optional props `periodLabel`
  and `testID` (columns are named `<testID>-hours`, `-minutes`, `-period`).

## 1.2.0

### Minor Changes

- 2d22293: Add `SingleSelect`, a labeled group of radio chips for one choice among more
  options than a `SegmentedControl` can show. It shares the chip and labeled
  control layer with `MultiSelect`, takes one selected id or the empty string,
  and reports only a change to a different item.

## 1.1.0

### Minor Changes

- 9ef2b14: Add `DateField`, `TimeField`, and `MultiSelect` for React Native (see
  `docs/requests/futmas-date-field.md`, `futmas-time-field.md`, and
  `futmas-multi-select.md`). `DateField` discloses a localized month grid with
  `min`/`max` bounds; `TimeField` discloses hour and minute chips on a
  `minuteStep`; `MultiSelect` is a labeled group of checkbox chips. Fix `Field`
  text clipping on iOS by dropping the fixed `lineHeight` from the native input
  and centering vertically on Android. No dependencies were added.

## 1.0.0

### Major Changes

- 52b45c0: Start stable versioning at 1.0.0. Packages now release independently with semantic versioning.

  `@scalewing/tokens` no longer contains web CSS. It removes `generateStylesheet`, `utilityClassCatalog`, `buttonClassNames`, `badgeClassNames`, `badgeSizes`, `badgeTones`, `BadgeSize`, `BadgeTone`, `spacingClass`, `PaddingAxis`, `GapAxis`, `paddingAxes`, `gapAxes`, `breakpointScale`, `Breakpoint`, `HideDirection`, `hideClass` (never published), and the `./styles.css` and `./palette/*.css` exports. Web apps keep importing `@scalewing/react/styles.css` and `@scalewing/react/palette/<id>.css`, which are unchanged. `@scalewing/react` now generates that CSS and exports `utilityClassCatalog`, `badgeSizes`, and `badgeTones`.

### Patch Changes

- Updated dependencies [3a3240e]
- Updated dependencies [52b45c0]
  - @scalewing/tokens@1.0.0

## 0.7.0

### Patch Changes

- Updated dependencies [630bed9]
- Updated dependencies [fad8f45]
- Updated dependencies [1d69e34]
- Updated dependencies [05e23f5]
- Updated dependencies [b718519]
- Updated dependencies [9e47362]
- Updated dependencies [6dac120]
- Updated dependencies [39a85a4]
- Updated dependencies [de943eb]
- Updated dependencies [b0ce196]
- Updated dependencies [944f7ef]
  - @scalewing/tokens@0.7.0

## 0.6.1

### Patch Changes

- e2f410c: Keep native TabBar destinations from overlapping at large Dynamic Type sizes.
- Updated dependencies
  - @scalewing/tokens@0.6.1

## 0.6.0

### Minor Changes

- ebbbd43: Add a controlled native Accordion with optional separate title navigation,
  leading/metadata slots, expanded accessibility state, and theme-owned chrome.

### Patch Changes

- ebbbd43: Make native segmented selection visible with paired accent/onAccent colors
  and a larger minimum touch height. Existing component props are unchanged.
- Updated dependencies
  - @scalewing/tokens@0.6.0

## 0.5.0

### Minor Changes

- Keep public package versions matched for the GitHub `v0.5.0` release tag.
  Native Field ships in this version.
- 7cf64df: Add an accessible token-styled native `Field` with label, hint,
  error, focus, disabled, and standard React Native text-input behavior.

### Patch Changes

- Updated dependencies
  - @scalewing/tokens@0.5.0

## 0.4.0

### Minor Changes

- Keep public package versions matched for the GitHub `v0.4.0` release tag.
  Native TabBar, Table, and SegmentedControl ship in this version.
- feef1f8: Add native SegmentedControl with radiogroup semantics, a glass pill track, and a surface-filled selected item. Labels stay in the consumer.
- feef1f8: Add native TabBar with selected tab semantics, icon slots, and an optional trailing control for round search-style actions.
- feef1f8: Add native Table with compact density, numeric cells, and the same row/cell language as the web table.

### Patch Changes

- 01b138f: Point package metadata to the GitHub source repository and document explicit GitHub Actions releases. Package names and runtime APIs are unchanged.
- feef1f8: Allow optional `onPress` on native TableRow so compact score rows can open a detail screen without a product-only MatchRow.
- Updated dependencies [01b138f]
- Updated dependencies
  - @scalewing/tokens@0.4.0

## 0.3.0

### Minor Changes

- 247f158: Default accent is electric indigo, and glass fill is derived from the merged accent so ThemeProvider overlays retint frost.

  Adds opt-in density (`xs` controls, `data` type, `sw-tabular`) and web `Badge`, `SegmentedControl`, and `Table`. Pin the previous teal with `colors={{ accent: '#0B615E', onAccent: '#FFFFFF' }}` (dark: `#7EDAD6` / `#101214`).

- 247f158: Adds a named palette catalog so products pick a reviewed light/dark overlay instead of copying hex. Apply with ThemeProvider `palette`, `data-palette` on the generated canvas, or `import '@scalewing/react/palette/<id>.css'` after styles.css. Default remains indigo. `colors` still wins over a named palette and may be `{ light, dark }` so end users can switch scheme without the product swapping hex.

### Patch Changes

- Updated dependencies [247f158]
- Updated dependencies [247f158]
- Updated dependencies [247f158]
- Updated dependencies [247f158]
- Updated dependencies [247f158]
- Updated dependencies [247f158]
- Updated dependencies [247f158]
- Updated dependencies [247f158]
- Updated dependencies [247f158]
- Updated dependencies [247f158]
- Updated dependencies [247f158]
- Updated dependencies [247f158]
  - @scalewing/tokens@0.3.0

## 0.2.0

### Minor Changes

- f35314a: Add Button (primary, secondary, ghost, danger; sm and md) for DOM and React Native after FutMas and coach-platform requested the same control. Includes onAccent/onDanger, 44px md hit target, focus ring, and disabled opacity tokens.
- f35314a: Shift the default visual language to a quiet glass canvas: Apple-like neutrals and type, frosted Card, pill buttons, and generated document styles so links and native text controls are not user-agent chrome.

### Patch Changes

- Updated dependencies [f35314a]
- Updated dependencies [f35314a]
  - @scalewing/tokens@0.2.0

## 0.1.0

### Minor Changes

- Initial foundation: Box, Stack, Inline, Card, Text, and ThemeProvider for React Native.
