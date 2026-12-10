# Architecture

Scalewing is a design system published as three npm packages from one pnpm workspace.

## Packages

```text
@scalewing/react ──────────────┐
@scalewing/react-native ───────┼──> @scalewing/tokens
                               │
apps/gallery ──> react ────────┘
apps/native-example ──> react-native
```

- **`@scalewing/tokens`**: platform-neutral theme objects, named palettes, scales, and contrast checks. No CSS.
- **`@scalewing/react`**: DOM components, the CSS custom properties and generated `sw-*` classes (`packages/react/src/css`), plus `@scalewing/react/styles.css` and optional `@scalewing/react/palette/<id>.css`. Button is a real `<button>`; ButtonLink is a real `<a href>` drawn as one. `Box as="a"` is a layout link. Field wraps a native control with a label and token gap. FileField is one file chosen with the system picker or dropped on it, handed to the consumer as a `File` (no upload). PinField is a code of a fixed number of digits that is never shown: dots over one real numeric text input that holds a mask and never the digits (they live only in the consumer's value), the count announced politely, and an optional pad of 64 px keys. PinStep is the step around it on a shared screen: an optional back, a name over the heading, PinField with its pad and the focus, a busy status line and an optional secondary action. Article is a page that reads like a post on a card at the reading width (`--sw-reading-max`): a cover photo, an eyebrow with the consumer's actions, the title, a meta line, a hairline and the body. MarkdownView draws a safe Markdown subset as React elements (never HTML from a string), with links limited to http, https and mailto and images to consumer-resolved `photo:` ids; `inspectMarkdown` lists its headings and what it left out. Stepper is a whole-number count between − and + buttons that can also be typed, optionally with a short unit word after it. Steps is a one-page vertical stepper of a form's steps. TaskList is a setup checklist: tasks in order with a status marker, a detail line and an action each. PasteRows is a text area for rows pasted from a spreadsheet with one Select per found column choosing what it means (it parses rows and cells only). Dialog can be a full-height side panel at the inline end from md up (`placement="end"`); TableSelectCell is a table's select column, a Checkbox with a visually hidden label and an optional mixed state. Select is a labeled listbox menu. Combobox is a text input with a list of suggestions the consumer filters (an ARIA 1.2 combobox: focus stays in the input, the active option is `aria-activedescendant`). MultiSelect is several choices: a trigger that discloses a group of checkboxes. DateField is a typed date-only entry with a Scalewing-drawn calendar dialog, not the browser's date input. DateTimeField is a day and a time in a time zone the consumer names, on the same calendar beside the day's times; its zone and daylight-saving rules are pure modules (`zoned-time.ts`) on `Intl`, with no date library. CalendarButton is an icon-only Button that opens that calendar for a date shown elsewhere on the page. DateRangeButton shows a range of days and opens a calendar on the same private grid to pick a first and a last day. DocumentViewer draws a PDF from its bytes a page at a time with PDF.js (`pdfjs-dist`, an exact-pinned dependency loaded on first use, its legacy build for older browsers), with its worker entry published as `@scalewing/react/document-viewer-worker` so a consumer's worker is always the same version. Notice is a tinted note in the page's flow with a tone, a bold lead and one action. Skeleton is grey placeholder bars (text lines or list rows) in a status named by its words while content loads, still under reduced motion. LiveRegion is a status line whose changing words are announced: an always-mounted polite status or assertive alert that starts empty, its words a keyed child swapped in, drawn in Text's look or visually hidden. PersonPicker is people to choose from as large tiles (a ListGroup of `lg` tiles), with a search from 13 people that narrows them by the start of a name and the tiles scrolling inside a named region. EmptyState is a centred panel with a dashed hairline edge where a list or a page has nothing yet: a decorative glyph, a title, a muted line and actions in a wrapping row. MessageCard is a centred message on an outlined card (a muted glyph, a title, up to two lines, one button), by default an alert whose button takes the focus. FixtureRow is one pairing of two sides with a time or score between them, the centres lined up down a FixtureGroup (one grid, each row a subgrid). FixtureCard is one pairing as a small vertical scorecard inside a Card. GlyphTile is a categorical-colour square holding a white glyph. ContextSwitcher is a button showing the context in use that opens a top-layer popup to switch it (a filter combobox, a grouped listbox, footer commands). DataTable composes Table, ListGroup and Pagination into one list of rows: a table on a wide screen (with group headers over adjacent columns), ListRows on a phone (`breakpointQuery` in script) built from the columns' phone roles or the consumer's own row, with a note under a row on both widths. A TableRow's own note sits inside its first cell, and a nested row indents that cell. FigureChange is one before-and-after figure inline in a cell or under a field. PickList is a field over an always-open listbox on the page or in a Dialog; it and CommandPalette share the active row (`use-active-row.ts`) and the row's look (`css/option-row.ts`). KeyCap is a key drawn as a small cap, which Button's `keyHint` uses. PageFrame is a page's frame with a pinned foot: a bar across the top, the page in `main` scrolling with the document, and a foot stuck to the window's bottom edge on a short page too (PageFrameFoot portals a page's own actions into it). WorkstationFrame is a screen worked at all day: a header, a main and a side column exactly the window's height, only their contents scrolling over pinned feet, stacked below `md`. CommandPalette is a modal search on the top layer (a combobox field over an always-open grouped listbox, ⌘K / Ctrl+K), opened by CommandPaletteTrigger. Badge, SegmentedControl, Table, DataTable, ListGroup, BarChart, ColumnChart, LineChart, DataBar, ChartLegend, LevelGrid, Pagination, AppHeader, AppShell, ContextSwitcher, CommandPalette, ActionBar, Nav (with NavCount), NavMenu, SectionNav, and Toast are web dashboard primitives; Band and SiteFooter are web page bands, SiteHeader a public site's header, DocsLayout a public docs page's frame (grouped side links, the article at the reading width, an optional aside, a no-script disclosure below `lg`), Hero a public page's opening (eyebrow, hero-size title, lead, actions and an optional picture), and ScreenPreview a drawn stand-in for an app's screen (one image named by its label, framed as a card or a phone). Split, Dialog, Select, Combobox, and Toast are web-only.
- **`@scalewing/react-native`**: React Native components and a theme provider. No CSS class API. Button is a `Pressable`. Field is a labeled native text input. TabBar is a bottom tab list. Table is a compact row/cell layout. Accordion is a controlled disclosure with optional independent title navigation.

## CSS ownership

The stylesheet is generated from tokens by `@scalewing/react` and published inside that package (ADR 0010). A web app imports it once:

```ts
import '@scalewing/react/styles.css';
```

Consumers do not copy that CSS into application source. Bundlers pull it from `node_modules`.

Every generated `z-index` is one layer of the stacking order in `packages/react/src/css/stacking.ts`, lowest first: a sticky table head group or row label, a sticky table footer, the sticky `ActionBar`, a glass surface holding an open popup, the sticky `AppHeader`, sticky `Tabs` strip or `AppShell` page bar, then popups. Dialog and Toast sit above all of them on the browser's top layer. A new layered surface takes a layer from that table rather than a number of its own. An attached `ButtonGroup` is its own stacking context with a local order (`joinedControlOrder`: a pressed button, then the focused one) that never meets the page's layers.

`sw-padding-top-4` is spacing step `4` (16px in the default scale), not 4 pixels.

React Native has no CSS classes. The same step is `paddingTop={4}`.

## Theming

Light and dark palettes are first-class themes. Web applies them with `data-theme`, optional `data-palette`, CSS variables, and a generated document canvas (background, type, links, native text controls, and the focus ring of a programmatic focus target). Native applies them through React context and a full-screen canvas `View`. A page may opt into the grouped canvas (`ThemeProvider canvas="grouped"`, `data-canvas`), a quiet grey under white cards. Products may pick a named palette (`ThemeProvider palette` or `import '@scalewing/react/palette/<id>.css'`), overlay brand colors through `createTheme` (`colors` may be flat or `{ light, dark }`), and let users choose light, dark, or system via `colorScheme`. They do not fork the class sheet. Card defaults to `glass` (opaque white on light).

## Icons

Scalewing does not ship glyphs. Components that need a consumer pictogram take a slot (`TabBar` `icon`). Generic UI icons in products use Lucide; control chrome stays private to the component. See [ADR 0008](adr/0008-icon-slots-and-lucide.md).

## Renderers

Native Accordion owns a controlled disclosure surface and optional separate
title action. It uses native Pressables and token styles; the DOM Accordion
stays a native `<details>` disclosure. Both take the same `subtitle` prop. No renderer code or DOM API is shared.

Do not share React Native component files with the DOM package. Do not introduce React Native Web to unify them.

## Examples

`apps/gallery` is the web catalog and pre-publish QA surface. `apps/native-example` proves native public exports. They are not a token source. A new or changed public web token, class, variant, or component is not done until the gallery demonstrates the meaningful states.
