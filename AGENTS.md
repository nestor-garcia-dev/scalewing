# Repository instructions

## Hard Rules

**Do not optimize for the smallest patch. If a change would cause a module to accumulate another responsibility, refactor the surrounding structure as part of the change.**

1. Tokens and theme math belong in `@scalewing/tokens`. That package must stay pure, deterministic, and free of React, React Native, DOM APIs, and CSS-in-JS runtimes.
2. Keep renderer components thin. Map props to tokens, generated classes, or native styles. Do not invent hex values, font sizes, or spacing in JSX.
3. Do not add substantial logic to files approaching 250–300 lines without first considering a split. Treat responsibility count as the primary signal. Tests, generated CSS, declarative configuration, and cohesive token tables are not mechanical split targets.
4. Prefer named functions for token composition, class generation, contrast checks, and style mapping.
5. Keep side effects at package boundaries: writing `styles.css`, example apps, and publish scripts.
6. Do not introduce generic `utils.ts` / `helpers.ts` / `common.ts` dumping grounds.
7. Do not preserve poor structure merely to minimize diff size.
8. Do not use functional abstractions where ordinary control flow is clearer.
9. Do not share React Native components with `@scalewing/react`. Do not introduce React Native Web to fake one component tree.
10. Do not add Tailwind, NativeWind, MUI, React Native Paper, Tamagui, Gluestack, or another full CSS/component framework as the visual system.
11. Generate CSS from tokens. Do not hand-maintain a parallel class sheet.
12. New public tokens, classes, or component props are a versioned API. Additive changes need tests and docs. Removals need a changeset and a migration note.
13. Never commit credentials, npm tokens, `.env` files, or personal data.
14. Production dependencies require a written rationale in the changeset or PR description.
15. Use pnpm only. Do not bypass frozen lockfiles in CI.
16. If a task appears to require violating a hard rule, stop and ask rather than working around it.
17. Do not mark work done because files exist. Apply `docs/DEFINITION_OF_DONE.md`.
18. A new public component, utility family, or renderer is its own planned change. Do not dump a catalog in one implementation. Do not add a new public surface without a filled file in `docs/requests/`. One consumer is enough. Prefer reusing an existing surface over adding a parallel one. Public names stay generic; product copy stays in the consumer. When the same agent can write this checkout and a consumer (for example both under Dragon Tails), write the request file, then implement here following this file and `docs/DELIVERY_WORKFLOW.md`. Do not wait for a second Scalewing chat or an npm publish. Consumers verify with a local `link:` (never committed) before the pin bumps.

## Product

This repository is **Scalewing**, a design system for multiple products. It publishes:

- `@scalewing/tokens` — themes, scales, shared values
- `@scalewing/react` — DOM components, CSS generation, and the consumer stylesheet
- `@scalewing/react-native` — Expo / React Native components

Consuming apps own product copy, routing, domain components, brand overlays, and pictograms (Lucide for generic UI glyphs; custom SVG for brand marks). Scalewing owns primitives, generated layout CSS, and private control chrome. See `docs/adr/0008-icon-slots-and-lucide.md`.

Read `docs/ARCHITECTURE.md`, `docs/DELIVERY_WORKFLOW.md`, `docs/CONSUMER_REQUESTS.md`, and `docs/DEFINITION_OF_DONE.md` before changing public API, CSS ownership, or package boundaries.

The display name is Scalewing. Do not hardcode a different product name in package metadata, docs, or examples.

## Visual language

Quiet and glass-minimal, in the same family as Apple.com: system sans, generous space, large radius, hairline borders, frosted surfaces. No user-agent chrome (no blue underlined links, no Win32 controls).

- Surfaces use `theme.glass` or `colors.surface`. Light glass fill is white. Do not invent hex, extra shadows, gradients, or a blur-utility matrix.
- The generated document canvas on `[data-theme]` sets page background, type, links, and native text controls.
- Card defaults to `glass`. `outlined` and `elevated` are the exceptions.
- Native approximates glass with translucent fills. Do not add BlurView to get a literal Apple material.
- Respect `prefers-reduced-transparency` on web (already in the generated CSS).
- Generic UI glyphs are Lucide in the consumer, sized and colored from tokens. Do not publish an icon catalog.

## Coding Agent Guidelines

### Core Engineering Principles

Write code for long-term maintainability, not merely for the smallest patch.

Prefer clear module boundaries, small focused functions, explicit data flow, and testable logic.

Do not optimize for:

- minimum diff size
- avoiding refactors at all costs
- putting all logic near the call site
- eliminating every `if`, `switch`, or loop

Optimize for:

- clear ownership of responsibilities
- predictable dependencies
- testability
- readability
- low coupling
- small modules
- explicit design-system concepts

### Repository Boundaries

```text
apps/gallery ───────────┐
apps/native-example ────┼──> packages/react or packages/react-native
                        │
packages/react ─────────┤
packages/react-native ──┘
        │
        v
packages/tokens
```

`@scalewing/tokens` must not import `@scalewing/react`, `@scalewing/react-native`, React, React Native, or example apps.

`@scalewing/react` must not import `react-native`, Expo, or `@scalewing/react-native`.

`@scalewing/react-native` must not import `react-dom`, CSS files, or `@scalewing/react`.

Example apps must consume public package exports the way a real consumer would, including `import '@scalewing/react/styles.css'` on web. They must not copy Scalewing CSS into their own `src`. The gallery may import public `@scalewing/tokens` exports to document values. It must not define tokens.

#### packages/tokens

Responsible for spacing, color, type, radius, elevation, motion, theme objects, contrast checks, and `createTheme`. It contains no CSS, class names, or breakpoints.

#### packages/react

Responsible for the CSS generators, class catalog, and breakpoint token (`src/css`), DOM `ThemeProvider` (including `palette`), Box, Stack, Inline, Split, Card, Accordion, Dialog, Toast, Notice, Skeleton, EmptyState, MessageCard, GlyphTile, Text, Button, ButtonLink, CalendarButton, DateRangeButton, InfoTip, Field, FileField, PinField, PinStep, PasteRows, Article, MarkdownView, Stepper, Steps, TaskList, DateField, DateTimeField, Select, Combobox, MultiSelect, Badge, SegmentedControl, FilterChips, FilterChipsRow, Toolbar, PeriodPicker, FigureStrip, FigureChange, ShelfLabel, LabelSheet, Table, DataTable, DescriptionList, ListGroup, PersonPicker, FixtureRow (with FixtureGroup), FixtureCard, ScheduleGrid, DateToggleCalendar, BarChart, ColumnChart, LineChart, DataBar, ChartLegend, LevelGrid, PaperSheet (with PaperPage), Pagination, DocumentViewer, AppHeader, AppShell, ContextSwitcher, CommandPalette (with CommandPaletteTrigger), PickList, KeyCap, WorkstationFrame, PageFrame (with PageFrameFoot), StepPage, ItemGrid, ActionBar, Nav (with NavCount), SectionNav, Band, Hero, PageHeader, ScreenPreview (with PreviewGroup, PreviewImage, PreviewRow and PreviewTiles), SiteHeader, SiteFooter, DocsLayout, LiveRegion, and re-exporting the generated stylesheet as `@scalewing/react/styles.css` plus optional `@scalewing/react/palette/<id>.css`. `Box as="a"` is a layout link. Use Button for press actions and ButtonLink for a link drawn as a Button. Badge is not a press control; a status that is pressed is `Button variant="warning"`. FilterChipsRow is several FilterChips groups on one row that wrap or scroll sideways together, one group set apart at its end. Toolbar is a page's control row: a start and an end on one line, a row each on a phone. PeriodPicker is a period as one field, steps either side, a menu of periods and a custom-range entry. FigureStrip is a period's figures as one card of columns with equal rows. FigureChange is one before-and-after figure inline (an arrow between two figures, a was line under a field, or the old one struck), its direction in words, its arrow and its tone. DateTimeField is a day and a time in a time zone the consumer names: DateField's calendar beside the day's times and typed words, its value an instant, or a day alone that stands for a consumer-named first time. DataTable is a list's rows as a Table on a wide screen and ListRows on a phone (below `md`), every word the consumer's: every row bounded with its total pinned, or a page at a time with Pagination (a more button on a phone), columns grouped under a shared header on a wide screen and given a phone role (title, subtitle, figure, a labelled fact, hidden) or laid out as a phone grid of cells, a note under a row on both widths, and with `selection` a check column whose header box chooses every row the list holds across its pages (a box at each row's end on a phone), the chosen keys the consumer's. ShelfLabel is one shelf label laid out from its fields at its real size (a Letter sheet's 2.75 × 1.25 in. tag, a 2.4 × 1.25 in. roll tag, or a sign of a Letter page), drawing UPC-A and EAN-13 bars itself as SVG (from `shelfBarcodeBars`, which gives a consumer the same bars as data) and a case's 14 digits with no bars. LabelSheet is Letter pages of labels at their real size: 3 × 8 tags with dotted cut lines from a start position, a sign a page, or the test sheet of cut lines and rulers, printed alone on a named page set to Letter with no margin. A TableRow takes a note under its first cell and can be nested under the row above. Split is a start pane with a drag separator. Accordion is a native details disclosure in page flow. Dialog is a modal on the native top layer, centred, (`placement="end"`) a full-height side panel from md up, or (`placement="top"`) anchored under the window's top edge and over a WorkstationFrame's main column; with `tabs` its title, tabs and footer stay put and only its body scrolls, and `fillHeight` holds one height whatever its content, its footer on its bottom edge. PasteRows is rows pasted from a spreadsheet: a text area and one Select per found column choosing its meaning; it parses rows and cells only. Toast is an auto-dismiss confirmation on the popover layer and does not trap focus. ActionBar is a page's actions on a glass bar stuck to the viewport bottom. Select is a labeled listbox menu. CalendarButton is an icon-only Button that opens DateField's calendar for a date the page already shows. DateRangeButton shows a range of days and opens a calendar to pick a first and a last day (a popover with presets and two months, a bottom sheet on a phone). InfoTip is an icon-only Button whose only job is to show its tip, which a press opens (a toggletip on Tooltip's bubble). DescriptionList pairs terms with their details in rows (a `dl`), in a term column or `spread` with each detail at its row's end. ListGroup is rows in one list with hairlines between them (ListRow: a title, a detail, a value, a leading mark, an unread dot, a tag, an action beside the row outside its press area, and a note across it, the title and detail optionally cut to one line each; the whole row a button or link with a chevron, a choice with a check, or a statement), bounded to a row count with a pinned footer, or laid out as tiles (bounded too, the grid scrolling), its rows optionally 56 px tall. PersonPicker is people to choose from as large tiles (a ListGroup of lg tiles, a button each), from 13 people with a search that narrows them by the start of a name and the tiles scrolling four rows at a time or as many whole rows as the window has room for, its first tile focused on mount. FileField is one file chosen with the picker or dropped, handed to the consumer as a `File`. PinField is a code of a fixed number of digits that is never shown: dots, one real input that holds a mask and never the digits, a count announced politely, and an optional pad of keys. PinStep is the step where someone enters a PIN on a shared screen: an optional ghost back, a short line over the heading, PinField with its pad and the focus, a spinner and status line while busy, an optional ghost action under it. Stepper is a whole-number count changed with − and + or typed (one spin button tab stop), optionally with a short unit after it. Steps is a one-page vertical stepper: a form's steps in order, the current one open, done ones folded with Edit, and with `complete` a finished form's last step checked. TaskList is a setup checklist: tasks in order, each a status marker (done, next, todo, waiting), a title, a muted detail and an action at the row's end, its status word read after the title. BarChart is a labeled horizontal magnitude chart. DataBar is a decorative range bar in a table cell or list row, beside the figure it draws. ChartLegend is a chart's key, a list of swatches and their words in the charts' shared tones. LevelGrid is rows by columns of cells at one of four levels (a table of level tiles, optional values, a key), turned on a phone. ColumnChart is columns per category, stacked or grouped, with an optional line on its own scale, drawn for its measured width with its figures in a hidden table. LineChart is a value by date, straight or in steps, with markers, on the same plot parts. DocumentViewer draws a PDF from its bytes a page at a time with PDF.js (`pdfjs-dist`, loaded on first use; its worker entry is the `./document-viewer-worker` export). PaperSheet is a document on Letter pages at their real size, each a PaperPage (a head, the content and a foot inside half an inch of margin, the consumer deciding what goes on each page and writing its number), printed alone with printOnly the way LabelSheet prints labels. Pagination is previous and next steps through a list shown a page at a time, in a labelled `nav`. SectionNav is the navigation between one area's sections, a labelled `nav` of links. Band is a full-width stretch of the page in one fill (surface, subtle, or the dark inverse band, inside which the theme's words and accent read in onInverse), its content in a centred column. Hero is a public page's opening: an eyebrow, the hero-size title (its h1), a lead and actions, with an optional picture beside the words from md. PageHeader is a workspace page's opening: an optional link back, the heading-size title (its h1) with a muted subtitle, actions at its row's end and a row below. ScreenPreview is a drawn stand-in for an app's screen on a public page: a figure whose screen is one image named by its label, rows in groups and small tiles, framed as a card or a phone (20rem from md). SiteHeader is a public site's header: destinations in a row from lg, a native details menu below it that works with no script (the compact actions hidden while it is open), an optional search (a field from lg, a no-script full-window popover below it, results left to the consumer's script), an optional skip link first, and while sticky the document's scroll padding clearing it. SiteFooter is a public site's footer on the inverse band: brand, tagline, named link groups and a bottom row, its links (and a link that is all of a bottom-row slot) the 44 px target on a coarse pointer. DocsLayout is a docs page's frame on a public site, centred on SiteHeader's bar: grouped links at the start (sticky from `lg`), the article at the reading width, an optional aside at the end from 80rem, and below `lg` the same links in a native details disclosure that works with no script. AppShell is a web workspace's frame: a pinned side navigation of grouped destinations beside the page (`main`), a rail of glyphs on a narrower window, and a top bar whose menu opens the same navigation in a modal drawer, optionally led by a skip link to `main`. ContextSwitcher is a button showing the context in use that opens a popup to switch it: an optional filter, the options in groups as a listbox, footer commands. Skeleton is grey placeholder bars in a named status while content loads. LiveRegion is a status line whose changing words are announced: an always-mounted polite status or assertive alert that starts empty, its words swapped in, drawn in Text's look or visually hidden. EmptyState is a centred dashed panel where a list or page has nothing yet: a decorative glyph, a title, a muted line, numbered steps and actions. MessageCard is a centred message on an outlined card where a screen cannot go on: a muted glyph, a title, up to two muted lines and one button, by default an alert whose button takes the focus. FixtureRow is one pairing of two sides with the time or score between them (or two score boxes to type one), in a FixtureGroup whose rows share one grid, optionally led by a named issue flag and followed by an action, with a part under it. FixtureCard is one pairing as a small vertical scorecard for inside a Card: the sides stacked, a score box at each one's end. ScheduleGrid is items in a grid of rows by columns moved between cells by drag, press then press, or keys, the consumer deciding every drop. DateToggleCalendar is month grids whose days toggle on and off. PickList is a field over an always-open list to pick one row from, in a Dialog or on the page. KeyCap is a keyboard key drawn as a small cap (Button's keyHint). WorkstationFrame is a screen worked at all day: a header over a main and a side column, exactly the window's height, only their contents scrolling over pinned feet, one scrolling column below md. Its main content is optionally a gate (`mainAlign="center"`), 35rem wide and centred on both axes. `mainAlign="top"` is the same column anchored at the main column's top, level with the side's first line. StepPage is one full page of a stepped task, native's twin, alone on its page: progress with a close mark, the `h1`, the questions, one solid action and a quiet line with Back. PageFrame is a page's frame with a pinned foot: an optional bar across the top, the page in `main` scrolling with the document, and a foot that stays at the window's bottom edge on a short page too; PageFrameFoot draws a page's own actions in that foot from anywhere inside the frame. CommandPalette is a top-layer search: a modal dialog with a field over an always-open grouped listbox of results, opened by its trigger or ⌘K / Ctrl+K.

#### packages/react-native

Responsible for native `ThemeProvider` (including `palette`) and the matching
layout primitives plus Button (`Pressable`), Field (`TextInput`), DateField, Calendar,
TimeField, WheelField, Stepper, StepperRow, Progress, Bracket, MatchCard, SummaryCard (with SummaryGrid), MultiSelect, SingleSelect, TabBar, Table, Accordion, ActionRow, and StepPage. Spacing uses token steps as props, not CSS class names.
Accordion has controlled disclosure with optional independent title navigation.
Select, Dialog, Split, and Toast are web-only.

#### apps/gallery and apps/native-example

Responsible for demonstrating public exports. `apps/gallery` is the web catalog and pre-publish QA surface. They are not a design-system source of truth. Gallery sample copy is animals and habitats, not a consumer product.

### Functional Core, Imperative Shell

Token composition, class catalogs, contrast ratios, and style mapping should be pure functions. Filesystem writes, React rendering, and publish steps stay at the edges.

### Function Design

Functions should normally have one clear responsibility. Extract when a block is a distinct concept, is repeated, mixes orchestration with calculation, or deserves independent tests.

### File Size and Module Discipline

Aim for most source files to remain below ~200 lines. Review files approaching ~250 lines for responsibility creep. Prefer domain-oriented names such as `spacing-classes.ts` or `create-theme.ts`.

### Abstraction Rules

Create abstractions for real concepts: themes, scales, class catalogs, style mappers, and renderer adapters. Avoid one-line wrappers with no semantic value.

### Side Effects

Keep side effects near system boundaries: writing generated CSS, example app bootstraps, and npm publish.

### Error Handling

Fail closed on invalid theme overrides: unknown color keys, empty color values, or incomplete required palettes. Do not silently drop required semantic colors.

### Testing

Prefer testing token and mapping logic without rendering when the behavior is pure. Renderer tests cover semantics, class/prop mapping, accessibility, and theme switching.

### Refactoring Expectations

When adding a token or component, inspect surrounding structure first. Do not preserve a hand-written CSS sheet to minimize diff size.

### Before Finishing a Change

Check:

- Is token math in `@scalewing/tokens`?
- Did CSS classes come from the generator?
- Did this change grow a file that should have been split?
- Are public API changes tested and documented?
- Could the core logic be tested without React Native or a browser?

## Nested agent rules

| Path                              | Purpose                         |
| --------------------------------- | ------------------------------- |
| `packages/tokens/AGENTS.md`       | Pure shared token values        |
| `packages/react/AGENTS.md`        | DOM renderer                    |
| `packages/react-native/AGENTS.md` | Native renderer                 |
| `apps/gallery/AGENTS.md`          | Web gallery; animal sample copy |
| `apps/native-example/AGENTS.md`   | Native consumer demo            |

**Precedence:** nested files must not contradict the root. On conflict, the root wins.

**Staleness:** changes to package boundaries require updating the affected `AGENTS.md` in the same MR.

## Working agreements

- Use `pnpm` and workspace packages.
- Keep packages separately publishable.
- React and React Native are peer dependencies of the renderer packages.
- `@scalewing/react`'s runtime dependencies are `@scalewing/tokens`, `pdfjs-dist` 6.4.299 (DocumentViewer, loaded on first use) and `markdown-it` 14.3.3 (MarkdownView), the two third-party ones owner-approved for Teisoro F-014 with their rationales in the CHANGELOG (rule 14).
- Packages release independently with semantic versioning from `1.0.0`, one changeset per affected package and one per-package release tag (`tokens-v…`, `react-v…`, `react-native-v…`). A tokens changeset states additive or breaking and needs both renderer agents' sign-off. See `docs/adr/0009-independent-package-releases.md`.
- Every agent works in its own git worktree on its own branch and reaches `main` only through a reviewed pull request. The shared checkout at `/Users/neto/projects/scalewing` stays on a clean `main`: do not edit it or switch its branch. See `docs/CONTRIBUTING.md`, "Working in parallel".
- Do not auto-publish every merge. Releases use Changesets and an explicit GitHub Actions dispatch. See `docs/CONTRIBUTING.md`.
- Reserve and use the `@scalewing` npm scope. If the scope is unavailable, stop and choose a new name rather than silently renaming packages.

## Quality gates

Run focused package checks while developing:

- `pnpm --filter @scalewing/tokens test`
- `pnpm --filter @scalewing/react test`
- `pnpm --filter @scalewing/react-native test`

Run `pnpm check` before declaring a cross-package change complete. `pnpm check:package <tokens|react|react-native>` is the scoped gate used at release time.

## Code review rules

Before committing code, use an independent read-only Bar Raiser reviewer.
The project agent definition, including the reviewer model and reasoning effort,
is `.codex/agents/bar-raiser.toml`. When spawning directly, read both settings
from that file and pass only the review assignment, not the full chat. Do not
copy the model or effort into another instruction. If the configured model is
unavailable, ask before substituting one.
Review the exact staged diff against the owning consumer requests and these
rules. Resolve blockers and required changes, then re-review the staged result
before committing. Never let the implementing agent approve its own work.

- Flag React Native imports in `@scalewing/react`.
- Flag React DOM or CSS class APIs in `@scalewing/react-native`.
- Flag hand-written CSS that should have been generated.
- Flag consumer examples that copy Scalewing CSS into app source.
- Flag new production dependencies without a rationale.
- Flag production modules grown past ~300 lines with multiple responsibilities and no structural reason.
- Flag logging of tokens or credentials.
- Flag arbitrary-value utility classes (`sw-padding-top-13px`).
- Flag adding Tailwind or another utility framework.
- Flag a glass-utility matrix or a second visual skin beside the generated canvas.

## Build for the next maintainer

Work for an engineer, or an agent session, that starts 4 or 9 months from now with only this repository. They must be able to find what exists, why it is that way, and how to change, verify, and undo it. Nothing may depend on chat history, agent memory, or one person's recollection.

- Cloud resources and their permissions, where this project has any, are code (Terraform, or the infrastructure tool the project already uses). Never create or change one by hand; when that is unavoidable (an account, a secret value, an emergency fix), record it in the repository the same day: what, why, where, and how to undo it. Never record the secret itself.
- A recurring or recovery operation (release, deploy, rollback, restore, rotate a key, regain access) has written steps with exact commands and the expected result.
- A decision that is costly to reverse is recorded with its reasons and the options rejected. Other surprising choices get a short comment saying why, beside the code.
- Update the docs in the change that makes them wrong. State what is planned and what exists separately.
- Prefer the plainer, standard tool that is easier to hand over.
