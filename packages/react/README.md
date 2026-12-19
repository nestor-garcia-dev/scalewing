# @scalewing/react

DOM components plus the generated Scalewing stylesheet.

```ts
import '@scalewing/react/styles.css';
import '@scalewing/react/palette/cerulean.css';
import {
  Accordion,
  ActionBar,
  ActionMenu,
  CommandPalette,
  CommandPaletteTrigger,
  ContextSwitcher,
  AppShell,
  BarChart,
  ChartLegend,
  ColumnChart,
  LineChart,
  DataBar,
  Box,
  Button,
  ButtonLink,
  CalendarButton,
  DateRangeButton,
  Card,
  Checkbox,
  PasteRows,
  RadioGroup,
  SectionNav,
  Skeleton,
  Spinner,
  Pagination,
  Progress,
  Tooltip,
  InfoTip,
  Separator,
  Band,
  Hero,
  ScreenPreview,
  PreviewGroup,
  PreviewImage,
  PreviewRow,
  PreviewTiles,
  SiteFooter,
  SiteHeader,
  DocsLayout,
  DescriptionList,
  DescriptionItem,
  EmptyState,
  MessageCard,
  FixtureCard,
  FixtureGroup,
  FixtureRow,
  ScheduleGrid,
  DateToggleCalendar,
  ListGroup,
  ListRow,
  PersonPicker,
  LiveRegion,
  MarkdownView,
  DenominationGrid,
  FigureChange,
  LabelSheet,
  ShelfLabel,
  FilterChips,
  Grid,
  DateField,
  DateTimeField,
  Field,
  FileField,
  PinField,
  PinStep,
  Article,
  Stepper,
  Steps,
  Step,
  Select,
  Switch,
  Split,
  Stack,
  Text,
  ThemeProvider,
} from '@scalewing/react';

<ThemeProvider colorScheme="system" palette="cerulean">
  {children}
</ThemeProvider>
```

`colorScheme` is `"light"`, `"dark"`, or `"system"` so product users can switch. Each named palette already has a light pair and a dark pair. Brand overlays may be a flat `colors` map or `{ light, dark }` so both schemes are declared once.

`canvas="grouped"` (opt-in; `themeCanvases`, default `"default"`) sets the page on a quiet grey so white cards stand apart, as a report or a settings page that groups its content in cards: in the light scheme the background with a little of the muted colour, in the dark scheme the background itself, which is already darker than the surface. It writes `data-canvas="grouped"` on the themed node (set the attribute yourself on a `data-theme` node without `ThemeProvider`); a nested `ThemeProvider canvas="grouped"` paints a grouped region. The text and muted colours keep 4.5:1 or more on it in every palette.

The accent does not keep 4.5:1 on the grey in every palette, so keep links and accent words in the cards. An unknown value throws a `RangeError`.

```tsx
<ThemeProvider canvas="grouped" colorScheme="system">
  <Card padding={4}>North colony</Card>
</ThemeProvider>
```

`frame="site"` (opt-in; `themeFrames`, default `"none"`) makes the themed node a public site's page: a column at least the window's height (the canvas already keeps that height) whose last child is pushed to its foot, so a page shorter than the window still has its footer at the window's foot. It writes `data-frame="site"` on the themed node. Put the header, `main` and footer as the provider's direct children, the footer last: anything rendered after it as a direct child (a live region, a toast host) would take the footer's place at the foot, so put those inside `main`. An unknown frame throws a `RangeError`.

```tsx
<ThemeProvider frame="site" colorScheme="light">
  <SiteHeader … />
  <main>…</main>
  <SiteFooter … />
</ThemeProvider>
```

`displayFace="condensed"` (opt-in; `displayFaces`, default `"system"`) sets a page's titles, the `hero`, `display`, `headline` and `heading` text, in the tokens' condensed face (`displayFaceFamilies.condensed`: Barlow Condensed, falling back to the platform's narrow sans) with no negative tracking, for a page that should read like a fixture board or a poster. Body text, labels and controls keep the system face. Scalewing ships no font files: load Barlow Condensed yourself, self-hosted (for example from `@fontsource/barlow-condensed`). It writes `data-display-face="condensed"` on the themed node; a page rendered without `ThemeProvider` sets that attribute on its `data-theme` node itself. Every title under it changes, so `Hero`, a section's `headline` and a `Card` or dialog title in those variants take the face too; a nested `ThemeProvider` cannot turn it back to `system` (that value writes no attribute), so set it once at the page's root. An unknown face throws a `RangeError`.

```tsx
<ThemeProvider displayFace="condensed" frame="site" colorScheme="system">
  …
</ThemeProvider>
```

```html
<div class="sw-padding-top-4 sw-padding-x-4"></div>
```

Import the CSS once at the application entry. Do not copy it into your source tree. Optional: import one `@scalewing/react/palette/<id>.css` file after it, or set `data-palette` on the `data-theme` node. React apps can set `palette` on `ThemeProvider` instead.

`Box` `border` draws a hairline in the `border` color token: `border` (or `border={true}`) is solid, and `border="dashed"` is dashed (the generated `sw-border` and `sw-border-dashed` classes; a `style` you pass still wins), for a space to fill in by hand such as a blank on a printed form. `border="bottom"` draws only the hairline under the box (`sw-border-bottom`, solid), for a full-width bar such as a sub-navigation strip under the header; give it `background="surface"` to read as a band. It does not make the box look or act like an input. Every `Box`-based component takes it.

`AppHeader` is the page's top chrome, sticky by default (`sticky={false}` leaves it in flow). Its default `appearance="glass"` is a rounded frosted card. `appearance="bar"` (`AppHeaderAppearance`, `appHeaderAppearances`) is a full-width band of the solid surface with the border hairline under it: no blur, no rounding, no side or top border, the same under Reduce Transparency, and the hairline kept in forced colors. Set it against the page's edges (no side gutter round it) and put the gutter inside it. `controlRow` (`AppHeaderControlRow`, `appHeaderControlRows`: `xs`, `sm` or `md`, off by default) says the header holds one row of controls of that size, so it keeps one height as they come and go (nothing, a Badge, a Button): its content box, inside its padding, is at least that control height on a fine pointer (from the same control variables as the Button size, so the compact density steps it too) and the 44 px touch target on a coarse pointer, where every Button grows to it; the content is centred on the block axis. Put the gutter on the header's own padding (`paddingX`, `paddingY`), not on a Box inside it, or that Box's padding adds to the row. A Box `hideBelow`/`hideFrom` still hides it. A `ref` reaches its `header` element. An unknown `appearance` or `controlRow` throws a `RangeError`.

`Box hideBelow="md"` hides a region under 48rem and `hideFrom="md"` hides it at 48rem and wider, so a product can swap a wide layout for a narrow one without its own stylesheet. They also take `lg` (64rem), for content that fits only from a laptop up, such as a row of labelled destinations that a tablet shows as glyphs (name each glyph-only control, for example with `Tooltip relationship="label"`); the layout props keep `md`. `breakpointQuery('below', 'lg')` returns the query a hide class uses (`not all and (min-width: 64rem)`), for an app whose script must follow the same width. An unknown breakpoint throws a `RangeError`. Hidden regions leave the accessibility tree; do not use this to protect data. `Box as="a"` is a layout link. Use `Button` for press actions. `Box as="a" link="quiet"` (opt-in; `link="accent"`, the default, is the canvas link) is a title that opens something, such as a table row's title: it keeps the surrounding text's colour at weight 600 (`sw-link-quiet`) and is underlined on hover and keyboard focus. Its weight is the non-colour cue WCAG 1.4.1 asks for (axe's `link-in-text-block` passes it on colour, the same colour and background as its text, or on its weight; the weight is what keeps it visibly a link), so use it in text lighter than 600. In text already at 600 the quiet look has no cue: an accent link there needs at least 3:1 contrast against the text. `Box as="a" link="inline"` (opt-in) is a link inside a sentence, such as a docs paragraph: the accent colour, always underlined (`sw-link-inline`), so it never depends on colour alone, wherever the accent falls under 3:1 against the words around it (axe's `link-in-text-block`, WCAG 1.4.1). The line is 1 px, 0.18em below the baseline, in the accent at 60 %; hover and keyboard focus draw it in the full accent at the focus ring's width, and the words stay in the accent (the canvas link's hover turns them the text colour). Focus keeps the canvas focus ring, forced colours paint the words and the line in the system link colour, and `external` adds its arrow after the underlined words. Use `inline` in running text, `quiet` for a title that opens something, and the default canvas link for a link that stands alone. `link` on a box that is not `as="a"` throws a `TypeError`, an unknown value a `RangeError`. `Box as="a" external` (opt-in) opens the address in a new tab: it sets `target="_blank"` (always), adds `noopener noreferrer` to your `rel` words (each once), draws a decorative arrow (↗, `sw-link-external-mark`, `aria-hidden`) right after the words with no space, so it never wraps alone, and reads `newTabLabel` after the link's name from a visually hidden span ("Check the marsh map (opens in a new tab)"). The arrow is drawn with borders in the link's colour (accent, the hover colour, a quiet link's, an inline link's), so forced colours keep it, and is mirrored in right-to-left text. `newTabLabel` is your words in your language; it is required with `external` (blank throws a `RangeError`) and refused without it (`TypeError`); `external` on a box that is not `as="a"` throws a `TypeError`. `Field` associates a native `<input>` or `<select>` with a label and token gap; native text controls inherit the generated document canvas. `Steps` is a one-page vertical stepper: an `ol` of `Step` panels in order, numbered by their place, a line joining each marker to the next (in the success color below a done step). A `Step` takes `status` (`'upcoming' | 'current' | 'done' | 'error' | 'skipped'`) and `title` (a heading at the list's `headingLevel`, 2 by default, or the step's own). The current step is open with its `children` and has `aria-current="step"`; an error step stays open with a "!" marker. A done step folds to one line: a check, the title, its `summary` (truncated from `md` up; below it the summary takes its own line under the title, lined up with it, and wraps there, so a phone shows it whole; pass it as text, since below `md` it is drawn under Edit, which follows it in the document) and, with `onEdit` and `editLabel`, a ghost small `Button` at the end named by its label and the title ("Edit The site"). A step ahead is greyed with its number in a ring; a skipped step is greyed with its `skippedReason` after the title (pass your own separator, such as "· not needed"). A folded step's heading ends in its status word for assistive technology (visually hidden; English by default, `labels` on `Steps` takes your words): its name is one visually hidden line, the title, a comma and the word ("The site, Done"), and the drawn title is `aria-hidden`, because a browser lays a hidden box out as a block and would put a space before the comma ("The site , Done"). The step's region and its Edit button are still named by the drawn title. A current step, and a skipped step showing its reason, draw and read their words as they are. The heading's text content now holds the title twice (drawn, then in the spoken line), so a test reading a folded heading's `textContent` or finding its title with a pattern (`getByText(/The site/)`) finds both: query headings by role and name (`getByRole('heading', { name: 'The site, Done' })`). Copying a folded heading, or finding its title in the page, meets the words twice too. The comma after the title is Scalewing's, as before; the word is yours. When a step becomes current from a folded state (upcoming, done or skipped), focus moves to its heading, a programmatic focus target; if several do in one update, the first in the list takes it. A first render, a move between current and error, and a step that turns to error leave focus alone: after a refused submit, move focus to the first invalid field yourself, as with `Field`. An error step has no `aria-current`; its heading's status word says it needs attention. Scalewing holds no order rules: the consumer sets each step's status. `Steps open` (off by default) keeps every step open at once, for a form whose sections are all filled on one page: each step shows its `children` whatever its status, inside a `section` named by its title (a region, class `sw-steps-region`), every title at the open size; the marker still follows the status (a number to fill, a check when done, "!" in error, a grey ring and muted title when greyed, such as after a blocking step), no step is `aria-current`, and no step takes focus when its status changes. `titleDetail` (opt-in) is muted words after an open step's title, on its line, such as "Optional" on a step a person may skip, or "Wetlands done · Woodlands empty" on a step with a part per habitat: the label size at the body's weight in the muted colour, a space-2 after the title on its baseline, or on a line of their own under the title where they do not fit beside it (a long title on a phone), never past the panel (a long word breaks). They are drawn while the step is open (current or error, or every step of an open list, with fields or without) and stay as the step turns done in an open list; a folded step draws its summary or reason instead. They sit outside the heading, so the heading's name stays the title (and its status word) and a heading list reads the titles alone; an open list's region keeps the title as its name and is described by the words, read as a person enters it, and in a stepped list they follow the heading in reading order. Write your own separators inside the words; Scalewing draws only the gap after the title. The words share a skipped step's reason's muted colour, not its size: a reason is part of the title, these are a note beside it. Give a step its `titleDetail` from its first render: setting or clearing it later moves the heading into or out of the title line, which remounts it (and drops its focus if it has it). A blank `titleDetail` throws a `RangeError`. Pass the `Step`s as direct children (a Fragment around several would share one number). A `Step` outside `Steps`, a Fragment child, a blank title or reason, an unknown status or heading level, `onEdit` without `editLabel`, or a blank status word throws a `RangeError`.

```tsx
<Steps aria-label="Heron survey">
  <Step
    status="done"
    title="The site"
    summary="North marsh"
    editLabel="Edit"
    onEdit={() => setCurrent(0)}
  />
  <Step status="current" title="The count">
    {fields}
  </Step>
  <Step status="upcoming" title="Review" />
</Steps>
```

`Steps complete` (opt-in, since 2.12.0) says the form is finished: the step left `current` (its last, open on what came of it, such as an import's figures) keeps its fields open but draws a done step's check on the success fill in place of its number, and its status word (`labels.done`) is read after its title, so every marker of a finished flow is a check. A step in `error` keeps its `!`. New class `sw-steps-complete`.

`TaskList` is a setup checklist: an `ol` (with `role="list"`, which Safari drops from a list without bullets) named by `label` holding one row per item of `items`, in order, a hairline between rows. Each item is `{ id, title, detail?, status, action? }` (`TaskListItem`): `status` (`taskListStatuses`: `'done' | 'next' | 'todo' | 'waiting'`, type `TaskListStatus`) draws a 24 px marker hidden from assistive technology, a different shape for each so colour is never the only cue: `done` a check on the success fill, `next` an accent ring round an accent dot, `todo` the grey hairline ring of a step ahead, and `waiting` a lock in the muted colour (waiting is not work that needs the person, so it is grey, not the warning amber). Then the `title` (label type, a waiting task's muted at the body weight), a muted caption `detail` under it, and `action` at the row's end, such as a small `Button`; the marker and the action sit on the row's middle, and on a narrow column an action that would leave the words less than half the row wraps to a line of its own at the row's end. Each title is read with its status word after a comma, as one visually hidden line ("Season, Done"; the drawn title is `aria-hidden`, as in a folded `Step`), then the detail, then the action. The words are English by default (`defaultTaskListLabels`: Done, Next step, To do, Waiting); `labels` (`Partial<TaskListLabels>`) takes yours, any you leave out or pass as `undefined` staying English. A row's text content holds the title twice (drawn, then spoken), so find a task in tests by its spoken line or by role. `action` may be a function given `{ titleId }`, the id of the drawn title, for the action's `aria-describedby` (or its `aria-labelledby` with its own id), so two "Change" buttons are told apart by their tasks out of the list. Scalewing holds no order rules and adds no `aria-current`: you set every status, and which action is the page's primary (the next task's, by convention) and which are `neutral`. On a coarse pointer the row's Buttons are 44 px like every Button, so rows grow. Forced colours draw every ring as a `CanvasText` border (the next one `Highlight`) and keep the check, dot and lock, which are borders. A blank `label`, status word, id, title or `detail`, a repeated id, or an unknown status throws a `RangeError`; an empty `items` draws an empty list. Other `ol` attributes (`className`, `id`, `data-*`, `aria-describedby`) pass through.

`TaskList` `numbered` (opt-in) draws each open task's place in the list (1, 2, …) inside its marker, so a step can be pointed at: a `todo` task's number in the muted colour on its grey ring, the `next` task's in the accent on the accent ring with its dot dropped (`CanvasText` in forced colours); `done` and `waiting` keep the check and the lock. The numbers are drawn only, as the list's own order says them. `actionBelow` (a layout breakpoint, `md`) moves each action, below that width, to a line of its own under the task's words, from where they start to the row's end, its control stretched to fill it: one full-width button per task on a phone. An unknown breakpoint throws a `RangeError`. New classes `sw-task-list-numbered`, `sw-task-list-action-below-md`.

`TaskList` `equalRows` (opt-in) gives every row at least the height a row with an md `Button` has, so a task with an action and a task without one are the same height: a plain list of steps, such as a day's close, keeps even rows as its one action moves down it. A row whose words wrap further still grows.

```tsx
<TaskList
  label="Get the spring survey ready"
  labels={{
    done: 'Listo',
    next: 'Siguiente paso',
    todo: 'Pendiente',
    waiting: 'En espera',
  }}
  items={[
    {
      id: 'site',
      title: 'The site',
      detail: 'North marsh',
      status: 'done',
      action: ({ titleId }) => (
        <Button
          size="sm"
          variant="neutral"
          aria-describedby={titleId}
          onPress={change}
        >
          Change
        </Button>
      ),
    },
    {
      id: 'count',
      title: 'The count',
      detail: 'Count the herons at dawn',
      status: 'next',
      action: (
        <Button size="sm" onPress={count}>
          Start counting
        </Button>
      ),
    },
    {
      id: 'report',
      title: 'Send the report',
      detail: 'Needs the count',
      status: 'waiting',
    },
  ]}
/>
```

`Select` is a labeled listbox menu when the open list must match the canvas.

`Field` supports optional `description`, `error`, and `required` on one native input, select, or textarea child. It preserves an existing `aria-describedby` and appends a stable ID for the hint, or for the error, which replaces the hint on screen while it is supplied. `error` sets `aria-invalid` and token-owned invalid styling. The error sits in a polite live region (`aria-live="polite"`) that is always rendered, empty while there is no error, so an error that appears while the person types, or after a submit, is announced once, politely, when its text is swapped in; it is never `role="alert"`, so a submit that finds several errors does not fire several assertive alerts at once. Empty, the region takes no room in the layout. The consumer owns validation and localized messages, and after a refused submit it moves focus to the first invalid control (or to one form-level summary). `Checkbox`, `RadioGroup` and `DateField` expose their `error` the same way. `invalid` marks the control invalid the same way (`aria-invalid` and the danger border, `Mark` in forced colors) without a message of its own, for fields whose one error is shown elsewhere, such as a count that adds up to nothing under a group of count fields: point each control's `aria-describedby` at that message so it is read with the field. The field's own polite region stays empty and its `description` stays on screen; `error` implies `invalid`. Passing `invalid`, even `invalid={false}` but not `invalid={undefined}`, needs one native control child and throws a `TypeError` on the first render otherwise, so a form learns it while the fields are valid, not on its first failed submit. `error` keeps its rule: it needs the native control only while it holds a message. `invalid` is `Field`'s only: `DateField`, `Select` and the other controls with `error` do not have it yet.

`requiredMark="hidden"` (default `"visible"`; `requiredMarks`, `RequiredMark`) leaves out the label's `aria-hidden` " *" on a required `Field`, `Select`, `DateField`, `Combobox` or `FilterChips`, for a form that marks nothing as required (or marks the optional fields instead). The control stays required (native `required` or `aria-required`, or, on a `DateField` with `entry="calendar"`, its `labels.required` word), so assistive technology still hears it; say in the form's words which fields must be filled. An unknown value throws a `RangeError`.

`Field` `changed` marks a value the person changed from a saved one, such as a field in a correction: the control's border, or an adorned field's frame, takes the accent color a hairline thicker (an inset shadow, so nothing moves; `Highlight` in forced colors), and its fill takes a 12 % accent tint over its own background, so a changed field reads apart from the focused one, whose ring never tints. The value keeps 4.5:1 or more on the tint in every palette; the tint is on text controls and selects (not a range, color or file input), a select's chevron stays where its size puts it, while a placeholder shows the fill stays plain, on the tint an adorned field's prefix and suffix take the text color, and forced colors drop the tint. It is a cue beside the words, so say what the value was in `description`; it sets no ARIA state, and `invalid` and `error` win over it. Like `invalid`, passing it, even `false` but not `undefined`, needs one native control child from the first render (a `TypeError` otherwise).

```tsx
<Field invalid={countIsZero} label="$1 bills">
  <input aria-describedby={countIsZero ? countErrorId : undefined} />
</Field>
```

`Field` `descriptionTone="warning"` (default `"muted"`; `fieldDescriptionTones`, `FieldDescriptionTone`) draws the `description` in the warning ink (the warning colour moved halfway to the text colour, 4.5:1 or more on every backdrop in every palette; the ink a toned read-only value and a `ListRow` warning value take) after a small alert glyph a space-4 square (private chrome, `aria-hidden`, centred on its first line), for a hint that needs the person but is not an error, such as a number another row already has. It stays the control's description (`aria-describedby`, after any ids the control already lists) and sets no invalid state: no `aria-invalid`, no danger border, nothing announced. `error` still replaces it on screen, and is the only way to mark the field invalid. In forced colors the words and glyph take `CanvasText` (an error takes `Mark`), so the glyph is the cue. It works at every `size`, including `xs` in a table cell. An unknown tone throws a `RangeError`. New classes `sw-field-description-warning`, `sw-field-description-glyph`.

```tsx
<Field
  description={twin ? `${twin} also wears ${band}` : undefined}
  descriptionTone="warning"
  label={`Band number for ${bird}`}
  labelVisuallyHidden
  size="xs"
  width="xs"
>
  <input inputMode="numeric" value={band} onChange={setBand} />
</Field>
```

Every press control and link takes an explicit `tabindex="0"`: `Button` (and the controls built on it, `CalendarButton` and `InfoTip`), `CommandPaletteTrigger`, `Box as="a"` with an `href`, `SectionNav` links, a link or button `FixtureRow`, `AppShell` links and its menu and close buttons, the `Select`, `MultiSelect`, `ActionMenu` and `ContextSwitcher` triggers, `CommandPaletteTrigger` (and a `ContextSwitcher`'s listbox while it holds focus), `SegmentedControl` items (every item, as outside Safari: its arrow keys change the value, not the focus, so it is not a roving group), `DateField`'s calendar button and month steps, a search `Field`'s clear button, a `Table`'s sort and `TableCell onPress` buttons, `Checkbox`, `Switch`, and the checked radio of a `RadioGroup` or `FilterChips` (the first enabled one while none is; the others keep no `tabindex`, so each browser's arrow-key group rule stands). Safari's default (its "Press Tab to highlight each item" setting off) leaves a button, a link, a checkbox and a radio out of the Tab order unless it carries one, so a Safari user would Tab past them; the explicit `0` gives them the order every other browser already does. A `tabIndex` you pass wins, and controls that are deliberately no tab stop keep their `-1`: a `Stepper`'s − and +, and a roving item (a `Tabs` tab, a menu item, a calendar day, a `DateToggleCalendar` day, a `ScheduleGrid` cell) other than the current one. A `<summary>` is already in Safari's order and takes none.

An element a script focuses, such as a notice or a card announced after a save, takes the same accent focus ring as the canvas's links and native controls, 2 px past its edge (`--sw-focus-ring-width` and `--sw-focus-ring-offset`), instead of the browser's outline. Give it `tabIndex={-1}`, so it takes focus from a script but is no tab stop, and put the focus on the whole card rather than its text, so the ring goes round it clear of the words; a `Box` round the card with the card's `radius` makes the ring follow its corners. As with the browser's own outline, the ring shows only when focus is visible (`:focus-visible`): after a keyboard press, not after a mouse press. The rule has zero specificity, so a component's own ring always wins.

```tsx
<Box ref={notice} tabIndex={-1} radius="lg" role="status">
  <Card padding={4} variant="outlined">
    <Text as="p">Survey saved.</Text>
  </Card>
</Box>
```

A disabled native text control (`<input>`, `<select>` or `<textarea>` on the canvas, a `Field` frame with a `prefix` or `suffix`, or a `DateField` entry) takes the quiet subtle fill, a dashed border and a not-allowed cursor. Its value stays in the text color at full strength, so a locked value is still readable; forced colors keep the dashed border in the system's disabled color. A typed input's placeholder, enabled or disabled, is drawn in the muted color, which keeps 4.5:1 on the field in every palette.

`Field` `prefix` and `suffix` put short text such as `$` or `%` inside the frame of one native `<input>` child, before or after the value. The text is not part of the value; the input is named by its label plus the adornment (`"Drop amount $"`), unless it names itself with its own `aria-label` or `aria-labelledby`, in which case the adornment joins its description. A press anywhere on the frame focuses the input. Formatting the value stays with the consumer. Any other child throws a `TypeError`.

`Field` `width` (opt-in; `fieldWidths`) caps the control at a Table column size, `xs` 4rem, `sm` 6rem, `md` 8rem, `lg` 12rem or `xl` 16rem, so a short value such as a rate, a count or a code sits in a box its own size instead of stretching across the form's column. The cap is on the control alone (an adorned or search field's frame), placed at the column's start and never wider than the column on a narrow screen (in a column that sizes to its content, such as a table's, an adorned or search frame asks for its cap, not its native input's width); the label, description and error keep the column's width. It caps a text input (the canvas's typed inputs: text, email, number, search, url, password or no type), a select or a textarea (a checkbox, a range or another input type keeps its own size), and a sized select keeps its control height. It needs one native control child, as `prefix` does (a `TypeError` otherwise); an unknown width throws a `RangeError`.

`Field` `numeric` (opt-in) draws the value as a figure: tabular figures ending at the control's inline end, in an adorned frame too, as a `TableCell numeric` draws its own words. In a `TableCell numeric`, a field with a `width` also sits at the column's end, so the box's edge is the line the column's header and the totals under it end on (`width="sm"` is 96 px). It changes the drawing only: set `inputMode` yourself, and format and parse the value yourself. `Field` `size="lg"` (`fieldSizes`: `xs`, `md`, `lg`) is the one value a screen is entered for, such as an amount tendered: the input, or its adorned frame, a step taller than md (56 px) with its value in the `title` type, the label and messages unchanged. Both need one native `input` child (a `TypeError` otherwise); a search field takes no `lg`, and `Select` keeps its two sizes.

```tsx
<TableCell numeric>
  <Field label={`Counted at ${hide}`} labelVisuallyHidden numeric width="sm">
    <input inputMode="numeric" value={count} onChange={change} />
  </Field>
</TableCell>

<Field label="Tendered" numeric prefix="$" size="lg" width="xl">
  <input inputMode="decimal" value={amount} onChange={change} />
</Field>
```

```tsx
<Field label="Body length" suffix="cm" width="sm">
  <input inputMode="decimal" />
</Field>
```

`Field` `variant="search"` (default `"outlined"`; `fieldVariants`) is a search box over one native `<input>` child with a `value`: the `label` is not drawn but still names the input, which becomes `type="search"` (a `searchbox`); `leading` is your glyph at the frame's start, such as a magnifier, hidden from assistive technology; and while the input holds text and is enabled and not read-only, a clear button named `clearLabel` ("Clear search") ends the frame, puts focus back in the input and calls `onClear` (set the value to `''`); Escape with text calls `onClear` too. The browser's own clear button is hidden, so there is one. The input gets `enterKeyHint="search"` unless you pass one. The frame is the adorned field's, so focus, `error`, `description`, `invalid` and the disabled look work as on any field; a press on the glyph focuses the input; the clear button is the 44 px target on a coarse pointer. A search field without a nonempty `clearLabel` or `onClear`, with `prefix` or `suffix`, or with a child that is not an `<input>` with a `value` throws; `leading`, `clearLabel` and `onClear` on an outlined field, or an unknown `variant`, throw too.

`Field` `variant="title"` is a name typed as the page's headline, such as a league's on the page that starts it: an eyebrow label over one native `<input>` in heading type at weight 700, on a 2 px rule with no box. The rule is the accent while typing; with an error it is danger, and a second rule in the accent marks the focus. An input holds one line, so a long name scrolls with the caret and ends in "…" otherwise. It takes no `prefix`, `suffix`, `size`, `width`, `numeric` or `changed` (a `TypeError`). New class `sw-field-title`.

`Field` `variant="quiet"` is a value that is already filled and rarely changed, many to a page, such as each line's case size in a delivery: a soft fill with no edge at rest, so the one figure a person does change stands out, and the usual field under the pointer or with focus. `error`, `invalid`, `changed`, `warning` and `disabled` look as on any field, and its size and touch target are the same. `Field` `trailing` (on an `outlined` or `quiet` field with one native `<input>`) holds one control that belongs to the value at the end of the same frame, after the suffix, such as a `Select` of the unit a cost is typed in: it names itself, draws no frame of its own, and a press on it never moves focus to the input. `trailingWidth` (since 2.25.0; `FieldTrailingWidth`, `fieldTrailingWidths`) is the room a trailing `Select` takes. `unit` is the default, and a change from earlier releases: at least 5.75rem, enough for a unit of about seven characters, so in a column of fields the figures end on one edge whatever units each row offers (a longer unit widens its own). It never asks for more than half the field's `width`, so it lines a column up from `lg`, and an `xs`, `sm` or `md` field keeps room for its figure. `content` is the earlier width everywhere, only as wide as its longest option: use it for a field with no `width` in a narrow place. An unknown value throws a `RangeError`.

`Field` `warning` marks a value that may be a mistake and is still taken, such as a case ten times the last one: the edge in the warning color and 12 % of it over the fill, drawn as `changed` is in the accent. It is a cue, so say what looks wrong in words, in `description` with `descriptionTone="warning"` or beside the field; it never sets `aria-invalid`. `invalid` and `error` win over it, and it wins over `changed`. In forced colors its edge is the same as an invalid field's, so the words tell them apart. In a `Table`, the focus ring of a `Field` and of a `Stepper` is drawn just inside the control's edge, so the table's own edge never cuts it.

`Field` `variant="read-only"` is a value shown in a form that the person cannot change there, such as the email an invitation went to: the label stays above, and the control keeps its size but drops its edge for the subtle fill, in the text colour with a plain cursor, so it reads as given rather than as a field to type in, and apart from a disabled field's dashed edge. The native control stays focusable, selectable and sent with the form; `description` works as on any field. Forced colours keep a dotted `CanvasText` edge. It needs one native `<input>` or `<textarea>` child with `readOnly`, and takes no `prefix`, `suffix`, `error`, `invalid` or `changed` (a `TypeError` otherwise): a value the person cannot change is never marked invalid or changed. New class `sw-field-read-only`.

`Field` `plain` draws a read-only value as plain text: no fill and no edge, the value starting exactly under its label (no inline padding or inline border) in the label's weight, on the text line of the inputs beside it, since the control keeps its height and its transparent block hairlines. It is for a figure worked out from the fields around it, such as a cost or a margin beside the price it comes from, where a box would read as one more field; a value given in a form, such as an invitation's email, keeps the filled look. Forced colours draw its edge in `Canvas`. `Field` `valueTone` (`fieldValueTones`: `text`, the default, or `warning`) draws a read-only value, plain or filled, in the warning ink a warning description takes (the warning colour moved halfway to the text colour), 4.5:1 or more on the surface, the canvas (grouped too), the glass and the subtle fill in every palette, for a figure that needs a look but is not wrong, such as a margin under its target. Colour is never the only cue: a toned value needs a `description` that says why (usually with `descriptionTone="warning"`, whose glyph marks it without colour), and forced colours draw the value as text. Neither sets an invalid state. Both need `variant="read-only"` (a `TypeError` otherwise, as a toned value with no description is); an unknown tone throws a `RangeError`. New classes `sw-field-plain` and `sw-field-value-warning`.

```tsx
<Field
  description="Under the 60% goal"
  descriptionTone="warning"
  label="Fledged share"
  plain
  valueTone="warning"
  variant="read-only"
>
  <input readOnly value="48%" />
</Field>
```

```tsx
<Field label="Drop amount" prefix="$">
  <input inputMode="decimal" name="drop" />
</Field>
```

`FileField` is one file chosen with the system picker or dropped on the field, with `Field`'s `label` (above it, or hidden with `labelVisuallyHidden`), `description` and `error` (a polite live region in place of the hint, the frame's edge in the danger color, `Mark` in forced colors). Empty, it is one wide zone on the subtle fill, a button named by the label and `chooseLabel` ("Field guide Choose a PDF"), with `dropLabel` ("or drop it here") muted after it where the pointer can drag (left out on a coarse pointer). Chosen (`value={{ name, detail? }}`), it shows the consumer's `icon` (hidden from assistive technology), the file's name over the muted `detail` and a neutral button named by the label and `changeLabel`, described by the name and detail. Either button opens the picker (the native input is hidden and out of the Tab order, its `accept` the list the picker offers); `onChange` receives the `File` chosen or dropped, the first of several, and when a choice or a drop swaps the zone and the chosen row while focus is in the field, focus moves to the button now there (focus the person moved elsewhere is never taken back). A file dragged over the field draws the accent edge and tint, its words in the text color. It never reads, checks or uploads the file, and a dropped file is not filtered by `accept`: check what you receive (type, size, its header) and say why in `error`, keeping the earlier `value` or none. `disabled` blocks the picker, refuses a dropped file and dashes the frame. `id` prefixes the ids of the field's parts. An empty `label`, `chooseLabel` or `changeLabel`, a blank `dropLabel`, or a `value` with no name or a blank detail throws a `RangeError`.

`FileField` `onRemove` with `removeLabel` (set both or neither) adds Remove beside a chosen file: a neutral button after the change button in the full field (the two together at the row's end), named by its words and the label ("Remove Cover photo"), so two fields' Removes are told apart. It calls `onRemove`, and the consumer clears `value`; focus then moves to the empty field's button. Nothing is removed while the field is empty, and `disabled` disables it too. A lone `onRemove` or `removeLabel`, or blank `removeLabel` words, throws a `RangeError`.

`FileField` `compact` draws the field at a text field's height (the md control, 44 px) for a form row beside other fields, such as a cover photo beside a title. Empty, the zone holds the choose words at its start. Chosen, the row is one button, the thumbnail (or the mark) and the file's name in the body weight cut to one line with an ellipsis, named by the label and `changeLabel` ("Cover photo Choose another") and described by the name and `detail` (read, not drawn); Remove, a quiet ghost button, ends the row. The label, description and error are as in the full field.

```tsx
<FileField
  label="Cover photo"
  compact
  chooseLabel="Choose a photo"
  changeLabel="Choose another"
  removeLabel="Remove"
  value={cover}
  onChange={choose}
  onRemove={() => setCover(null)}
/>
```

A chosen photo can show itself: `value.preview` is the address of a small image of it, such as an object URL the consumer made from the `File` (and revokes when another is chosen), drawn as a 3:2 thumbnail (a space-8 wide, a space-6 tall, cropped to fill, at the small radius) before the name in place of `icon`. It is decorative (`alt=""`): the name beside it says which file it is. A blank `preview` throws a `RangeError`.

```tsx
<FileField
  label="Field guide"
  description="A PDF up to 25 MB"
  accept=".pdf,application/pdf"
  chooseLabel="Choose a PDF"
  dropLabel="or drop it here"
  changeLabel="Choose another"
  icon={<FileText />}
  value={file ? { name: file.name, detail: `${pages} pages · ${size}` } : null}
  error={error}
  onChange={(next) => checkPdf(next).then(setFile, (why) => setError(why))}
/>
```

`PinField` is a code of a fixed number of digits (`length`, 6 by default, 1 to 12) that is never shown: a short PIN or a door code. It draws one dot per digit, filled for the digits entered and centred in the field's frame (with the pad or without), over one real input: a native `<input type="text" inputmode="numeric">` named by `label` (above it, or hidden with `labelVisuallyHidden` where a heading says it). It is never a password field, so the browser does not offer to save the code over the account's password, and it is kept out of autofill (`autocomplete="off"`, no `name`, the password managers' ignore hints). You hold the digits: `value` is a string of 0 to 9, `onChange` receives the new one after a key, a paste or a pad press. Typed and pasted text keeps its ASCII digits and drops the rest; digits are added after those already entered and cut to `length`; Backspace removes the last. `onComplete(value)` is called once, after `onChange`, by the entry that fills the last dot (not for a `value` you set, and not again while the field stays full).

The digits are never in the page. The input's own value is a mask, one `•` per digit, and nothing the field renders depends on which digits were entered, only on how many: not its text, not an attribute (the input's `value` included), not an accessible name. So read the code from the `value` you hold, never from the input or a form submission, and do not render, log or store it yourself. The input is described by the count ("3 of 6 digits entered") and the same words are announced politely after each entry; `labels.count` is your template, with `{count}` and `{length}`. A screen reader that reads a text field's value also reads the mask ("bullet bullet bullet") beside the count, never a digit. A desktop screen reader set to echo typed keys still says the keys it hears from the keyboard, as in any text field that is not a password field.

`pad` adds on-screen keys under the dots: 1 to 9, an empty place, 0 and Delete, in a group named `labels.pad` ("Number pad"). Each key is a real button and Tab stop of at least 64 px with a visible edge; a press enters or deletes as typing does and leaves the focus on the key. Delete is named `labels.delete` ("Delete the last digit") and is `aria-disabled` while there is nothing to delete. With the pad the field is a centred column at most 320 px wide (centred in a wider parent too), the dots stand without a frame, and the hint and error sit under the keys, so the keys never move. The input keeps `inputmode="numeric"`, so on a touch screen focusing it also opens the system's number keyboard; leave `autoFocus` off there if only the pad should show.

`description` and `error` are `Field`'s (the error a polite live region in place of the hint, `aria-invalid`, the frame's edge in the danger color); `disabled` turns the input and every key off; `autoFocus` focuses the input on mount; the ref and `id` are the input's, and `aria-describedby` adds your own descriptions before the field's. A blank `label`, a `length` outside 1 to 12, a `value` that is not digits or is longer than `length`, or a blank word in `labels` throws a `RangeError`.

```tsx
<PinField
  label="New code"
  description="Six digits."
  value={code}
  onChange={setCode}
/>

<PinField
  label="Enter your code"
  labelVisuallyHidden
  pad
  value={code}
  onChange={setCode}
  onComplete={check}
  error={refused ? 'That code is not right. Try again.' : undefined}
/>
```

`PinStep` is the step where someone enters a PIN on a shared screen, around `PinField`: an optional `back` (`{ label, onPress }`, a ghost Button at the top), an `eyebrow` (such as the person's name, label text) over the `heading` (heading size; `headingAs` `"h1"` by default, or `"h2"` under a page heading, `pinStepHeadingElements`), then `PinField` with its pad, focused on mount (`autoFocus`, true by default here), then while `busy` is set a decorative `Spinner` beside its words in a polite status line, a `LiveRegion` always mounted under the field (empty and taking no room while idle, so its words are read when they appear; pass `disabled` with it: busy does not disable the field), and an optional `secondaryAction` (`{ label, onPress }`, a ghost Button under it, such as "Forgot your PIN?"). It takes every other `PinField` prop (`label`, `labelVisuallyHidden`, `value`, `onChange`, `onComplete`, `length`, `disabled`, `description`, `error`, `labels`, `id`) and forwards its ref to the input, so you can put the focus back after a refused code. The step is one column the pad's width (ten space-6, 320 px), centred in a wider one (`sw-pin-step`), so Back, the eyebrow and the heading start on the pad's start edge, not on the edge of a gate or a card the pad is centred in. Spacing is a `Stack` gap 4, the eyebrow and heading gap 1. A blank heading, eyebrow, busy line or action label, or an unknown `headingAs`, throws a `RangeError`.

```tsx
<PinStep
  ref={field}
  back={{ label: 'Back', onPress: backToNames }}
  eyebrow={person.name}
  heading="Enter your PIN"
  label={`PIN for ${person.name}`}
  labelVisuallyHidden
  value={pin}
  onChange={setPin}
  onComplete={send}
  disabled={checking}
  busy={checking ? 'Checking…' : undefined}
  description="Your four to six digits."
  error={refused ? 'That PIN is not right.' : undefined}
  secondaryAction={{ label: 'Forgot your PIN?', onPress: forgot }}
/>
```

`Stepper` is a count, whole unless `precision` takes halves, changed with − and + or typed. The count is a native text input with `role="spinbutton"` and `inputmode="numeric"`, named by `label` (visible above it, or `labelVisuallyHidden` where table headers say it) and the one tab stop: ArrowUp and ArrowDown step it by `step` (default 1), Home goes to `min` and End to a finite `max` (a range below zero takes `inputmode="text"`, since a phone's numeric pad has no minus key). The − and + buttons are pointer targets outside the tab order, named by `decrementLabel` and `incrementLabel` (your copy), and a press on one leaves focus where it was; the count and both buttons sit in a `group` named by the label. − is disabled at `min` (default 0) and + at `max` (no upper bound when left out). `value` is a count or `null` for an empty box, which the buttons treat as `min` and `placeholder` can fill. Typed text is refused unless it is digits (with a leading minus when `min` is below zero), so `onChange` only receives a whole number or `null`; a typed count is reported as typed even outside the bounds, so say why in `error` (a polite message, `aria-invalid` and the danger border, as `Field`'s), and the buttons then move it back inside them. `aria-describedby` takes ids of elements that describe the count, such as the value it adds up to, read before an `error`'s message. `changed` takes `Field`'s changed look; `readOnly` keeps the count focusable and hides the buttons in their own room; `disabled` stops all three. `limitAppearance="plain"` (default `"faded"`) keeps − at `min` and + at `max` in their usual look instead of faded, for a count sheet where a faded − reads as broken; they are still disabled, a disabled or read-only Stepper is unchanged, forced colors still grey them, and an unknown value throws a `RangeError`. The count is a few digits wide and keeps that width (`width="fixed"`), or fills its container (`width="full"`, for a table cell). `unit` (opt-in) is a short muted word after the count inside its frame, such as "min" or "players": the frame (`sw-stepper-count`) draws the control surface, focus ring and the invalid, changed and disabled states, a press on the word focuses the count, and the count keeps its few-digit width with its digits against the word, so the frame never follows it. The word (`sw-stepper-unit`) is hidden from assistive technology; the count is read with it (`aria-valuetext` "90 min", none while the box is empty), and a `valueText` you pass wins. The default joins the count and the word as given, so a word that changes with the count ("players") reads "1 players": pass `valueText` in your language's right form ("1 player", "11 players"). A blank `unit` throws a `RangeError`. Bounds that are not whole numbers, `min` above `max`, or a `step` that is not above zero throw a `RangeError`.

`Stepper` `precision={0.5}` (default `1`; `stepperPrecisions`) lets a person type a half ("1.5", with a point or a comma) into a count that is nearly always whole, such as cases received; any other part is refused. − and + and the step keys still move by `step`, so one press from 1.5 goes to 2.5, and `min`, `max` and `step` stay whole.

`Stepper` `onCommit` (opt-in) is the finished count once per entry, for a page that saves as you go: it fires on blur, on Enter (a form round the count still submits), and `commitDelay` ms (default 600) after the last − / + press or step key (ArrowUp, ArrowDown, Home, End), each press restarting the wait; blur or Enter while it waits commits at once. Typed digits never commit by themselves. It gives the count you hold at that moment, `null` or outside the bounds included as `onChange` reports them, so check it before saving. It does not fire when that count is the one last committed, or, before the first commit, the one held before the first edit; a count you set while nothing waits (a server's answer) becomes the new baseline. A commit still waiting when the Stepper unmounts is made then. `onChange` is unchanged. A `commitDelay` that is negative or not finite throws a `RangeError`.

```tsx
<Stepper
  label="Herons"
  value={count}
  onChange={setCount}
  max={40}
  decrementLabel="One less"
  incrementLabel="One more"
  placeholder="0"
  error={count !== null && count > nests ? `Only ${nests} nests.` : undefined}
/>
```

`Select` is a labeled listbox menu: supply `label`, `options` (`value` and `label`), a controlled `value` and `onChange`; `size="xs"` and `labelVisuallyHidden` are for toolbar chrome, and `action` is a last listbox command that never becomes the value. The closed trigger matches `Field`: its text is centred in the control, it ends in the `Accordion` chevron, and it is as wide as its longest option (as a native select is), so it keeps its width when the value changes; past the available width the label ellipsizes. The option labels that size it are drawn by CSS from `data-label`, so the trigger's text content and accessible value are only the current label. Its label is drawn as `Field`'s (the same label words and mark inside a `<label>` that keeps the canvas type), so a `Select` beside a `Field` lines up at the label and the control.

On a coarse pointer every `Select` size's trigger and each option in its open list are at least 44 px high (the md control height), as every `Button` is; type and padding keep the size's, so an `xs` Select in a toolbar or a table row is still easy to tap. A fine pointer keeps `xs` at 28 px.

`Select` `aria-labelledby`, in place of `label`, names the select by words the page already draws, such as a label above a choice that is a `SegmentedControl` on a wide screen and a `Select` on a phone. The select then draws no label of its own, hidden or shown, so a screen reader meets the words once (as the page's text, then as the combobox's name) instead of the page's words followed by the select's hidden copy of them; the open list is named by the same words. `required` still sets `aria-required` but draws no mark, since the page owns the words. `label` and `aria-labelledby` are exclusive: a blank `label` with no `aria-labelledby`, a blank `aria-labelledby`, or `aria-labelledby` with `label`, `labelVisuallyHidden` or `requiredMark` throws a `RangeError`. The id must name an element in the page while the select is shown: a missing one leaves the select unnamed, which neither the types nor the select can check.

```tsx
<Text as="span" id="den-habitat" variant="label">Den habitat</Text>
<Select
  aria-labelledby="den-habitat"
  value={habitat}
  onChange={setHabitat}
  options={habitats}
/>
```

`Select` options may carry more than a label: `description` is a muted line under it, `end` a figure at the option's end, such as a cost, so a list of choices compares down one edge, `badge` (`{ label, tone? }`) a soft tag before the figure, and `muted` draws an option that is still a choice but counts for less, such as an old cost (it needs a `description` that says why, a `TypeError` otherwise; a blank detail throws a `RangeError`). An option is read as its label, description, badge and figure, in that order; the closed field shows the label and the figure. The open list is then as wide as its words need, even under a `width="full"` field. `Select` `variant="quiet"` (default `"outlined"`; `selectVariants`) is one of many on a page whose value is rarely changed, such as the vendor of each line of an order: its words and chevron stand alone at rest, on the column's line in a table cell, and the frame comes with the pointer, the focus, an open list or an error. Its words are the label type at `md` (since 2.25.0), so a name in it matches the same name in a `Text variant="label"`; the figure after them keeps its own type.

`Select` `placeholder` shows in the closed trigger, in the muted color, while `value` matches no option (such as `''`); it is not an option, is never selected in the list and never becomes the value, and it counts toward the trigger's width. `required` marks the label with `Field`'s `aria-hidden` asterisk and sets `aria-required` on the trigger. `error` renders a message under the control (`sw-field-error`), links it by `aria-describedby`, sets `aria-invalid` and the danger border; like `Field`'s it is announced politely from a live region that is always there, never as an alert, and an empty string is no error. A blank `placeholder` throws a `RangeError`. `invalid` (opt-in) sets `aria-invalid` and the danger border with no message line of its own, so a row of controls keeps one height, as `Field`'s `invalid` does for a native control; name the message said elsewhere (one line under the row or the group) with `aria-describedby`, which is read before the control's own `error`. `error` implies `invalid`.

```tsx
<Select
  error={reasonError}
  label="Reason"
  onChange={setReason}
  options={reasons}
  placeholder="Choose a reason"
  required
  value={reason}
/>
```

`Select` `disabled` (opt-in, default `false`) turns the control off, as `Button`'s `disabled` does: the trigger is a native disabled button, so it leaves the Tab order, is read as dimmed and fades to the disabled opacity (its frame, words and chevron `GrayText` in forced colours); its list cannot open, an open list closes when it is turned off, and `onChange` is never called. Say why it is off in the page's words, such as a polite `LiveRegion` beside it ("Locked while the census uploads").

`Select` `width` is `'content'` (the default: the field is as wide as its longest option, as above) or `'full'`: the field and its trigger fill the container's inline size in a `Stack`, a `Grid` cell or any narrow column, such as a filter above full-width cards on a phone. In an `Inline` row it takes the space its siblings leave, so a `Button` beside it keeps its label on one line. The value still takes the free space and ellipsizes past it, the chevron stays at the inline end (the left, right to left), and the open list is exactly the trigger's width, so it never runs past the screen's edge; a long option wraps inside it, even a single long word. The open list, at every `width`, sits on the popover layer beside its trigger, placed as `ActionMenu`'s list is, so a `Table`'s scroll box or any clipping ancestor never cuts it off; it is at least as wide as the trigger and follows it through scroll and resize.

```tsx
<Select
  label="Show"
  onChange={setFilter}
  options={filters}
  value={filter}
  width="full"
/>
```

`Accordion` is a native `<details>` disclosure controlled by `open` and `onOpenChange`. A token chevron at the end of the header replaces the browser triangle and turns when it opens (it holds still under reduced motion). `subtitle` adds one muted caption line under the title, such as a summary of what the section holds; it wraps rather than truncating and is read after the title. `size="sm"` is a quieter disclosure nested inside other content: a label-size title, tighter padding, smaller corners and a header that is an `sm` control (at least 32px).

```tsx
<Accordion
  open={open}
  onOpenChange={setOpen}
  subtitle="Twelve sightings · Two nests"
  title="Wetlands"
>
  <Accordion
    open={methodOpen}
    onOpenChange={setMethodOpen}
    size="sm"
    title="How the count is taken"
  >
    {method}
  </Accordion>
</Accordion>
```

`ActionBar` keeps the actions of a long page on a glass bar stuck to the bottom of the viewport, with an optional short `status` (such as when the work was last saved): a string, or a node such as a `Badge` and then a short line. Put it last in the content it acts on: it stays stuck while that content scrolls by and then rests in its own place at the end. `stickyBelow="md"` sticks only on a phone and leaves the bar in page flow from `md` up. The bar clears `env(safe-area-inset-bottom)` (set `viewport-fit=cover` in the page's viewport meta for the inset to apply). Its children are the actions: on a phone they share one row under the status. The status is a polite live region (`role="status"`, kept in the page even while empty), so a new status such as "Draft saved at 5:00 PM" is announced; do not announce the same save a second time with your own notice. The status is a `div` whose children sit on one row a `space-2` gap apart and wrap under one another when the row is full, so a line that does not fit beside its badge drops under it on a phone; put a phrase that mixes text and elements in one `span` so it wraps as a sentence. `undefined`, `null` or `false` leaves the status empty. An open `Select`, `ActionMenu` or `Tooltip` paints over the bar, including inside a glass `Card` or `Accordion`.

`ActionBar` `summary` (`{ label, value, detail?, tone? }`, type `ActionBarSummary`) puts a labelled figure first in the same polite status region, before any `status`: the label and the detail in muted label-size words, the value between them in the `heading` variant (24 below `md`) at tabular figures, all on one baseline and wrapping as one phrase, such as "Counted **$33,790.00** short $4,000.00". `tone` (`'default' | 'danger' | 'success'`, such as danger while short or over and success once it matches) colors the value only, so say why in the detail. Format the value yourself; each new figure is announced politely. For a guided form, the actions are a secondary Cancel and one primary that stays `disabled` until the form is valid. An empty `value` (`''` or only spaces) means there is no figure yet, such as before anything is counted: the summary line is left out and the live region stays, so the first figure is announced when it arrives. Leaving `summary` out is the same; format the value before you pass it, since an empty one hides its detail and tone too. A blank `label` or `detail`, a `value` that is not a string, or an unknown `tone` throws a `RangeError`.

```tsx
<ActionBar
  summary={{
    label: 'Counted',
    value: '14 nests',
    detail: 'short 2',
    tone: 'danger',
  }}
>
  <Button variant="secondary" onPress={cancel}>
    Cancel
  </Button>
  <Button disabled={!matches} onPress={save}>
    Save count
  </Button>
</ActionBar>
```

```tsx
<Stack gap={4}>
  {longForm}
  <ActionBar status="Draft saved at 5:00 PM" stickyBelow="md">
    <Button variant="secondary" onPress={save}>
      Save draft
    </Button>
    <Button onPress={finish}>Finish</Button>
  </ActionBar>
</Stack>
```

A `Button`'s own children are laid out in a row one token gap apart (spacing step 2, 8 px), so a glyph passed beside the label never touches it. Pass the glyph and the label as direct children. An icon-only button has one child and is unchanged, and a visually hidden name (`sw-sr-only`) is out of the flow, so it adds no gap. A label already wrapped in one element with its own gap, such as `<Inline as="span" gap={2}>`, is a single child and gets no second gap; it can drop the wrapper. A phrase split across elements, such as `Save <strong>draft</strong> now`, is several flex items: the spaces at their edges collapse, so its parts touched before and are a gap apart now. Put such a phrase in one element (`<span>Save <strong>draft</strong> now</span>`), where its word spaces are kept.

```tsx
<Button onPress={logSighting}>
  <Plus aria-hidden />
  Log sighting
</Button>
```

On the web, `variant="neutral"` is a quiet grey fill (the muted color at 16 %, the fill of an open menu row) with its words in the text color and no border: an action beside the primary that should not draw the eye, such as a sheet's Cancel. It is web only (`webButtonVariants`; the shared `buttonVariants` in `@scalewing/tokens` and React Native do not have it). `disabledAppearance="neutral"` (default `"faded"`) draws a disabled button on that grey with its words in the muted color at 48 % (about #AEAEAE on the grey) and full opacity, whatever its variant, instead of fading its own fill (a disabled accent reads as a paler accent); a `ghost` button, which has no fill, still fades. The button is still a disabled `button`; forced colors draw it as any disabled button. An unknown `disabledAppearance` throws a `RangeError`.

`variant="warning"` (web only, as `neutral`) is a state that needs the person on a button that opens what settles it, such as work waiting to be sent: the warning tint (10 % of the warning colour in the surface) with its words in the warning ink, the colours of a `soft` warning `Badge` and a warning `Notice`, 4.5:1 in every palette and scheme. `Badge` itself is never pressed; where a status must open something, this is that control, a real `button` with Button's sizes (`sm` beside a title), focus ring, `keyHint` and disabled states. Its words say the state: the colour is not the only cue.

`variant="outline"` (web only, as `neutral`; since 2.12.0) is a hairline pill with no fill and its words in the text colour, the same in every palette and on a tinted row (a current or chosen row shows through it): the one button for an action inside a table row or a list row, such as Remove, Edit or Correct, at `size="sm"` (`<Button variant="outline" size="sm" aria-label="Remove Heron" onPress={remove}>Remove</Button>`). Unlike `secondary`, which is outlined only where a palette's secondary fill is its surface, it never has a fill. Like `ghost` it has no fill of its own, so `disabledAppearance="neutral"` fades it as any disabled control and a `Badge` inside keeps its own colours. New class `sw-button-outline`.

`variant="quiet"`, as on native, is words alone in the text colour with no fill and no edge (a quiet fill under a hovering pointer): the second choice beside a page's one solid action. Like `outline` it counts as unfilled. `size="lg"` (web only, `webButtonSizes`; `ButtonLink` too) is that one action: the `lg` control in `actionLg` type, a primary one lifted by a soft glow of its own fill. `ButtonSize` from `@scalewing/react` includes `lg`; `CalendarButton`, `DateRangeButton` and `InfoTip` keep `xs`, `sm` and `md`. New classes `sw-button-quiet` and `sw-button-lg`.

`Button` `keyHint` (opt-in) is the key that presses the button, as it is printed ("F2", "Enter"): a small cap after the words, hidden from assistive technology, so the button keeps its name, and `aria-keyshortcuts`, which announces it. Pass `aria-keyshortcuts` too where the key's `KeyboardEvent.key` is not the printed word (`keyHint="Supr" aria-keyshortcuts="Delete"`). The consumer listens for the key. The cap takes the button's own words' colour; on an enabled `neutral` button it is a key on the surface. A blank hint throws a `RangeError`. `KeyCap` is the same cap (a `kbd`) for a line of words: `Press <KeyCap>F2</KeyCap> to find one`.

```tsx
<Button keyHint="F2" onPress={find} variant="neutral">
  Find item
</Button>
```

`Button` `width` is `'content'` (the default: as wide as its words) or `'full'`: the button fills its container's inline size in a `Stack`, a `Grid` cell or any column, and in an `Inline` row takes the space its siblings leave, as a full `Select` does, so an Edit beside a ••• `ActionMenu` fills the row and the menu keeps its own square at the end. The row rule holds for a `Button` that is a direct child of the `Inline`; wrapped in another box it fills that box instead. In a wrapping `Inline` (`wrap`) a full button grows from its words' width and moves to a line of its own when the row runs out, rather than shrinking past its words. Inside a `ButtonGroup` it is not needed: the group already stacks its buttons full width below `md`. The words stay centred. An unknown width throws a `RangeError`. The class is `sw-button-full`.

A `Button` (and a `ButtonLink`) keeps its natural width as an item of a flex row (an `Inline` that does not wrap, a header's actions): it gives up none of it (`flex-shrink: 0`), so the row's other items give way first and its words stay on the one line they take at that width, never squeezed onto two or three. It is never wider than its container (`max-width: 100%`): where its words are longer than the whole row or column it is in (a narrow column, a `ButtonGroup` stacked on a phone), they wrap inside the pill, every word shown; they are never cut. A `width="full"` button in an `Inline` still shares the row as before, and so do an attached `ButtonGroup`'s buttons, which shrink to share its one row and wrap their words inside their segments on a narrow phone. Any `Inline` without `wrap` (not wrapping is its default) whose Buttons together are wider than it overflows rather than squeezing them: give it `wrap`, or put the buttons on a row of their own on a narrow screen. A box of several controls that must keep its width as one, such as a header's Button and account menu in their own `Inline`, takes `shrink={false}` (below); an `Inline` otherwise shrinks below its content (`min-width: 0`).

```tsx
<Inline justify="between" align="center" gap={3} wrap={false}>
  <Inline align="center" gap={6} wrap>
    {brand}
    {areas}
  </Inline>
  <Inline align="center" gap={2} wrap={false} shrink={false}>
    <Button size="sm" variant="neutral" onPress={switchRoost}>
      Switch to the night roost
    </Button>
    <ActionMenu
      label={`${colony} · ${habitat}`}
      trigger={colony}
      triggerAppearance="text"
      align="end"
      items={items}
    />
  </Inline>
</Inline>
```

On a coarse pointer (a phone or a tablet, `(pointer: coarse)`) every `Button`, `ButtonLink` and control built on them is at least 44 × 44 px (the md control height), whatever its `size`: an `xs` or `sm` Button keeps its padding and type but its box grows to the touch target, so a small row action in a table or a checklist is still easy to tap. A fine pointer keeps each size's height (28, 32 and 44 px). Rows holding small Buttons are taller on touch; two layouts keep `min-width: 0` so their Buttons can share a row, a full-width attached `ButtonGroup` below `md` and a `width="full"` Button in an `Inline`, and both keep the 44 px height. Popovers holding small Buttons grow too, such as `DateField`'s calendar with its footer.

`ButtonLink` is a link drawn as a `Button`, for a destination that reads as an action, such as a site's Contact us or Sign in: an `<a href>` with the Button's `variant` (default `primary`), `size` (default `md`) and `width`, so it opens like any link (a new tab, a page rendered with no script) and keeps its variant's words over the canvas link colour, hover included. `aria-current="page"` marks the one that is the current page with the pressed button's ring (a Highlight border in forced colours). A link has no disabled state: render none instead. Use `Button` for a press that does something on the page. An unknown variant, size or width throws a `RangeError`; the class is `sw-button-link` beside the Button's own.

```tsx
<ButtonLink href="/contact">Contact the rangers</ButtonLink>
<ButtonLink href="/sign-in" variant="neutral">
  Sign in
</ButtonLink>
```

```tsx
<Inline gap={2}>
  <Button variant="neutral" width="full" onPress={edit}>
    Edit
  </Button>
  <ActionMenu
    label="More for Heron log"
    items={items}
    trigger={<Dots />}
    triggerAppearance="icon"
  />
</Inline>
```

A `Button` with `aria-disabled="true"` (not `disabled`) looks disabled, faded or, with `disabledAppearance="neutral"`, on the neutral grey, with `GrayText` in forced colors, yet stays a focusable, pressable `button`: its `onPress` still runs, so a submit pressed while off can take the person to what is missing. Its look alone does not say what is missing: a press while off should show the message of the first thing to fix. Use `disabled` when a press should do nothing.

`variant="primary"` (and a primary `ButtonLink`) fills with `--sw-color-primary` and draws `--sw-color-onPrimary`, which are the accent pair unless the palette or a `colors` overlay sets them (the `lime` palette does: a lime fill with dark words, under a dark-green light accent). A stylesheet that moves `--sw-color-accent` by hand sets `--sw-color-primary` too; the inverse `Band` already does. The pressed and focus rings stay in the accent, past a gap in the page colour, so they keep the accent's contrast on the page whatever the fill (under `lime` light, a dark-green ring round a lime button).

A `Button` that toggles something passes `aria-pressed`. The pressed button gets a 2 px accent ring outside its fill, past a 2 px gap in `--sw-color-background`, so the ring meets only the page and keeps the accent's contrast on the canvas (4.5:1 or more in every palette, at least the 3:1 a state indicator needs) whatever its `variant` or fill. A focused pressed button moves its focus outline out past the ring. In forced colors, which drop shadows, the pressed button keeps the forced button colors, so its label and any glyph or badge inside it stay readable, and draws the same ring and its own border in the system highlight (`Highlight`); nothing opts out of forced colors. An unpressed button is drawn at full strength, so its label keeps its contrast. To make the choice stand out further, give the pressed button `primary` and the others `secondary`.

`ButtonGroup` is the action row of a form or dialog (`role="group"`, named by `aria-label`): one line from `md` up, aligned by `justify`, and full-width stacked buttons below it. `attached` makes it one joined control instead, such as Previous, Today and Next: its direct `Button` children sit side by side at one height with no gap, their borders overlapping into single dividers (a borderless variant draws its divider in its own text color at low strength), with square inner corners and `sm`-radius outer ones, mirrored right to left. It keeps its row on a phone and sizes to its buttons, so `justify` does not apply. The group is its own stacking context: a pressed toggle's ring and the focused button's usual outer ring paint over the neighbours. Give every button the same variant and size, such as `secondary`; a wrapper around a button (a tooltip's span) is not joined.

`ButtonGroup` `appearance="track"` (an `attached` group only; default `"default"`, `buttonGroupAppearances`) sets the joined buttons as words in the text color on one quiet grey track (the muted fill at 16 %, the sm radius) with the `border` token's hairline between them, whatever their variant, such as Previous, This week and Next above a period. It is for equal-weight navigation: every variant's meaning goes, so keep a primary or destructive action out of it. A pressed button keeps its ring, a focused one its outline and a disabled one fades (`disabledAppearance="neutral"` too); forced colors outline the track, keep every border and draw a pressed button's in Highlight. An unknown value, or `track` without `attached`, throws a `RangeError`.

`ButtonGroup` `fullWidthBelow="md"` (an `attached` group only; the layout `Breakpoint`) makes the joined control fill its column below that breakpoint, its buttons sharing the width equally (each may shrink, so keep their words short), such as earlier, a period and later across a phone; from `md` up it sizes to its buttons as before. On a group that is not attached it throws (that row already stacks full width on a phone), as does an unknown breakpoint.

`Badge` is a non-interactive chicklet with a `tone` (`neutral`, `accent`, `success`, `danger`, `warning`) and a `size` (`md`, or `sm` for a table cell). A badge inside a filled `Button` (every variant but `ghost`) sits on `--sw-color-surface` with its words in the text color and its tone on its border, so it reads at 4.5:1 in every palette whatever the button's fill.

A badge keeps its own shape wherever it sits (since 2.12.0): one height per size and as wide as its words (`block-size` and `inline-size` of `fit-content`, capped at `max-content`), so a parent that stretches its children (a `Stack`'s column under a table cell's figure, a grid cell, a row whose items stretch) holds it at its start edge as a compact pill instead of drawing it as a bar across the cell or as tall as the row; a parent that centres its items still centres it. A badge given `flex: 1` or `width: 100%` is held to its words' width too. A badge never wraps its words (`white-space: nowrap`). `size="sm"` has no least height, so it is the size for a table cell and beside words: the row or line stays as tall as its neighbours. `appearance` (`badgeAppearances`, `BadgeAppearance`; default `"outline"`) changes how it is drawn: `"dot"` is a quiet status, an 8 px dot in the tone (muted for neutral) before words in the text colour, with no edge, fill, padding or least height at either size, for a state beside a card's title ("Connection ● Connected") or in a table's status column; `"soft"` is the tone's tint with its words in the tone's ink (a Notice's; the neutral one is the subtle fill in the text colour) and no edge, a filled marker after a row's name ("New"), usually `sm`. In the two palettes whose own danger is under 4.5:1 on their dark surface (harvest and mocha), the danger soft badge's ink is under 4.5:1 too, but above the bare danger's own contrast there: the same exception a danger `Notice` has. Forced colours draw the dot and a soft badge's edge in `CanvasText`; the words always say the state, never the colour alone. An unknown appearance throws a `RangeError`. New classes `sw-badge-dot`, `sw-badge-soft`.

`ActionMenu` opens independent commands from a labelled button. Provide localized command labels and callbacks; use `disabled` for unavailable commands and `destructive` for a dangerous command's presentation. Escape and choosing a command both return focus to the trigger (before the command runs, so a `Dialog` it opens hands focus back to the trigger on close), and outside interaction dismisses the menu. The open menu sits on the popover layer a `space-1` gap below its trigger (above it when it only fits there), at least `space-2` from every viewport edge (a classic scrollbar is not part of the viewport), and aligned to the trigger's inline start (its right edge in right-to-left), or to its other edge when the trigger ends a row and the menu would not fit from its start. `align="end"` (default `"start"`) lines the menu up with the trigger's inline end even where the start would fit, for a trigger that ends a card or a list row, so the menu stays over that card instead of hanging past it; it takes the start when the end would leave the screen. The menu is as wide as its longest command up to the viewport less both insets, and a longer command wraps. The menu follows its trigger through scroll, window resize, and a change in the menu's or the trigger's size. The menu is in the DOM only while it is open. The trigger and its commands use the compact xs control height for a fine pointer; on a coarse pointer the trigger is at least 44 × 44 px (the md control height, as on `CalendarButton`) and every command is at least 44 px tall. An item's `detail` is its current value at the command's end, such as "English" on a Language command that opens a choice: muted, before a chevron that points to the inline end (mirrored right to left), and read as part of the command's name ("Language English"); `detailLang` marks its language. It is meant for a short value; a long one wraps between words, never inside one. The command runs like any other and opens no submenu, so a command that opens a dialog or a picker says so in its label. A blank `detail`, or a blank `detailLang` or one without a `detail`, throws a `RangeError`. `separatorBefore` draws a hairline (`role="separator"`) before a command, setting it apart, such as Sign out; the arrow keys skip it, and it is never drawn before the first command.

`ActionMenu` `header` is a non-interactive block above the commands, such as who is signed in: each child a line of its own, in the caption size and the muted color, set off by a hairline. It sits outside the `role="menu"` element and the arrow keys, and is the menu's description (`aria-describedby`), read as the menu opens; `null`, `false` and `''` are no header. An item's `lang` (a BCP 47 tag) marks its label as another language than the page's, such as "English" on a Spanish page (WCAG 3.1.2).

`ActionMenu` `triggerAppearance="text"` (opt-in; default `"framed"`, `actionMenuTriggerAppearances`) draws the trigger as its words (`trigger`, or `label`) in label type at medium weight in the text color, with the shared muted chevron pointing down after them and no fill or outline; the quiet grey fill shows on hover and while the menu is open. It is the sm control height (the 44 px target on a coarse pointer). Name the trigger with `label` as before, and include the words shown in it (WCAG 2.5.3, so voice control can say them): a person's name that opens their account menu takes a `label` such as "Account, Ada Okafor". The trigger's words are one flex item (mixed inline content keeps its spaces), then the chevron. Every `ActionMenu` keeps its natural width in a crowded flex row, as a `Button` does, so a name in a header stays on its one line while the row's other items give way; it is never wider than its container, and where its words are longer than the whole row they wrap inside the trigger, never cut. Forced colors draw its border in the system's border color, the chevron in CanvasText, and an open trigger's border in Highlight. An unknown value throws a `RangeError`.

`ContextSwitcher` is a button showing the context in use, such as a workspace, a competition or a season, that opens a popup to switch it. `label` says what is switched ("Season"); `trigger` is what the button shows, usually the current context (words, or a mark and words on two lines); the button is named by both ("Season Fall 2026", the visible words in the name). `groups` is a list of `{ id, label?, options }`, each option `{ id, label, detail?, icon?, badge?: { label, tone }, count?, countLabel?, countTone? }`: a decorative mark, the label over a muted detail, a status `Badge`, and the shared count pill (`NavCount`'s tones), all read in the option's name, a `countLabel` in place of the number; a `count` of 0 shows no pill, as `NavCount`'s. `currentId` is the option in use, checked and `aria-selected`. The popup is a non-modal dialog named by `label` on the top layer, placed as `ActionMenu`'s list is (`align` `"start"` or `"end"`). Focus moves into it: to the `filter` field when there is one (`{ label, placeholder?, emptyText, minOptions? }`, a combobox that narrows the options by label or detail, case and accents ignored, shows and announces `emptyText` when nothing is left, and appears only from `minOptions` options, 0 by default), else to the listbox. ↓ and ↑ move the active row and Enter chooses it; in the listbox Home and End go to the ends, letters jump by typeahead and Space chooses. Choosing closes the popup, puts focus back on the trigger, then calls `onSelect(option)`; the current option only closes it. `actions` (`{ id, label, icon?, onSelect }`) are commands in a footer under a hairline, reached with Tab, that close the popup and return focus to the trigger before they run. Escape closes it with focus on the trigger (and stops there, so an `AppShell` drawer round it stays open); a press outside or Tab out of it (or Shift+Tab back to the trigger) closes it where focus went. Focus leaving the window (another app, a browser tab) leaves it open until the next press. A press on the popup's caption, padding or a row keeps focus in the field or the listbox, so the keys keep working; Enter while an input method composes is the method's. The popup is at least 15rem and never narrower than the trigger, capped by the viewport, and follows the trigger's width while open. `triggerAppearance` is `"framed"` (default, the outlined control), `"text"` (words and a chevron, no fill until hovered or open), `"pill"` (a rounded outlined pill at label weight) or `"icon"` (a glyph alone in a round quiet button, no chevron, named by `label` and the current option's label, for a rail); `width="full"` fills the column, such as a sidebar's top. The trigger, options and commands are 44 px on a coarse pointer; forced colours draw the active row in `Highlight`. Keep state shared by several copies (an `AppShell` header and its rail, for instance) in your own component. Blank words, empty or duplicate groups, options or actions, a bad count, badge or tone, a `currentId` that names no option, a trigger that draws nothing, and an unknown `triggerAppearance`, `width` or `align` throw a `RangeError`.

```tsx
<ContextSwitcher
  label="Season"
  trigger={season.label}
  triggerAppearance="pill"
  groups={[
    {
      id: 'seasons',
      options: [
        {
          id: 'spring-27',
          label: 'Spring 2027',
          badge: { label: 'Draft', tone: 'neutral' },
        },
        {
          id: 'autumn-26',
          label: 'Autumn 2026',
          detail: 'Current',
          badge: { label: 'Live', tone: 'success' },
        },
      ],
    },
  ]}
  currentId={season.id}
  onSelect={(option) => setSeason(option)}
  actions={[
    { id: 'new', label: 'Start a new season', onSelect: openNewSeason },
  ]}
/>
```

`triggerAppearance="icon"` (opt-in) draws the `trigger` glyph alone in a round quiet button, as wide as it is tall (the sm control height, 44 px on a coarse pointer), in the muted colour with no fill, outline or chevron; it turns to the text colour on the quiet fill on hover and while the menu is open. Use it for a row's own ••• menu, named by `label` ("More for Heron calls"); the glyph says nothing on its own. An icon trigger without a `trigger` glyph throws a `RangeError`. Forced colors draw it in ButtonText with its kept border, Highlight while open.

```tsx
<ActionMenu
  header={
    <>
      <Text as="strong" variant="label">
        Estación Laguna Azul
      </Text>
      <Text as="span" color="muted" variant="caption">
        Aves acuáticas
      </Text>
    </>
  }
  items={[
    { id: 'language', label: 'English', lang: 'en', onSelect: toEnglish },
  ]}
  label="Estación Laguna Azul"
/>
```

`Dialog` is a modal `<dialog>` controlled by `open`. Escape, a backdrop press, a platform close request, and a `<form method="dialog">` submit (or a submitter with `formmethod="dialog"`) are each prevented and call `onClose`; none of them closes the dialog itself. A consumer `onKeyDown`, `onCancel`, `onSubmit` or `onPointerDown` that prevents the event vetoes that request. Escape in a search field that holds text clears the field first, and a descendant's own `cancel` (a dismissed file picker) is not a close request. Set `open` to false to close it, or keep it true (for example while a form is saving) and it stays shown. `onClose` is not called when `open` turns false, and it is required: a dialog that must not be dismissed passes a callback that keeps `open` true. The `title` is an `h3` in the title style by default; `titleLevel={2}` renders it as an `h2` in the same style, for a dialog whose own section labels are `h3` headings, so they read as parts of the dialog and not as its peers. The default stays `3` so existing dialogs keep their outline; any value other than `2` renders an `h3`. `sheetBelow="md"` makes the dialog a bottom sheet below `md`: docked to the bottom edge at the full viewport width, top corners rounded and bottom corners square, a `space-8` strip of backdrop above it, and bottom padding that clears `env(safe-area-inset-bottom)` (with `viewport-fit=cover`); it slides up on open unless reduced motion is asked for, and has no grabber, since there is no drag. From `md` up it is the centered dialog at its `size`. `closeLabel` (such as "Close") adds an icon-only ghost close button at the end of the title row, named by the label, which calls `onClose` like Escape; the title still names the dialog. The button is the dialog's first control, so the browser focuses it on open; give a field `autoFocus` to start there instead. Without `closeLabel` the dialog has no close button and its markup is unchanged.

`Dialog` `placement="end"` (opt-in; `center` is the default) is a side panel from md up: the window's full height at the inline end (the right, the left in right-to-left), its `size`'s width (md 32rem, lg 56rem, xl 65rem, always leaving a space-8 strip of backdrop), square corners and one hairline on its inner edge, sliding in from its edge unless reduced motion is asked for. Its title row, `closeLabel` button, `description`, scrolling content and `footer` (pinned to the bottom edge even when the content is short) are Dialog's, as are its focus trap (the native modal), Escape and backdrop requests to `onClose`, and focus returning to the opener. Below md it is the centred dialog, or the bottom sheet with `sheetBelow="md"` (the usual pairing). `appearance="banded"` gives it the solid surface. An unknown placement throws a `RangeError`.

`Dialog` `placement="top"` (opt-in) anchors the dialog, from md up, a space-8 step (48 px) under the window's top edge at its `size`'s one width, so a line that comes and goes (an error, a status) grows it downward and never moves its title or fields. While a `WorkstationFrame` with a side column is on the page (alone on it at the window's full width, as it is meant to be, and two columns), the dialog is centred over the main column and never wider than it, so the side, such as a total, stays in view under the backdrop; with no such frame it is centred on the window. Below md it changes nothing: centred, or the bottom sheet with `sheetBelow`.

`Dialog` `tabs` (opt-in, since 2.12.0) is a row under the title that switches what the dialog shows, such as `Tabs` with their `TabPanel`s as the children. With it the title, that row and the footer stay where they are and only the content between them scrolls (`sw-dialog-tabbed`: the open dialog is a column that never scrolls itself; the row is `sw-dialog-tabs` and the content `sw-dialog-body`, whose scrollport reaches a space-5 step past the content's sides and a space-1 step past its top and bottom so a focus ring at its edge shows). Nothing (`undefined`, `null`, `false`, `''`) leaves it out, and the dialog's markup is as before. `scrollKey` (with `tabs`) is what the content shows, such as the tab chosen: when it changes, the content scrolls back to its top, so a new tab opens at its start rather than where the last one was left. `fillHeight` (opt-in) gives the dialog its tallest height (its placement's cap: the window less the backdrop it keeps in view) whatever its content (`sw-dialog-fill-height`), so it holds one height from one tab to the next; the open dialog is a column whose content grows to that height, so its footer sits on its bottom edge even when the content is short, with or without `tabs`. For a back office sheet with tabs, pass both with `placement="top"`, so neither its top edge nor its height moves as its tabs change:

```tsx
<Dialog
  open
  appearance="banded"
  placement="top"
  size="lg"
  fillHeight
  scrollKey={tab}
  title="Grey heron"
  tabs={
    <Tabs
      id="heron"
      aria-label="Heron sections"
      items={sections}
      value={tab}
      onChange={setTab}
    />
  }
  footer={<Button onPress={save}>Save</Button>}
  onClose={close}
>
  <TabPanel tabsId="heron" id="nest" value={tab}>
    {nest}
  </TabPanel>
  <TabPanel tabsId="heron" id="counts" value={tab}>
    {counts}
  </TabPanel>
</Dialog>
```

`Dialog` `footerStart` (opt-in) is one more action at the footer's start, apart from Cancel and the primary at its end: a way out that is neither, such as skipping a step. Keep it to one quiet `Button`. It is first in the footer's Tab order, as drawn. The footer's parts stand on one baseline: a `summary`'s label and large value, the `status` words and the buttons' words. Use `status` for a line such as "Too many tries" (a `Text` in the danger colour, or a `Badge` and words in one `span`) rather than a second dialog, and `appearance="banded"` for a title row that stays while the content scrolls.

```tsx
<Dialog
  appearance="banded"
  placement="top"
  title="Stop the count"
  footerStart={
    <Button variant="ghost" onPress={skip}>
      Skip the reason
    </Button>
  }
  status={
    tooMany ? (
      <Text color="danger" variant="caption">
        Too many tries.
      </Text>
    ) : undefined
  }
  footer={
    <>
      <Button variant="secondary" onPress={close}>
        Cancel
      </Button>
      <Button onPress={record}>Record</Button>
    </>
  }
  open={open}
  onClose={close}
>
  {reasons}
</Dialog>
```

A sheet over a page takes a fuller frame. `icon` is a consumer glyph or tile before the title (hidden from assistive technology) and `description` a muted line under the title that also describes the dialog (unless you pass `aria-describedby`). `footer` holds the actions, pinned to the dialog's bottom edge under a hairline while the content scrolls, and `summary` (ActionBar's `{ label, value, detail?, tone? }`) puts a labelled figure at the footer's start in a polite live region. `size="xl"` (65rem) holds a six-column count grid with its labels and total. `role="alertdialog"` is for a warning that interrupts, such as an idle sign-out: give its safe action `autoFocus` (the browser otherwise focuses the first footer button), and point `aria-describedby` at the warning in its body when that is not the `description`. `appearance="banded"` (default `"glass"`) draws the dialog on the solid surface with the medium elevation instead of the frosted panel: its title row is a full-width band over a hairline (a lone title too), the footer the band it already is, and the close button a circle on the quiet muted fill in the text color, keeping its touch target; forced colors outline the dialog and keep the hairlines. `status` is one short line in the footer after the summary and before the actions, in the same polite live region: muted caption words, or a `Badge` and a short line in one `span` (a status alone makes a footer; blank words or `false` leave it out). `canvas="grouped"` (default `"default"`) fills the dialog with the grouped canvas grey that `ThemeProvider canvas="grouped"` paints, solid with no blur, so `Card`s inside stand apart; a banded title row and the footer keep the surface. `sheetGrabber` (with `sheetBelow`, which it needs) draws a grabber, a short rounded bar centered at the top of the bottom sheet, hidden from assistive technology; it stays at the top while the content scrolls, does not drag, and is not drawn from the breakpoint up. An unknown `size`, `role`, `appearance` or `canvas`, a blank `description`, an invalid `summary`, or `sheetGrabber` without `sheetBelow` throws a `RangeError`.

```tsx
<Dialog
  open={open}
  onClose={close}
  size="xl"
  closeLabel="Close"
  icon={<ArrowRight />}
  title="Move herons to the lake"
  description="The same herons leave the river count."
  summary={{ label: 'Lake', value: '+14', detail: 'river −14' }}
  footer={
    <>
      <Button variant="secondary" onPress={close}>
        Cancel
      </Button>
      <Button onPress={move}>Move 14 herons</Button>
    </>
  }
>
  {countGrid}
</Dialog>
```

```tsx
<Dialog
  open={open}
  onClose={close}
  sheetBelow="md"
  sheetGrabber
  canvas="grouped"
  title="Tally the roosts"
  summary={{
    label: 'Bats',
    value: counted ? String(counted) : '',
    detail: 'in all roosts',
  }}
  status="Nothing counted yet"
  footer={footerActions}
>
  <Card padding={4}>…</Card>
</Dialog>
```

`Toast` is an auto-dismiss confirmation on the popover layer, controlled by `open` and `onOpenChange`; it does not trap focus and closes after `timeoutMs` (default 800, or 6000 for a `warning` or `danger` toast, which must be read). `anchor` and `target` send it from a press to a destination. `tone` (`neutral` by default, `success`, `warning`, `danger`) tints its border and an optional consumer `icon` (a Lucide glyph, hidden from assistive technology); the message keeps the text color, so its words carry the meaning. A `danger` toast is announced as `role="alert"`, the others as `role="status"`, so do not wrap the message in another live region. A toast still dismisses itself: an error the person must act on belongs in the page. A toast is as wide as its message, up to the page's gutter (spacing step 4) on each side, so on a phone a long message wraps inside the gutter instead of running to the screen's edges.

A toast can also be a corner card that confirms a save: `placement="top-end"` puts it `space-4` from the viewport's top and end corner, `title` is a bold first line with the children as a muted detail under it (pass plain text, not a `Text`), `action` (`{ label, onPress }`) is one ghost small Button at the end that runs `onPress` and then closes the toast, and `showRemaining` adds a thin line that runs down with the time left. A toast with an action or the line takes the pointer, and its time (and the line) is held while the pointer is over it or focus is inside it; each opening starts with the whole time. Pass the time you want, such as `timeoutMs={10000}`, and close it yourself when it no longer applies (for example when the next sale starts). It is never modal and never takes focus; when it closes with focus inside (after its action), focus goes back to where it came from. Keyboard users reach the action in the Toast's place in the DOM, so render it right after the control that saves. A travelling toast ignores `placement` and `showRemaining`.

```tsx
<Toast
  open={saved}
  onOpenChange={setSaved}
  placement="top-end"
  tone="success"
  icon={<Check />}
  title="Heron count saved"
  action={{ label: 'Open', onPress: openCount }}
  showRemaining
  timeoutMs={10000}
>
  12 herons · 2 nests
</Toast>
```

`Switch` is a controlled on/off input. It keeps native checkbox keyboard behavior and exposes switch semantics. Provide the current `checked` value and update it in `onCheckedChange`.

`Switch` `layout="trailing"` (`switchLayouts`, default `"leading"`) puts the label and description first and the control at the end of a row as wide as its column, lined up with the label's first line, as a settings list draws it; the reading order follows. `checkedTone="success"` (`switchCheckedTones`, default `"accent"`) fills the track with the success colour while on, for a setting whose on state is the healthy one (3:1 or more on the surface in every palette; `Highlight` in forced colors); the thumb's place says the state either way. An unknown layout or tone throws a `RangeError`.

```tsx
<Switch
  label="Number the observers"
  description="Names stay out of the file"
  layout="trailing"
  checkedTone="success"
  checked={numbered}
  onCheckedChange={setNumbered}
/>
```

`Checkbox` is a controlled native checkbox for one independent form or confirmation choice. `checked` and `onCheckedChange` own its state. The consumer supplies `error` after validation to describe and style an invalid choice (associated by `aria-describedby` with `aria-invalid` and announced from a polite live region, as `Field`'s error is, never an alert); `required` retains native form semantics.

`Checkbox` `labelVisuallyHidden` (opt-in) keeps `label` as the checkbox's name but does not draw it, for a box that stands alone, such as a table's select column ("Select Mallard"); the box is then its own target, its drawn size (24 px) on a fine pointer and at least 44 × 44 px on a coarse one. `indeterminate` (opt-in) is the mixed state, such as "Select all" while only some rows are chosen: a dash on the accent fill (Highlight in forced colours), the native `indeterminate` property and `aria-checked="mixed"`, so Playwright's `toBeChecked({ indeterminate: true })` and `getByRole('checkbox', { checked: 'mixed' })` find it (Testing Library's `checked` query ignores the mixed state of a native checkbox; assert `aria-checked="mixed"` or the `indeterminate` property there). It wins over `checked` in the drawing and the state read out. A press reports `!checked` (with `checked` false: `true`, choose all); the box stays mixed until the props change.

`Checkbox` `appearance="tile"` (default `"plain"`; `checkboxAppearances`, `CheckboxAppearance`) draws the box, the label and the description inside a bordered tile (the md radius, a hairline in the border colour) as wide as its column, at least 52 px tall, for a set of choices laid out in a `Grid`, such as a store's services. The label's `::after` covers the whole tile, so a press anywhere on it, the description included, toggles the box; the name and description are unchanged. A chosen or mixed tile takes the accent edge and an invalid one the danger edge (which wins), each twice the hairline through an inset shadow so nothing moves; a disabled tile keeps its edge with its words faded. Forced colours draw the edges in `CanvasText`, `Highlight` and `Mark`. A tile with `labelVisuallyHidden`, or an unknown appearance, throws a `RangeError`. New classes `sw-checkbox-tile`, `sw-checkbox-tile-checked`, `sw-checkbox-tile-invalid`.

`RadioGroup` is a controlled fieldset of native radio choices. Supply a unique nonempty `value` for each option, one selected `value` or an empty value for no selection, a `legend`, and `onChange`. Long labels wrap in a vertical group. The consumer provides localized option labels and validation `error`; `required` keeps native form semantics. An option's optional `icon` (a `ReactNode`, such as a Lucide glyph) sits between the radio and the label, in the text color and the option's gap; it is `aria-hidden`, so the radio's accessible name stays the `label` text, and a press on it chooses the option as the label does. `legendVisuallyHidden` (opt-in) keeps the `legend` as the group's name for assistive technology without drawing it (`sw-sr-only`), for a group a visible heading already asks, such as a `Step` whose title is the question; the options move up to where the legend was.

`RadioGroup` `variant="grid"` (default `"rows"`; `radioGroupVariants`) draws the same native radios as equal pills in `columns` (2 to 7, default 3; `radioGridColumnCounts`) under an eyebrow legend, for a page that asks several short questions. The chosen one has the primary action's fill, an accent edge and heavier words; an option with a `description` is a two-line tile. The group's own width decides the columns: under 30rem seven become four and six three, under 20rem a step fewer, and five always stay, so keep five for answers as short as 1 to 5. Focus is the ring. It takes no `density`, `descriptionLayout` or option `icon`, and `columns` is only for a grid (a `TypeError`). New classes `sw-radio-group-grid` and `sw-radio-group-grid-2` to `-7`.

`RadioGroup` `descriptionLayout="stacked"` (default `"auto"`; `radioGroupDescriptionLayouts`, `RadioGroupDescriptionLayout`) puts every option's description on a second line under its label at every width, starting under the label's words, for long descriptions (what a role may do) that would otherwise sit far from their radio at the row's end on a wide screen. An unknown layout throws a `RangeError`. New class `sw-radio-group-stacked`.

Keyboard focus on a `RadioGroup` option or a `Checkbox` is a quiet tint behind its whole row, the control and its words together, with a bar in the accent (the focus ring's width, 2 px) down the row's start edge; nothing is ringed (a `RadioGroup` grid and a `tile` Checkbox are, since a filled cell would cover the tint), so a sheet that opens with the keyboard on its chosen option does not draw a box round a row. The tint is the one a `Table`'s current row and a `PickList`'s active row paint (8 % of the accent in the surface). On its own it is no focus mark (1.24:1 against the surface at most, where WCAG 1.4.11 asks 3:1), so the bar is the mark: the accent is 4.24:1 or more against the surface and 3.76:1 or more against the tint in every palette and scheme; forced colours keep the bar in `Highlight`. Tint and bar reach a spacing step past the row's sides without moving anything. The chosen state is the filled mark alone. A `Checkbox` with `labelVisuallyHidden` (a box with no row) keeps a ring round its box and a `tile` one round the tile, the bordered boxes that take the ring every field and button takes. A `RadioGroup`'s drawn `legend` stands a spacing step (8 px) above its first option, clear of that option's tint; a `legendVisuallyHidden` one adds nothing.

`RadioGroup` `density` and `Checkbox` `density` (`'comfortable'`, the default, or `'compact'`; `choiceDensities`, `ChoiceDensity`) set the row's height: compact rows are 36 px on a fine pointer, for a list of options in a sheet, and stay 44 px on a touch screen, as `ThemeProvider density="compact"` does for a whole page. An unknown density, and a compact `tile` Checkbox, throw a `RangeError`. `Checkbox` `besideField` puts a checkbox on the control line of the labelled `Field`s in its row (a `Grid` or an `Inline` whose items start at the top): it leaves the room a field's label and its gap take over the checkbox's row, a compact one centred on the control. Leave it off where the row stacks (a phone's one column); with `appearance="tile"` or `labelVisuallyHidden` it throws a `RangeError`.

```tsx
<RadioGroup
  density="compact"
  legend="Why the count stopped"
  value={reason}
  onChange={setReason}
  options={reasons}
/>
```

```tsx
<RadioGroup
  legend="Check type"
  onChange={setCheckType}
  options={[
    { value: 'personal', label: 'Personal check', icon: <User /> },
    { value: 'company', label: 'Company check', icon: <Building2 /> },
  ]}
  value={checkType}
/>
```

An option's optional `description` (a `ReactNode`) is secondary text for that option alone, such as its history. It is a muted caption after the label, at the row's inline end, while the two fit on one line; when they do not, and always below the `md` breakpoint, it wraps to a second line that starts under the label text, not under the radio. The label keeps the first line. An option with a description fills the group's width. The description is the radio's accessible description (`aria-describedby` on that option's input), while its name stays the `label` text, and a press on it chooses the option as the label does. A disabled option fades its description with the rest of the option. It may hold phrasing content such as a small `Badge`, but nothing interactive, because it sits inside the option's `<label>`. A description taller than the label, such as a default-size `Badge`, grows the row downward; the label stays on the radio's line. `undefined`, `null`, `false`, `true` and `''` are no description. Any other node is one, including `0` and a component that renders nothing, so pass `undefined` when there is nothing to say. The group's own `description` still describes the whole group.

```tsx
<RadioGroup
  legend="Sighting source"
  onChange={setSource}
  options={[
    {
      value: 'observer',
      label: 'Field observer',
      icon: <User />,
      description: <Badge size="sm">Most recent</Badge>,
    },
    {
      value: 'camera',
      label: 'Camera trap',
      icon: <Camera />,
      description: '2 sightings · last Sep 13, 2026',
    },
  ]}
  value={source}
/>
```

`SegmentedControl` is one exclusive choice shown as a track of segments (`role="radiogroup"`), named by `aria-label` or `aria-labelledby`, with a controlled `value` and `onChange`; `variant="filled"` gives every segment the same width and fills the selection with the accent, and `disabled` keeps the choice visible but inert. `error` puts a message under the track (`sw-field-error`), links it to the group by `aria-describedby` and sets `aria-invalid` and a danger outline on the group (`Mark` in forced colors); as `Field`'s it is announced politely from a live region that is always there, never as an alert, and an empty string is no error. `required` sets `aria-required` on the group; since the control has no label of its own, the element that labels it shows the mark. The track sits in a `.sw-segmented-field` wrapper that holds the message and takes the track's place in the layout, so a `ref` still reaches the `radiogroup`. `error` is for a control in a `Stack` or block layout, where the track keeps its width and the message wraps under it. While it shows a message the field is at least 24ch wide, capped at its container, so a short compact track does not squeeze the message into a column. In an `Inline` the field therefore grows and the rest of the row moves, while the track keeps its labels' width. An item's `icon` (such as a small `GlyphTile`) sits before its label, hidden from assistive technology, so the label names the segment; when any item has one, a compact track takes the `md` control height and label type on a subtle fill, with the selected item raised, and a filled track keeps its look and only gains the marks.

`SegmentedControl` `fullWidthBelow="md"` makes the control fill its column below that breakpoint, its segments sharing the width equally whatever the variant (a raised track too); from `md` up it keeps its own width. `size="sm"` (`segmentedSizes`, default `"md"`) pads every segment a step less and keeps each label on one line, ending in an ellipsis past its share while its name keeps the whole label, so three or four segments with counts fit a phone's card (a segment with a mark keeps its padding, and the label truncates on any variant). The ellipsis is a last resort that sighted people cannot expand: keep `sm` labels short enough to fit at the widths you expect, at 200 % zoom too, and never let the hidden part carry meaning. An unknown breakpoint or size throws a `RangeError`.

```tsx
<SegmentedControl
  aria-label="Field log"
  variant="raised"
  size="sm"
  fullWidthBelow="md"
  items={[
    { id: 'changes', label: 'Changes 57' },
    { id: 'people', label: 'People 12' },
  ]}
  value={log}
  onChange={setLog}
/>
```

`variant="raised"` (opt-in; default `"compact"`) is a grey track (the quiet muted fill, no border, corners concentric with the segments' small radius) as wide as its segments even in a `Stack`; every segment is the `md` control height in label type with its words in the text color at medium weight, and the selected one is the surface raised by the small elevation at label weight; in the dark scheme, where a shadow does not show, it draws a hairline ring in the muted color instead (3:1 or more on the track in every dark palette). Item `icon`s keep that look, and `error` and `disabled` behave as on the other tracks. It is the same radiogroup with the same keys; forced colors outline the track and the selected segment.

```tsx
<SegmentedControl
  aria-labelledby={directionLabelId}
  error={directionError}
  items={[
    { id: 'add', label: 'Add' },
    { id: 'remove', label: 'Remove' },
  ]}
  onChange={setDirection}
  required
  value={direction}
  variant="filled"
/>
```

`Tabs` is the strip for the sections of one page (`role="tablist"`, one `role="tab"` button per item; arrow keys, Home and End move and select), and `TabPanel` is each section's content, hidden while another tab is current. `sticky` (default `false`) keeps the strip at the top of the viewport, under `env(safe-area-inset-top)`, while a long panel scrolls under it, on the same layer as a sticky `AppHeader` (so a page uses one or the other at the top edge). The stuck strip is a full-bleed band of the page canvas, not a glass card: the canvas color at nine parts in ten over the glass blur, with the strip's hairline under it, solid canvas under Reduce Transparency and in forced colors. A sticky element only sticks within its parent: make the strip a direct child of the long page container that also holds the panels, not of a padded `Box` round the strip alone, and keep `overflow` visible on its ancestors. Put the page's side gutter on the title and the panels instead: each tab's inline padding is the md control's 16 px (spacing step 4), so the first label lines up with a `space-4` gutter when the strip runs edge to edge. A strip whose labels do not fit scrolls sideways, and while labels are scrolled out past an inline edge that edge draws the same inset shade as a wide `Table` (none in forced colors), so a phone shows there are more tabs.

`Nav` is a labelled `nav` of a workspace's destinations, links or buttons one token gap apart. A `Button` inside it is at least 44 × 44 px on a coarse pointer, whatever its `size`, so a compact row of destinations is still a touch target on a phone or a tablet.

`appearance="words"` (opt-in; default `"default"`, `navAppearances`) draws every destination, a link or a `Button` of any variant, as plain words: no fill, border or underline, label type, the others in the muted color at medium weight and the current one (`aria-current`, not `"false"`) in the text color at label weight. A Button keeps its size, padding, touch target and focus ring; hover lifts a destination to the text color where the pointer can hover, never a disabled one. The current mark is color and weight, so each destination's words must be visible: a glyph-only destination has no weight to change (keep `default` for a glyph rail). Forced colors draw the current one's border in Highlight and underline its words. An unknown value throws a `RangeError`.

`WorkstationFrame` is a screen worked at all day, such as a counter or a dispatch desk: a `header`, a main column (`main`, the children over `mainFoot`) and a side column (an `aside` named by `sideLabel`, `side` over `sideFoot`) on the surface, 25rem wide, flush to the window's edge with a hairline on its inner side. From `md`, in a window at least 30rem tall, it is exactly the window's height and the page never scrolls: only the main content and the side's content do, each over its pinned foot, and each is a keyboard stop only while it has more to show. In a narrower or shorter window, and printed, it is one column that scrolls with the page. One child fills the main column: a centred `Stack`, or a `Card` holding a `Table maxHeight="fill"`. Put it alone on the page, with an `AppHeader` that is not sticky, on `ThemeProvider canvas="grouped"` so the side stands apart. A row of keys that may wrap is an `Inline wrap` of `Button width="full"`. A side without a name throws a `RangeError`.

`WorkstationFrame` `mainAlign="center"` (opt-in; `fill` is the default; `workstationMainAligns`) draws the main content as a gate, a screen that asks one thing before work goes on, such as who is at the counter: each child of the main column at most 35rem (560 px) wide, centred across it, and the content centred down it, starting at the top and scrolling where the window is too short. Compose the gate from a centred `Stack`: a title, one hint line, the choices (`PersonPicker`, or `ListGroup` tiles) and a control under them. `mainAlign="top"` is the same 35rem column centred across the main column and anchored at its top, its first line level with the side's first line (the main body takes the side body's top padding), for a step worked beside the side, such as taking a payment.

`ItemGrid` is a list of things to open, two to a row and one where the grid itself is under about 20rem wide: a round mark (a `GlyphTile shape="round"`) and a name on the subtle fill, each a button that opens the menu of what can be done with it (`actions(id)` returns `name`, `label` and `destructive`; `onAction(id, name)` runs it), with `ActionMenu`'s keyboard, Escape and placement. Give it the list's `label`, and an item's `accessibilityLabel` when its name alone is not enough ("Tigres, Division 1"). A cell shows two lines of a long name; its menu starts with the whole of it. When a command takes the focused cell away, at once or after a `Dialog` that asked, the focus moves to the cell now in its place, or the last one; with none left `onEmptied` places it. Keep `actions` and `onAction` stable so a long list draws again only what changed. A blank label, an item with no action, or a mark with no letters or more than three throws a `RangeError`. Answers to choose from are a `RadioGroup variant="grid"`.

`StepPage` is one full page of a stepped task, the web twin of native's: `progress` (`step`, `steps` and your `label`, read as words) with a `close` mark, the `title` as the page's `h1`, the questions, and one solid `action` (a `Button size="lg"`) over a quiet line with `back` at its start and `quietAction` (a `Button variant="quiet"`) at its end. It is the page's `main` in a centred 35rem column, so put it alone on the page. The document scrolls; the foot sticks to the window's bottom edge while the page is longer than the window, except in a window under 30rem tall. Ask the questions with `RadioGroup variant="grid" columns={3}` (2 to 7; an option with a `description` is a two-line tile) and a name with `Field variant="title"`. Your router moves between pages and places the focus; do not turn the page when an answer is chosen, since arrow keys choose as they move. A blank title or label, or a step outside `1..steps`, throws a `RangeError`.

`PageFrame` is a page's frame with a pinned foot, for a page of forms and tables that is not a `WorkstationFrame`: an optional `header` (a bar across the top, such as an `AppHeader appearance="bar"`), the page in `main`, and a `foot` that sticks to the window's bottom edge. The frame is at least the window's height and `main` takes the room left, so on a short page the foot is at the bottom of the window (an `ActionBar` at the end of a short page would rest under its last row, halfway up), and a long page scrolls under it; the document scrolls, not the frame. `main` and the foot share the page's gutter (spacing step 4), and `contentMaxWidth="container"` centres both at the container width. A page deep inside the frame gives its own actions to the foot with `PageFrameFoot`, rendered where it would have put the bar: its children are drawn in the frame's foot through a portal (after the frame has mounted; nothing on the server), which follows `main` in the document, so they are still the page's last stop. An empty foot takes no room. Put the frame alone on the page, not inside an `AppShell`, whose `main` it would repeat. An unknown `contentMaxWidth`, or a `PageFrameFoot` outside a frame, throws a `RangeError`.

```tsx
<PageFrame
  contentMaxWidth="container"
  header={
    <AppHeader appearance="bar" sticky={false}>
      {office}
    </AppHeader>
  }
>
  <Stack gap={5}>
    <PageHeader title="Evening count" />
    {hides}
    <PageFrameFoot>
      <ActionBar status={status}>
        <Button variant="neutral" onPress={cancel}>
          Cancel
        </Button>
        <Button onPress={save}>Save the count</Button>
      </ActionBar>
    </PageFrameFoot>
  </Stack>
</PageFrame>
```

```tsx
<WorkstationFrame
  header={
    <AppHeader appearance="bar" padding={2} paddingX={4} sticky={false}>
      Hide 2
    </AppHeader>
  }
  mainFoot={
    <Inline gap={2} wrap>
      <Button keyHint="F2" onPress={find} variant="neutral" width="full">
        Find bird
      </Button>
    </Inline>
  }
  side={<LastBird />}
  sideFoot={<Text variant="figure">{total}</Text>}
  sideLabel="Total"
>
  <BirdsTable />
</WorkstationFrame>
```

`NavMenu` is a narrow header's navigation as one button: the word for where the person is opens the destinations as a full-width list of links under the header, the rest of the page dimmed. A dot says something waits at another destination, and the button's name says what. `SectionNav` with `overflow="scroll"` beside it keeps the area's pages on one row:

```tsx
<AppHeader appearance="bar">
  <Inline gap={2} justify="between">
    <NavMenu current="Trails" items={areas} label="Areas" onNavigate={go} />
    <SectionNav
      appearance="filled"
      aria-label="Trails pages"
      items={pages}
      overflow="scroll"
    />
  </Inline>
</AppHeader>
```

`NavCount` puts a count after a destination's words, such as the tasks waiting in an area: place it inside the link or `Button`, after its words (`<a href="/tasks">Tasks<NavCount count={8} /></a>`). It is the pill `SectionNav`'s item `count` draws (the danger color with its on-color figures, an edge in forced colors), a space-2 after the words in a link or a Button, the link keeping its siblings' height, and it is read as part of the destination's name ("Tasks 8"). `count` is a whole number; 0 shows nothing. `countLabel` says what it means in your words ("8 tasks to do"): it is read in place of the bare number ("Tasks 8 tasks to do") and the pill is hidden from assistive technology. `tone="accent"` (default `"danger"`, `navCountTones`) draws the pill in the accent color with its on-color figures, for a count that is news rather than work waiting, such as what was added since the person last looked; its size, spacing and name are the same. `tone="warning"` draws it in amber, for work that needs the person but is not urgent ("needs you"): the warning tint with the warning ink (a warning `Notice`'s, 4.5:1 in every palette) inside a warning edge. Give an accent or warning count a `countLabel` ("3 new", "2 to confirm") so its words, not its color, say what it is, and place either tone on a neutral or ghost destination, never a filled one of the same color. A count that is not a whole number from 0, a blank `countLabel` or an unknown `tone` throws a `RangeError`.

```tsx
<Nav appearance="words" aria-label="Areas">
  <Box as="a" href="/sightings">
    Sightings
  </Box>
  <Box as="a" href="/tasks" aria-current="page">
    Tasks
    <NavCount count={8} countLabel="8 tasks to do" />
  </Box>
  <Box as="a" href="/field-notes">
    Field notes
    <NavCount count={3} countLabel="3 new" tone="accent" />
  </Box>
</Nav>
```

`SectionNav` is the navigation between the sections of one area, such as a portal's pages: a labelled `nav` (`aria-label` or `aria-labelledby`) of links from `items` (`{ id, label, href, current?, icon?, count?, countLabel?, tag? }`), quieter than a workspace's `Nav`. `current` is `'page'`, `'location'` (a page inside that section, such as a detail page under its list) or a boolean, written as `aria-current`; the current item is in the text color over an accent underline, or, from `verticalFrom` (a breakpoint) up, where the items stack as a side list, a bar at its start. `icon` is a decorative glyph before the label. `onNavigate` takes a plain press after preventing the browser's navigation, for a client router; a press with a modifier key or the middle button keeps the browser's behavior, and without `onNavigate` the links carry no handler, so a server component can render the nav. `count` (a whole number) is how many things wait in a section, such as tasks: a filled pill after the label, in the danger color with its on-color figures, read as part of the link's name ("Tasks 3"); 0 shows none, and there is no cap. `countLabel` says what the count means in your words ("3 tasks to do"): it is read in place of the bare number and the pill is hidden from assistive technology. `tag` is a short status after the label (and after the count pill), such as `<Badge tone="warning">Needs setup</Badge>`, as `ListRow`'s `tag`: it is inside the link, so it is read as part of the link's name ("Sales Needs setup"); words or a `Badge`, never a control (it is inside the link); keep it to a word or two, since it never wraps and must fit beside the label on a phone. In a row (the underline or the filled one) it follows the label after the usual small gap; in a side list (`verticalFrom`) the label keeps the link's start and the tag sits at its end, on the label's line. It never shrinks or wraps, so a long label wraps beside it instead, and the link keeps its focus ring, its 44 px coarse-pointer target and its forced-colour and right-to-left behaviour. A tag that draws nothing (`''`, a boolean, `null`) is left out. `appearance="filled"` (default `"underline"`) is a quiet row of page buttons for an area's sub-navigation beside its name: no hairline and no underline or start bar, every link the `sm` control with the small radius at weight 500, the current one on a soft muted fill in the text color at 600 (a 2 px `Highlight` edge in forced colors), in the row or the side list. A coarse pointer gets 44 px targets. Empty or duplicate ids, empty labels, a `count` that is not a whole number from 0, a blank `countLabel` or one without a `count`, an unknown `verticalFrom` or `appearance`, and a `tag` with `appearance="segmented"` throw a `RangeError`. Use `Tabs` for panels on one page.

```tsx
<SectionNav
  aria-label="Reserve office"
  items={[
    { id: 'counts', label: 'Counts', href: '/office/counts', current: 'page' },
    { id: 'rangers', label: 'Rangers', href: '/office/rangers' },
  ]}
  onNavigate={(item) => navigate(item.href)}
  verticalFrom="md"
/>
```

`appearance="segmented"` is a page's views as a segmented control that keeps the address: SegmentedControl's raised track (the quiet grey fill, the current link raised on the surface, its small elevation clipped at the track's edge, a muted hairline ring in the dark scheme), but links, each with its `href`, so the view lives in the address, and `onNavigate` lets a client router move on a plain press. The links stay on one row; when they do not fit (a phone), the track scrolls sideways inside itself, never the page, and each link is the md control height (44 px on a coarse pointer). Use it for a page's views, such as a report's Overview, Items and Trends; use SegmentedControl for a choice that is not a place. It takes no `verticalFrom` and no item `tag` (a `RangeError`): its views are short words on one row, where a status would crowd the raised current view; say a view's state on the view itself. The track scrolls the current view into the track's view on mount and whenever the current view changes (a small client part, so SectionNav still renders on the server; there the first paint shows the track unscrolled until hydration), so a phone opened on a later view shows it; only the track moves, never the page. A link's `count` pill works here as in the other appearances.

`fullWidthBelow="md"` (segmented only; a `RangeError` on another appearance or an unknown breakpoint) has the track fill its column below that breakpoint, its links sharing the width equally (SegmentedControl `fullWidthBelow`'s grid), instead of scrolling sideways; a label longer than its share ends in "…" on its own box (`sw-section-nav-label`, the span every link's words now sit in), the link's name keeping the whole label. Keep the labels short enough to fit a phone, at 200 % zoom too. From the breakpoint up the track keeps its links' width.

```tsx
<SectionNav
  appearance="segmented"
  aria-label="Views"
  items={[
    {
      id: 'overview',
      label: 'Overview',
      href: '?view=overview',
      current: 'page',
    },
    { id: 'species', label: 'Species', href: '?view=species' },
    { id: 'trends', label: 'Trends', href: '?view=trends' },
  ]}
  onNavigate={(item) => router.push(item.href)}
/>
```

`AppShell` is a web workspace's frame: a pinned side navigation of grouped destinations beside the page, which it renders in `main` and which scrolls with the document (`main` is never its own scroll box). `groups` is a list of `{ id, label?, items }`; each item is `{ id, label, href, icon, count?, countLabel?, countTone?, current? }` with `SectionNav`'s rules for `current`, `count` and `countLabel` (the same shared count pill, read in the link's name), `countTone` one of `NavCount`'s tones (`danger` by default, `warning` for amber, `accent`; it needs a `count`), and `icon`, the consumer's decorative glyph, is required because the rail shows nothing else. `navLabel` names the navigation (and the drawer). `onNavigate` takes a plain press for a client router, as `SectionNav`'s does: the item, after the browser's navigation is prevented; a modifier or middle press keeps the browser's behaviour.

The layout follows the window, with generated media queries only. From 75rem (1200 px, an internal width of the component, not a public breakpoint) the sidebar is 15rem on the solid surface with a hairline at its end, sticky at the top at the viewport's height: `header` (a workspace switcher such as an `ActionMenu`), the groups (a group's `label` is a small muted caption naming its list), `footer` (the account menu) under a hairline; only the nav scrolls, and only when it is taller than the window. Each destination shows its glyph, label and count; the current one takes `SectionNav filled`'s quiet fill at the label weight; a coarse pointer gets 44 px rows. From `lg` (64rem) to 75rem it is a rail of glyphs, the 44 px target wide: labels are visually hidden but stay in each link's name and show in a `Tooltip` on hover or keyboard focus, a count is the pill on the glyph's corner, group captions become hairlines, and `railHeader`/`railFooter` replace `header`/`footer` (none is drawn without them). Below `lg` there is no sidebar: a sticky `AppHeader appearance="bar"` holds an icon-only ghost menu button (`menuIcon`, named `labels.openMenu`), `barTitle` and `barEnd`. The menu opens a modal drawer on the top layer from the inline start (the end in right-to-left), sliding in unless reduced motion is asked for, with a close button named `labels.closeMenu` where the menu button was, then `header`, the nav and `footer`. Escape, a press outside, the close button or a plain press on a destination close it; after the first three focus returns to the menu button, while a chosen destination leaves focus to the page it moves to. A window widened past `lg` closes it too. `menuCount` (a whole number) puts the shared count pill on the menu button's top end corner, read in its name after `labels.openMenu` and a comma ("Open menu, 6 need you", with `menuCountLabel` in place of the bare number; the pill is hidden from assistive technology); 0 shows none and leaves the plain name, `menuCountLabel` and `menuCountTone` then having no effect; `menuCountTone` takes `NavCount`'s tones. The pill shows the number as given, with no cap such as 99+: cap it in your own words if a count can grow that large. `pageBar` is a band at the top of `main` on every layout, such as a page's context pickers and its search: the solid surface with a hairline under it, padded space-2 by the page's inline padding (space-4 below `lg`, space-6 from it; pad your page to match), its children a wrapping row with space between them. It is sticky: from `lg` at the window's top, below `lg` right under the top bar, whose height the shell measures (it falls back to the bar's usual height before that). `header` and `railHeader` may hold an interactive trigger, such as an `ActionMenu` or a switcher drawn as its glyph alone in the rail: its popup opens on the top layer, so neither the sidebar nor the drawer clips it. `header` and `footer` render in the sidebar and again in the open drawer (and `railHeader`/`railFooter` beside them in the hidden sidebar), so a slot's content can be mounted twice at once with separate state: give it no fixed DOM `id` (use `useId`), and keep state that must survive opening the menu, such as a selection, in your own component. Forced colours draw the links as `LinkText`, the current one with a `Highlight` edge. A blank `navLabel` or menu label, no groups, an empty or duplicate group id, a blank group label, an empty group, an empty or duplicate item id (across groups), an empty label, a missing icon (or one that draws nothing: a boolean, `''` or `0`), a `count` that is not a whole number from 0, a blank `countLabel` or one without a `count`, an unknown `countTone` or one without a `count`, a `menuCount` that is not a whole number from 0, a blank `menuCountLabel`, an unknown `menuCountTone`, and a `menuCountLabel` or `menuCountTone` without a `menuCount` throw a `RangeError`.

```tsx
<AppShell
  navLabel="Field station"
  groups={[
    {
      id: 'field',
      items: [
        {
          id: 'today',
          label: 'Today',
          href: '/today',
          icon: <CalendarDays />,
          current: 'page',
        },
      ],
    },
    {
      id: 'reserves',
      label: 'Reserves',
      items: [
        {
          id: 'wetlands',
          label: 'Wetlands',
          href: '/wetlands',
          icon: <Waves />,
          count: 3,
          countLabel: '3 sightings to check',
        },
        {
          id: 'forests',
          label: 'Forests',
          href: '/forests',
          icon: <Trees />,
          count: 2,
          countLabel: '2 to confirm',
          countTone: 'warning',
        },
      ],
    },
  ]}
  onNavigate={(item) => navigate(item.href)}
  header={<StationMenu />}
  railHeader={<StationTile />}
  footer={<AccountMenu />}
  pageBar={<CensusBar />}
  barTitle={<Text variant="label">Heron Marsh</Text>}
  menuIcon={<Menu />}
  menuCount={5}
  menuCountLabel="5 need you"
  menuCountTone="warning"
  labels={{ openMenu: 'Open menu', closeMenu: 'Close menu' }}
>
  <Box padding={5}>{page}</Box>
</AppShell>
```

`AppShell` `skipLink` (opt-in, `AppShellSkipLink`: `{ label }`) puts a "skip to main content" link first in the shell, before the top bar and the sidebar, in the consumer's words (`label`, such as "Skip to main content" or "Saltar al contenido principal"), so a keyboard user passes every destination on each page (WCAG 2.4.1). It is visually hidden until it has focus, then drawn as `SiteHeader`'s skip link (a pill on the surface in the text colour with the accent ring, the control height) fixed at the window's top start, over the sidebar, the compact bar and a page bar, however far the page has scrolled. The shell gives its `main` an id and `tabindex="-1"` only when the link is there, so no `href` is needed: a press (Enter included) moves focus to `main` without following the fragment, so a hash router's address and the history are unchanged, and the next Tab reaches the page's first control. `main` shows no ring while it holds that focus (it is not a control). Forced colours draw the link as a link on the system canvas. A blank `label` throws a `RangeError`.

```tsx
<AppShell skipLink={{ label: t('skipToMain') }} {...shellProps}>
  {page}
</AppShell>
```

```tsx
<Stack gap={3}>
  <Box paddingX={4}>
    <Text variant="title">Wetland reserve</Text>
  </Box>
  <Tabs
    aria-label="Reserve log"
    id="reserve"
    items={groups}
    onChange={setGroup}
    sticky
    value={group}
  />
  <Box paddingX={4}>
    <TabPanel id="birds" tabsId="reserve" value={group}>
      {birdLog}
    </TabPanel>
  </Box>
</Stack>
```

`Table` aligns data in rows inside its own keyboard-reachable scroll region, named after the table. While the table is wider than the region, each inline edge with columns scrolled out past it draws a soft inset shade (`sw-scroll-more-start`, `sw-scroll-more-end`, mirrored right to left), so a phone, whose scrollbars stay hidden, still shows that the table goes on; a table that fits draws none, and in forced colors the system scrollbar is the cue. `TableCell` takes `numeric` (tabular numerals, end aligned), `align` and `truncate`; `density="compact"` densifies cells. `TableRow selected` sets `aria-selected` and marks the row with a 4 px accent bar at its inline start (3:1 or more against the surface and the page), the right edge in a right-to-left table. The bar is drawn inside the first cell's padding and takes no layout space, so no column moves when a row is picked, and the row takes no fill, so text, muted and accent text keep their contrast; forced colors keep the bar in the system highlight.

`Table flush` (opt-in) sets a table level with its `Card`'s padding: every row's first cell loses its inline-start padding and its last cell its inline-end padding (after the density rules), so the columns share the card title's edges (`sw-table-flush`). A flush table must fit its card, so its text wraps, a `width="min"` column's too (which there shares the room like any other column); figures wrap or keep one line as in any table. A sortable header's button, which elsewhere reaches a step into its cell's padding for its focus ring, keeps inside the cell at a flush edge, its focus ring drawn inside the button so the ring stays inside the table, and a sortable first or last column never widens the table. A selected row's bar is drawn in the first cell's padding, so do not pair `flush` with `selected` rows. A group header names several columns: a header cell `TableCell as="th" scope="colgroup" colSpan={n}` in a first header row is centred over them, and a header beside it that spans both header rows (`rowSpan={2}`) sits on the lower row's line, with its columns' names. Where a pointer can hover, a sortable column that is not the sorted one shows its quiet up-and-down pair only while its header button is hovered or focused (the pair keeps its room, so nothing moves); a touch screen and forced colours keep it shown.

`TableRow pressable` (opt-in) makes the whole row the pointer target of its one action, such as a search result that is picked: a plain primary press anywhere on it calls `click()` on the row's first link or button, so the action's own handler runs. Left alone: a modifier key or non-primary button, a press already handled, a press on another control, a press that ends a text selection (text stays selectable), and a disabled or missing action. Keep one control in the row: a control placed before the action (an icon button, say) would take the row's press. The row is not a control (no role, no tab stop), so keyboard and screen reader users use the action itself. It takes the pointer cursor and the quiet fill while hovered, pressed (a brief flash on touch) or while its action has keyboard focus (a `Highlight` outline in forced colours), and underlines its action on hover (`sw-table-row-press`). On that fill a muted cell and muted words in the cells take the text colour (see "Muted words on a row's quiet fill" under `FixtureRow`). A consumer `onClick` runs once per press. Each click of a double click presses the action, as a native button's would, so keep it safe to repeat. `TableCell onPress` (a body cell or a row header in `TableBody`) makes the cell's children that action: a button in the cell's own text style at weight 600, underlined on hover and focus, with the accent focus ring (`sw-table-action`); a non-function value or one on a sortable header throws a `TypeError`.

`TableSelectCell` is a table's select column: a cell (`as="td"`, the default, in a body row, or `as="th"` in a `TableHeader` row, which gets `scope="col"`) holding one `Checkbox` with `labelVisuallyHidden`. Its props are `label` (the box's name, not drawn: "Select all", "Select Mallard"), `checked`, `indeterminate`, `onCheckedChange` and `disabled`. The column is as wide as the box (`sw-table-select`), and 44 px wide on a coarse pointer, where the box is the 44 × 44 px target; a fixed table sizes columns from its header row, so put one in the header too. Mark a chosen row with `TableRow selected`; a press on the box is left alone by `TableRow pressable`. The consumer keeps the chosen set and works out "Select all"'s `checked` and `indeterminate`. A blank label or an unknown `as` throws a `RangeError`.

```tsx
<TableRow pressable>
  <TableCell onPress={() => pick('Red fox')}>Red fox</TableCell>
  <TableCell>Forest</TableCell>
</TableRow>
```

A header `TableCell` (`as="th"`) with `sort` (`'ascending'`, `'descending'` or `'none'`) and `onSort` is its column's sort control: its children become a button in the header's own style with a chevron (before the name in a `numeric` or end-aligned column), and the cell carries `aria-sort` only while it is the sorted column. `sort` on a data cell, or one of the two without the other, throws a `TypeError`. `Table` `layout="fixed"` (default `auto`) sizes the columns from the header row alone, so a filter that hides a row moves no column, and `verticalAlign="top"` (default `middle`; `tableVerticalAligns`) starts every cell of a tall row on its first line, while `verticalAlign="baseline"` puts every body cell's first line of text on one line (a name with lines under it, figures, and a `Field`'s typed value, with or without a line under the field); the header and the footer keep the middle, and a `TableSelectCell`'s box is centred on that line. `TableCell` `width` is `min` (an auto table's column takes the least room its content allows, on one line; set it on each cell of the column) or a size, `xs` to `xl` (4, 6, 8, 12 and 16 rem); in a fixed table a column without a width shares what is left, so leave one column, such as a description, unsized. The HTML `width` attribute is not accepted. Unknown values throw a `RangeError`.

A ledger read across as well as down takes `Table` `columnRules` (a hairline at the inline start of every cell after a row's first, mirrored right to left) and `TableCell` `tone` (`success`, `danger`, `muted` or `accent`: the cell's text in the theme colour, as `Text color` uses it; never the only signal, so keep the sign or the words). `TableRow` `variant="sub"` (default `"default"`) sets a row under the one above, as a batch's items: its row header, a `TableCell as="th" scope="row"`, is indented a `space-6` step with a guide bar at the indent (a sub row without a row header is not indented). `TableRow` `variant="total"` is a total mid-table, such as a subtotal the rows above add up to before the table goes on: its cells at weight 600 under a 2 px rule across its top (the cells' own collapsed top border, so forced colors keep it), as a `TableFooter` total is drawn, with no fill, so accent text in it keeps the contrast it has on the table's own surface. Name it with a row header and keep it in the body, after the rows it adds up (not the body's first row under a pinned header, whose rule would sit on its own); a cell's `tone` keeps its colour, and `struck` works on it. Its cells are all at weight 600, so a quiet link or a `TableCell onPress` action in it is no longer set apart by weight: keep a total row's name plain text (a `TableFooter` row is the same). `TableRow` `struck` keeps a voided row on the record: the subtle fill and the text muted and struck through, toned cells included; it works with any variant. A line-through is not read aloud, so say why in the row, such as a `Badge` "Voided": a Badge in a line of text is not struck, but one that is itself a flex item (a direct child of `Inline`) is, so put it in the title's line. A row header in the body or footer (`th scope="row"`) reads as body text. `TableRow` `rule="after"` (opt-in, `TableRowRule`; `tableRowRules` lists the values) draws a rule under the row, such as the cut under the last playoff place: its cells' bottom border 2 px in the muted grey, stronger than the 1 px hairlines between rows (3:1 on the surface) without a colour's meaning, kept in `CanvasText` in forced colors and resolved over the next row's top by the collapsed-border model. The row's words, weight and fill are unchanged and the line is not read aloud, so say what it means in words beside the table ("The line under 4th place marks the playoff places"). It works with any variant, `struck` and `selected`; class `sw-table-row-rule-after`. An unknown `tone`, `variant` or `rule` throws a `RangeError`.

`Table` `stickyHeader` pins the header: the whole `TableHeader` as one group, every row in it (the column headings and any row under them, such as a running total) with all its cells, `th` and `td`, each row under the one above, on the glass with its row and column rules. `true` (default) pins it to the top of the table's own scroll region, `false` lets it scroll away, and `'page'` pins it to the page's top as the page scrolls. With `'page'`, while the table fits its width its region stops being a scroll box (`sw-table-sticky-page`), so the header stays in view under any sticky `AppHeader` (which covers it); a table wider than its region scrolls sideways in it and pins inside it. Use it for a long table whose last row, such as a non-sticky `TableFooter` total, should scroll with the rows. An unknown value throws a `RangeError`.

```tsx
<Table aria-label="Site census" stickyHeader="page">
  …
</Table>
```

`TableFooter` is the table's `tfoot`, for a total: its cells are set at weight 600 under a 2 px rule across its first row (drawn on each cell's `::before`, so forced colors keep it), and a `TableCell as="th" scope="row"` in it names the total. `sticky` pins the footer to the bottom edge on the header's glass (solid under Reduce Transparency, the system canvas in forced colors), on its own layer over the cells and the pinned header. While the table fits its width, a table with a sticky footer stops being a scroll box, so the footer pins to the page's bottom and the sticky header to its top as the page scrolls; a sticky `AppHeader` covers that header. A table wider than its region scrolls sideways in it and pins to the region instead. A sticky `ActionBar` covers a pinned footer, and so does a `Dialog`'s pinned footer, so do not pair them.

`Table` `maxHeight` (opt-in, `{ rows: number }`, type `TableMaxHeight`, or `'fill'`) bounds the table's height by a row count, and the rest of the rows scroll inside the table's own region: the region is as tall as that many single-line body rows plus the header row and, when there is one, the footer row (from the type and spacing tokens the cells are drawn with, compact density included, a sorting header as tall as its buttons and the 44 px touch target on a coarse pointer; rows of two lines or with controls, a second header or footer row, and a horizontal scrollbar that takes room show fewer at a time). The header pins to the region's top and a `TableFooter sticky` total to its bottom, so a total over every row stays in view while the rows scroll; a non-sticky footer scrolls with the rows. The region stays a keyboard stop named after the table, and while rows are scrolled out past its top or bottom that edge draws the scroll shade (`sw-scroll-more-top`, `sw-scroll-more-bottom`): cast from the pinned header's last row (a header cell spanning rows from an earlier row casts none) or total over the rows under it, or from the region's own edge where nothing is pinned; none in forced colors. While the region has keyboard focus, the pinned header and total carry the part of its focus ring they cover (their side parts on the first and last cells, so avoid `rowSpan` in a bounded table's header). Printed, every row shows. A bounded table never pins to the page, and without `maxHeight` the page pinning above is unchanged. `stickyHeader` `'page'` or `false` with it, a value that is neither, or a row count that is not a whole number from 1 throw a `RangeError`.

`maxHeight="fill"` bounds the table by the room there is: its region takes all the height its flex column has left (a `WorkstationFrame`'s main content, a `Stack` of a set height), the same with one row or forty, and the rows scroll in it as above. Directly inside a `Card` it fills through it: the Card takes that height and clips the rows to its corners, so give it `padding={0}`. In a column with no set height every row shows.

`TableRow` `current` (opt-in) is the one row a person is on, such as the last line scanned: a quiet accent tint edge to edge (its muted words darkened to keep 4.5:1; a Highlight outline in forced colours) and `aria-current="true"`. In a bounded table it is scrolled into view when it becomes the current row, and kept there when the region changes height unless the person had scrolled it away, clear of the pinned header and footer; the page never scrolls. A row that stays current does not scroll again, such as the same line scanned twice. It works with `pressable`. In a `flush` table in a `Card` with side padding of step 3 or more (the nearest card, when one is in another) the tint runs 12 px past the row's words on both sides, its `DataTable rowNote` included, and no column moves (since 2.25.0). A `Stepper`'s buttons in the row take the quiet grey, so they show on the tint. Unlike `selected`, it is a place, not a choice: mark one row at a time.

`TableRow` `note` (opt-in, a ReactNode) is one quiet line under the row's first cell, the first after a `TableSelectCell` (fragments are looked into), such as a deal and its saving or "Waiting for its item": inside that cell, after its content and outside its `onPress` button, so the row stays one row (a press, a choice or a removal takes it with its line), the action's name stays the row's name and the line is read with the cell. It is in the data type (13 px, weight 500, tabular figures) in `noteTone`: `muted` (the default), `success` or `warning` (`TableRowNoteTone`, `tableRowNoteTones`). The words carry the meaning, never the colour alone. On the current row's tint a toned note moves toward the text colour, on a pressable row's quiet fill it reads as text, and a struck row mutes it. The success and muted notes keep 4.5:1 on the surface in every palette; the warning note is the palette's warning, under 4.5:1 in harvest light, as any warning text there. A table inside the first cell gets no note. Should the first child be a component that draws several cells, only the first of them draws the note (its words reach the page once), and only the first is indented when nested. Adding or removing `note` or `nested` never remounts the row's cells, so the focus in a cell stays. `TableRow` `nested` (opt-in) is a row that belongs to the row above, such as a coupon under its line: its first cell (the same cell) sits a space-5 step further in, in every density and in a flush table (`sw-table-cell-nested`), and nothing else changes, so it is chosen, pressed, made current and removed as any row; its words say what it is. It is for a `variant="default"` row (a batch's items under a row header are `variant="sub"`); with another variant it throws a `TypeError`, and an unknown `noteTone` a `RangeError`. Classes `sw-table-row-note`, `sw-table-row-note-<tone>`.

```tsx
<TableRow note="2 for $5.00 · You save $0.38" noteTone="success" pressable current={id === currentId}>
  <TableCell onPress={() => choose(id)}>Tortillas 30 ct</TableCell>
  <TableCell numeric>5.00</TableCell>
</TableRow>
<TableRow nested note="Waiting for its item" pressable>
  <TableCell onPress={() => choose(couponId)}>Manufacturer coupon</TableCell>
  <TableCell numeric>−0.50</TableCell>
</TableRow>
```

`TableCell` `labelVisuallyHidden` (opt-in, `as="th"` in a `TableHeader`, not with `sort` or `onPress`) keeps a column heading for assistive technology without drawing its words; the column keeps its `width`. A header row whose headings are all hidden takes no room.

```tsx
<Card padding={0} variant="outlined">
  <Table aria-label="Birds counted" maxHeight="fill">
    <TableHeader>
      <TableRow>
        <TableCell as="th" labelVisuallyHidden>
          Bird
        </TableCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      {lines.map((line) => (
        <TableRow current={line.id === lastId} key={line.id} pressable>
          <TableCell onPress={() => pick(line.id)}>{line.name}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</Card>
```

```tsx
<Table aria-label="Closeouts" maxHeight={{ rows: 12 }}>
  <TableHeader>…</TableHeader>
  <TableBody>…</TableBody>
  <TableFooter sticky>…</TableFooter>
</Table>
```

`BarChart` `formatValue` writes the axis's values and each value without its own `valueLabel`, such as a currency. `diverging` puts zero in the middle of each track behind a hairline: a positive bar grows toward the inline end and a negative one toward the start, on one scale, and the axis reads minus the maximum, zero and the maximum. Without it every bar grows from the start. An item's `tone` (`BarChartTone`: `'accent'`, `'success'`, `'warning'`, `'danger'` or `'neutral'`, listed in the exported `barChartTones`) colors its bar by what it means in place of its sign's default (the accent, or danger for a negative value), such as a diverging chart's overage in `'warning'` and shortage in `'danger'`, or the usual days in `'neutral'` (the muted grey) beside the busiest ones in the accent; a toned bar keeps its sign's place, every tone keeps 3:1 against the track, and an unknown tone throws a `RangeError`. Forced colors draw every bar in the system text color, so the value and its side of zero carry the meaning there. `appearance="bare"` (`barChartAppearances`, default `"track"`) draws the bars alone, with no track and no value axis, for bars whose values are all written beside them; the track's room is kept, so labels and values line up as before, a diverging bare chart keeps its zero hairline, and every tone keeps 3:1 against the surface it sits on; in forced colors the track's edge is the canvas color. A bar's tone is the charts' stroke color of that tone (`chart-tones.ts`); a `ChartLegend` `bar` swatch takes the lighter fill of a tone, so key a neutral or warning bar with a `marker` or `line` swatch. An unknown appearance throws a `RangeError`.

```tsx
<BarChart
  appearance="bare"
  aria-label="Owls heard by night"
  items={[
    { label: 'Thu', value: 3, tone: 'neutral' },
    { label: 'Fri', value: 9 },
  ]}
/>
```

`DataBar` is a horizontal range bar for a table cell or a list row: a bar from `from` to `to` (whichever is larger is its far end) on a track whose domain runs from `min` to `max`, such as where a statement's line leaves the running total. It fills its container's width, a spacing step 4 tall with no track fill, and its ends follow the writing direction. It is decorative (`aria-hidden`): the figure is the cell's own text, so keep the value beside it, and a cell holding both is named by the figure alone. `tone` (`DataBarTone`, listed in `dataBarTones`; default `'neutral'`) says what the bar is: `'neutral'` for where it started, `'success'` for what came in, `'muted'` for what went out (never danger: an outflow is not an error), `'strong'` for a subtotal, `'accent'` for what was counted or recorded, and `'danger'` for a shortage, never for cash leaving (a light red, the danger colour at 40 %). Each is a semantic colour mixed into the surface, 1.5:1 or more on it, the three greys 1.5:1 or more apart, the shortage's red apart from the grey of what went out, in every palette and scheme. A domain from below zero to above it (`min < 0 < max`) draws a hairline at zero, so a column of differences diverges around it (`from={0} to={value}`), and the bar's end at zero is square; a short bar in `'danger'` and an over bar in `'success'` differ by hue alone, so the bar's side of zero and the signed figure carry the meaning. Values past the domain are clamped to it; non-finite numbers, a `min` not under `max`, or an unknown tone throw a `RangeError`. Forced colors draw the bar and the zero line in the system text color.

A bar in its own column reads as empty cells to assistive technology, which is fine while the figure's cell carries the value; a bar and its figure can also share one cell, side by side in a `Grid`.

```tsx
<TableCell numeric>
  <Grid align="center" columns={2} gap={2}>
    <DataBar from={0} to={-6} min={-10} max={10} tone="muted" />
    <span>−6</span>
  </Grid>
</TableCell>
```

`ChartLegend` is a chart's key: a list of its marks, each a swatch and its words, in a wrapping row in the caption type, placed above the chart or the statement bars it names. `items` (`ChartLegendItem[]`) gives each one's `label`, `swatch` (`ChartLegendSwatch`, listed in `chartLegendSwatches`: `'bar'`, `'line'`, `'marker'`, `'box'`, `'comparison'`, `'level'` or `'band'`) and `tone`. A `'bar'` is a filled mark and takes a fill tone (`ChartFillTone`, listed in `chartFillTones`): a categorical colour (`'green'`, `'blue'`, `'orange'`, `'purple'`, `'teal'`, `'rose'`, `'neutral'`) for a chart's series, or one of `DataBar`'s statement tones (`'success'`, `'muted'`, `'strong'`, `'accent'`, `'danger'`, and `'neutral'`; a `'bar'` in `'danger'` is DataBar's light shortage fill, for a shortage only, never for cash leaving, and not BarChart's full-colour danger bar, which is the `'line'` swatch's colour). A `'line'`, a `'marker'` (a downward triangle), a `'box'` (the dashed outline of a boxed current period), a `'comparison'` (a line's lighter comparison series), a `'level'` (a dashed level line) and a `'band'` (a shaded span with a hairline edge) are strokes and take a stroke tone (`ChartStrokeTone`, listed in `chartStrokeTones`: `'accent'`, `'success'`, `'warning'`, `'danger'`, `'neutral'`). `ChartTone` is either. Each swatch is the colour of the mark it names in the same tone, because the legend, `DataBar` and the charts read one tone table: a fill keeps 1.5:1 on the surface, a stroke 3:1, in every palette and scheme. The swatches are decorative (`aria-hidden`), so each item reads as its words; the list keeps its role (`role="list"`, which Safari drops from an unmarked list) and takes a name with `aria-label`. An empty or blank `label`, or a swatch or tone the item cannot draw, throws a `RangeError`. Forced colors draw every swatch in the system text color. The contrasts hold on the surface, so put a chart and its legend on it (a `Card`). A `BarChart`'s default bar is a `'bar'` swatch in `'accent'`; its toned bars are drawn in the full semantic colour, the `'line'` swatch's colour.

```tsx
<ChartLegend
  aria-label="Key"
  items={[
    { label: 'Herons', swatch: 'bar', tone: 'blue' },
    { label: 'Running total', swatch: 'line', tone: 'accent' },
    { label: 'Flood', swatch: 'marker', tone: 'danger' },
    { label: 'This week', swatch: 'box', tone: 'accent' },
  ]}
/>
```

`LevelGrid` is rows by columns whose cells are each at one of four levels, such as how busy each hour of each weekday is. `label` names it (its table's caption, visually hidden), `columns` are the column headers, `rows` (`LevelGridRow[]`) are each a `label` and a cell per column (`LevelGridCell`: a `level` of `0` to `3`, `levelGridLevels`, `LevelGridLevel`, and an optional `value` the consumer has written), and `levels` names the four levels, lowest first: the key under the grid and each cell's hidden level name. It is a real table (a header per column and per row), each cell a rounded tile in its level's fill, so the table is its own text equivalent: a cell reads as its value and its level ("14, Busy"), or its level alone. The levels are the accent moved toward the text colour, mixed into the surface at four shares, so they step apart in lightness in every palette and scheme; a value sits on a small surface pill in the text colour, which keeps 4.5:1 on every level. The key is ChartLegend's `bar` swatches in the levels' fills. `transposeBelow="md"` turns the grid below `md`, its columns becoming rows, for a wide grid of few rows on a phone (two tables are rendered and one is hidden on each side of the breakpoint). Forced colours draw the levels as an outline, a thick outline, the grey text colour and the highlight colour. Empty words, other than four level names, a row without a cell per column, a level outside 0 to 3, or a `transposeBelow` other than `md` throw a `RangeError`.

A cell's `compactValue` (opt-in, needs a `value`) is a shorter form of its value, such as "$1.4K" for "$1,440", written by the consumer: below `md` it takes the value's place, and from `md` the value shows; only one is ever displayed, so only one is read. A value stays on one line. A blank `compactValue`, or one without a `value`, throws a `RangeError`.

```tsx
<LevelGrid
  label="Birds at the feeder by hour"
  columns={['6a', '8a', '10a']}
  rows={[
    { label: 'Mon', cells: [{ level: 1 }, { level: 2 }, { level: 0 }] },
    {
      label: 'Tue',
      cells: [
        { level: 1, value: '8' },
        { level: 3, value: '19' },
        { level: 0, value: '3' },
      ],
    },
  ]}
  levels={['Few', 'Some', 'Many', 'Most']}
  transposeBelow="md"
/>
```

`ColumnChart` draws columns for each of its `categories` (weeks, months: each a row header in its table), one per series (`ColumnChartSeries`: a unique `id`, a `label`, a value per category and a categorical `tone`). `mode` (`ColumnChartMode`, listed in `columnChartModes`) is `'stacked'` by default, a category's positive values stacked up from zero and its negative values down from it, or `'grouped'`, side by side, each from zero; negative values always run below the zero line. `line` (`ColumnChartLine`: `label`, a value per category, `endLabel`) draws an accent line over the columns, such as a running total, on its own right-hand scale whose zero and grid lines are level with the columns' (each scale keeps its own round step); its last value is written beside that axis, in the accent's ink, unless `endLabel` is `false`. `highlight` boxes one category (a dashed accent outline, the current period), and its table row is `aria-current`. `callouts` (`ColumnChartCallout[]`: a category `index`, its `text` and an optional categorical `tone` for its words) are pinned in rows above the plot, each beside a dashed leader down to its column. `formatValue` writes the figures (the table and the line's last value; a plain number with at most one decimal by default) and `formatTick` the axes (defaulting to `formatValue`). The chart fills its container's width and is laid out for it in its own pixels, so its words stay the caption size; under 480 px it is compact: a shorter plot, fewer category labels (always the last) and its callouts listed under the plot, so it never scrolls sideways. The drawing is hidden from assistive technology: a visually hidden table captioned by `label` carries every figure, and the callouts stay a list. Fills, strokes and words come from the chart tones, so a `ChartLegend` above it names each series (`bar` in its tone), the line (`line`, `'accent'`) and the box (`box`, `'accent'`); put both on the surface (a `Card`). Forced colors draw the columns in the text color (outlined in the canvas color), the line in the highlight color and every word in the text color. Empty words, a series or line without one finite value per category, a repeated series id, a tone off the categorical scale, or a highlight or callout that is not a category's index throw a `RangeError`.

```tsx
<ColumnChart
  label="Change in birds, last 13 weeks"
  categories={weeks}
  series={[
    { id: 'herons', label: 'Herons', tone: 'blue', values: herons },
    { id: 'egrets', label: 'Egrets', tone: 'purple', values: egrets },
  ]}
  line={{ label: 'Running total', values: runningTotal }}
  highlight={weeks.length - 1}
  callouts={[{ index: 3, text: 'Aug 4 · Roost found +50', tone: 'purple' }]}
  formatValue={signed}
/>
```

`LineChart` draws a value over time: `points` (`LineChartPoint[]`: `x` a `YYYY-MM-DD` date, `y` a value), in date order (a date may repeat, as a balance that changes twice in a day), placed by the days between them. `curve` (`LineChartCurve`, listed in `lineChartCurves`) is `'linear'` by default or `'step'`, each value held until the next date. `area` tints the area between the line and zero with its tone, and `tone` (a `ChartStrokeTone`, `'accent'` by default) colors the line, its dot and its last value, written beside the line's own end (the plot's end unless a comparison runs further) unless `endLabel` is `false`. `markers` (`LineChartMarker[]`: `x`, one of the points' dates; `label`; a stroke `tone`) put a downward triangle on the line at that date's last value with its words below it (above it where they would pass the plot's bottom), moved in to stay over the plot; words that would meet an earlier marker's are left out of the drawing, never the table. `markersLabel` heads the table's column of marker words and is required with markers. `ticks` are the dates the time axis labels (the first and last dates drawn by default, the line's and a comparison's together), thinned from the last so none meet; `highlight` (`LineChartPeriod`: `from`, `to`) boxes a period, its rows `aria-current`. `formatValue`, `formatTick` (the value axis) and `formatDate` (the time axis and the table's row headers; the date itself by default) write its words. It is laid out for its measured width like `ColumnChart`, never scrolling sideways, and its drawing is hidden: a visually hidden table captioned by `label`, its value column headed by `valueLabel` (default `label`), carries every date, value and marker. A `ChartLegend` above it names the line (`line` in its tone), the markers (`marker` in theirs) and the box (`box`, `'accent'`). Forced colors draw the line in the highlight color, the markers and every word in the text color, and drop the area. Empty words, a date that is not `YYYY-MM-DD`, points out of date order, a value that is not finite, an unknown curve or tone, a marker off the points' dates or without `markersLabel`, a tick outside the dates drawn, or a period that ends before it starts throw a `RangeError`.

`domain` (`chartDomains`, `ChartDomain`) sets the value axis's reach: `"zero"` (the default) runs through zero, so a value's height is its size; `"fit"` runs from a little under the least value to a little over the greatest (10 % of their span each side, the comparison and the level included), in round steps, never padding across zero when the values are all on one side of it, so a line that moves a little, such as a margin between 26.1 % and 26.5 %, shows its movement. With `area` on a fitted axis that does not reach zero, the area closes along the axis's nearer end. An unknown domain throws a `RangeError`.

```tsx
<LineChart
  label="Birds roosting each night"
  valueLabel="Roosting"
  points={nights}
  area
  markers={[{ x: '2026-08-12', label: '2600', tone: 'warning' }]}
  markersLabel="A flock left"
  ticks={['2026-07-27', '2026-08-17', '2026-10-12']}
  highlight={{ from: '2026-10-06', to: '2026-10-12' }}
  formatDate={shortDate}
/>

<LineChart label="Nest boxes lent" curve="step" tone="warning" points={loans} />
```

`comparison` (`LineChartComparison`: `label`, `points`) draws a second series in the line's tone, lighter (its stroke mixed into the surface, 1.5:1 or more on it and apart from the line in every tone and palette), with no dot or last value, such as the same days last year placed on this year's dates; the time axis spans both series' dates, and the default ticks are the first and last of them. `level` (`LineChartLevel`: `value`, `label`, an optional stroke `tone`, `'neutral'` by default) is a dashed line across the plot, such as a goal, and the scale takes it in. `bands` (`LineChartBand[]`: `from`, `to`, `label`, an optional stroke `tone`, `'neutral'` by default) shade spans of dates behind the line (half a day past each end, as the boxed period), with `bandsLabel` heading their table column (required with bands). A marker's `description` (optional) is what the table says in place of its `label`, so the drawing can show a letter ("P") and the table the words ("Price change"). The hidden table then has a column each for the comparison, the level (its value on every row), the bands (the names of those holding the date) and the markers, and a row for every date either series has (and the first date of a band that holds none of them). Key them with `ChartLegend`'s `comparison`, `level` and `band` swatches in the same tones, and a `marker` swatch whose words lead with the letter. Forced colours draw the comparison in the grey text colour, the level in the text colour and a band as a dashed outline. Blank words, comparison points out of date order, two on one date or not finite, a level that is not finite, a band that ends before it starts, bands without `bandsLabel` or an unknown tone throw a `RangeError`.

```tsx
<ChartLegend
  items={[
    { label: 'This October', swatch: 'line', tone: 'accent' },
    { label: 'Last October', swatch: 'comparison', tone: 'accent' },
    { label: 'Target: 70', swatch: 'level', tone: 'neutral' },
    { label: 'Spring tide', swatch: 'band', tone: 'neutral' },
    { label: 'R Ringing day', swatch: 'marker', tone: 'accent' },
  ]}
/>
<LineChart
  label="Herons counted each day"
  points={thisOctober}
  comparison={{ label: 'Last October', points: lastOctober }}
  level={{ value: 70, label: 'Target: 70' }}
  bands={[{ from: '2026-10-06', to: '2026-10-09', label: 'Spring tide' }]}
  bandsLabel="Tide"
  markers={[{ x: '2026-10-14', label: 'R', description: 'Ringing day', tone: 'accent' }]}
  markersLabel="Event"
/>
```

`Pagination` steps through a list shown a page at a time, for a list with no total to keep in view (a list that adds up scrolls inside itself instead, with `Table` `maxHeight`). It is a `nav` landmark named by `aria-label` or `aria-labelledby` (one is required), holding the consumer's words for what the page shows (`rangeLabel`, such as "1–25 of 130 changes", in the muted caption at the inline start and announced politely when it changes) and the previous and next steps at the end: icon-only neutral `sm` Buttons, square, the 44 px touch target on a coarse pointer, named by `labels` (`PaginationLabels`: `previous`, `next`) with a private chevron glyph mirrored right to left. `page` (from 1) and `pageCount` place it; a step calls `onPageChange` with the page it goes to. At either end its step looks disabled (`aria-disabled`, the neutral grey) but stays a Tab stop, so focus is never dropped when the last page is reached, and a press there does nothing. Pages that are not whole numbers in range, or an empty step label (`labels.previous` or `labels.next`), throw a `RangeError`. The row wraps on a narrow column, the steps staying at the end.

```tsx
<Pagination
  aria-label="Change pages"
  page={page}
  pageCount={6}
  onPageChange={setPage}
  rangeLabel="1–25 of 130 changes"
  labels={{ previous: 'Previous page', next: 'Next page' }}
/>
```

`DataTable` is the rows of a list as a `Table` on a wide screen and as `ListRow`s in a `ListGroup` on a phone (below `md`, `breakpointQuery('below', 'md')`; without `matchMedia` it draws the table), every word the consumer's. `columns` (`DataTableColumn`: `id`, `header`, `cell(row)`, `numeric`, `tone(row)`, `width`, `sort` with `onSort`, `total`, `totalTone`, `headerHidden`, `group`, `phone`, `phoneLabel`) draw the table, the first column's cell the row header. A column's `group` (`DataTableColumnGroup`: `{ label, header }`) puts a group header over it and the adjacent columns with the same `label` (`th scope="colgroup"`, its colSpan theirs), each such column's short `header` in a second header row and the other columns' headings spanning both rows (`rowSpan={2}`); the column's own `header` stays its whole name, which a phone uses. A phone never draws groups. `onOpen(row)` presses the whole row on both widths (without it, a phone row's own `onPress`). `rowNote(row)` is a short line under a row: on a wide screen a row of its own under the row's cells, one cell across every column (with a `selection`, from the first column, past an empty check cell) (`sw-table-note`, the noted row losing its hairline, `sw-table-row-noted`), on a phone inside the row under its facts (`ListRow note`); on both it is the row's description (`aria-describedby`). Its words carry the meaning, never a colour alone. For a table in a `Card`, `inCard` sets the wide table `flush` (its text wraps, so it never grows wider than the card because of text) and the phone's rows `plain` (no panel, and since 2.1.0 no hairline above the first row, only between rows); `flush`, when given, decides the wide table's flush on its own, so `inCard` with `flush={false}` keeps plain phone rows on a table that is not flush. `columnRules` is `Table`'s. `empty` is said, muted, when there is no row. `verticalAlign` (`middle`, `top` or `baseline`) is `Table`'s, for the wide table alone.

A phone row is built in one of two ways. With no column's `phone` set and the default `phoneLayout` (`'facts'`), `listRow(row)` (`DataTableListRow`, a `ListRow`'s `title`, `titleLang`, `detail`, `value`, `valueDetail`, `valueTone`, `valueBadge`, `leading`, `tag`, `action`, `onPress` and `facts`) is the whole row. Otherwise the columns' roles (`DataTablePhoneRole`) build it, each role's `cell` and `total` text (format numbers in `cell`; `null`, `undefined` or white space read as blank):

- `'title'`: the row's name (`ListRow title`); a row whose title is blank throws.
- `'subtitle'`: the quiet line under it (`detail`).
- `'figure'`: the one value at the row's end (`value`), toned by the column's `tone`.
- `'fact'`: up to three labelled facts in fixed columns, labelled `phoneLabel ?? header` and toned by `tone`, a blank one left out.
- `'hidden'`: not on a phone.

At most one column is the title, the subtitle or the figure. With `phoneLayout="grid"` (`DataTablePhoneLayout`), for a grid of numbers, every column without a role is a cell (two to eight) under a `ListGroup` `columns` header of their `phoneLabel ?? header` (figures at the end, a column that is not `numeric` at the start), a blank cell or a missing total an empty cell; the title, subtitle, figure and hidden roles keep their meaning and `'fact'` is refused. In the `'facts'` layout a column without a role is wide-only, as `'hidden'`. With roles, `listRow` is optional when a column is the title, and adds only what no role fills (`leading`, `tag`, `action`, `onPress`, `titleLang`, or a slot whose role has no words for that row); a slot given by a role and by `listRow`, or a row's own `facts`, throws a `RangeError` naming the column. The phone's total row follows the same roles from the columns' `total` and `totalTone`, with `total`'s own slots as `listRow`'s (`total={{}}` when the columns give it all); its title comes from one of `total`'s own title (a blank one counts as none) or the title column's `total`, never both (both throw, naming the column), else from the first column's `total` (the wide total's label); a total none of them names throws, naming the first column, since a `ListRow` needs a title. Both refusals happen on every render, on both widths, and a title from `total` is drawn in the wide total's first cell when the first column gives no `total`. The phone total row needs words: a total row whose only name is a non-text first-column total (a number or an element, which the wide table draws as is) needs `total.title`. Roles are checked on every render; a row's values (text, a slot given twice) when a phone draws the row.

With `rows`, every row shows at once, always bounded (with a total or without) to `maxRows` (default `dataTableMaxRows`, 12) that scroll inside the table's region (`Table maxHeight`) or the phone's list (`ListGroup maxHeight`), the header and the total pinned: `total` (a `DataTableListRow`) draws the columns' `total` row under the table (each cell, the first included, with its column's `numeric` and `totalTone`) and the phone's total row pinned under its list. `scrollNote` (`{ table(count), list(count) }`) is a quiet caption under it once the rows are more than `maxRows`. With `pages` (`DataTablePages`, the consumer's paging state: `status`, `rows`, `listed`, `page`, `pageCount`, `first`, `last`, `total`, `hasMore`, `more`, `goTo`, `showMore`), a page shows at a time: on a wide screen the header pins to the page and `Pagination` steps under it with `rangeLabel(first, last, total)`; on a phone every page read is listed, a neutral button (`labels.showMore`, `labels.tryAgain` after a failed read, held while one reads) lists the next, and `listedLabel(shown, total)` is a caption under them. A list that fits one page (`pageCount` 1) shows neither `Pagination` nor the listed caption (since 2.12.0), so it ends at its last row. `loading` and `error` are what shows while the first page reads and when it failed; `labels.moreFailed` is an alert when a next page failed. An unknown role or layout, a second title, subtitle or figure, more than three facts, a fact in a grid, a grid with no cell or with cells outside two to eight, a fact or cell with a blank label (`phoneLabel ?? header`), no title from a column or `listRow`, a total row nothing names or named twice, a role's cell or total that is not text, a slot given twice, and a blank group label throw a `RangeError`. `currentRowKey` is the `rowKey` of the one row the page is on, such as the row a field under the table edits: on a wide screen it is drawn as `TableRow current` (the quiet accent tint across the row, `aria-current`, kept in view in a bounded table); a key no shown row has marks none, and a phone's list draws no current row.

```tsx
<DataTable
  aria-label="Sightings"
  columns={[
    {
      id: 'species',
      header: 'Species',
      phone: 'title',
      cell: (row) => row.species,
      total: 'Total',
    },
    { id: 'site', header: 'Site', phone: 'subtitle', cell: (row) => row.site },
    {
      id: 'count',
      header: 'Count',
      numeric: true,
      phone: 'figure',
      cell: (row) => String(row.count),
      total: '96',
    },
    {
      id: 'sep-1',
      header: 'Week of Sep 1',
      group: { label: 'Week of', header: 'Sep 1' },
      numeric: true,
      phone: 'fact',
      phoneLabel: 'Sep 1',
      cell: (row) => String(row.sep1),
    },
  ]}
  rowKey={(row) => row.species}
  rowNote={(row) => (row.recount ? 'Count again before dusk.' : null)}
  rows={rows}
  total={{}}
  scrollNote={{
    table: (n) => `${n} species · the table scrolls`,
    list: (n) => `${n} species · the list scrolls`,
  }}
  empty="No sightings yet."
/>
```

`selection` (`DataTableSelection`: `selected`, `onSelectedChange`, `rowLabel`, `allLabel`, `keys`) chooses rows, for a list that acts on several at once: choose, then act in a form bar. The consumer holds the chosen keys (`selected`, a `ReadonlySet` of `rowKey`s) and gets the next set from `onSelectedChange` after each press, so it has their count for its form bar ("4 selected", "Print 4 shelf tags"). On a wide screen it adds a check column before the first (`TableSelectCell`, the header's box spanning both header rows under group headers, an empty cell in the total row, a note row one cell wider), a chosen row drawn `TableRow selected` (in a flush table, `inCard` or `flush`, by its checked box alone: the check cell keeps the card's edge and has no padding for the selected bar); on a phone each row's box is its `action` (at the row's end, outside its press area; a `listRow` `action` beside it throws a `RangeError`) and the header's box sits over the list with its name drawn. The header's box (`allLabel`, the consumer's name for it: "Select all", "Check all") chooses every key the list holds, across its pages, and is mixed (`aria-checked="mixed"`) while only some are; pressing it chooses all of them (from none or mixed) or none, and keeps chosen keys outside the list. A table of every row (`rows`) takes its rows' keys; a paged table (`pages`) names them all in `keys` (required by its type, and a `RangeError` without). `rowLabel(row)` is each box's name, not drawn ("Select Box 12"). Each box is a native checkbox, its own tab stop, so Space toggles it; a press on it is never the row's `onOpen`. It works with sorting (keys follow their rows), paging, `onOpen`, `rowNote`, `currentRowKey` and a total. A blank `allLabel` throws a `RangeError`.

```tsx
const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
<DataTable
  aria-label="Price changes"
  columns={columns}
  rowKey={(row) => row.id}
  pages={pages}
  selection={{
    selected,
    onSelectedChange: setSelected,
    rowLabel: (row) => `Select ${row.name}`,
    allLabel: 'Select all',
    keys: everyRowId,
  }}
  …
/>
<Button disabled={selected.size === 0}>Print {selected.size} shelf tags</Button>
```

`DocumentViewer` draws a PDF from its bytes (`data`, an `ArrayBuffer` or `Uint8Array`, never a URL) with PDF.js, one page at a time, fitted to the width it is given, on a quiet grey stage at the large radius. Under the page, "Page n of m" (`labels.page(page, pageCount)`) is a polite live region between 48-point round previous and next steps (`labels.previous`, `labels.next`), which look off at either end but stay Tab stops; with one page only the words show. `page` and `onPageChange` hold the page in the consumer (left out, the viewer keeps its own; a page out of range shows the nearest). Two fingers zoom the page up to four times as wide, keeping the spot of the page between them under the fingers (the stage scrolls across and the boxes around it, the window at last, scroll down; the stage only pans, so the screen does not zoom instead), and on the focused page `+`, `-` and `0` zoom in, out and back to fit width about the middle of what shows; a zoomed page scrolls sideways inside the stage and is drawn again at its size once the zoom rests. The page's text lies over the drawing, transparent (PDF.js's text layer), so assistive technology reads it and the person can select it. While the PDF opens it shows `labels.loading`; when it cannot be opened or a page cannot be drawn, `labels.failed`, an optional `labels.failedDetail` and your `failedAction` (such as Try again and Download PDF) in an alert, and it calls `onError`; when only one page cannot be drawn, the steps stay, so another page can be read. `onLoad` receives the page count. New `data` opens again at the first page, so Try again is new bytes or a new `key`; keep `data` the same object between renders (in state or a memo), since bytes made afresh on each render reopen the PDF every time. The viewer is a region landmark named by `label`; its stage, once open, is a focusable group named by the page words. It has no download or print of its own and opens nothing from the network: no font, character map, colour profile or WebAssembly file (PDF.js uses system fonts and skips what it cannot decode), no XFA, no streaming or range requests, and no code evaluation (`isEvalSupported: false`); it draws from a copy, so your bytes stay usable for a download. PDF.js (`pdfjs-dist`, its legacy build, for the browsers stores run) is loaded the first time a viewer opens a document, so a page without one never downloads it. Missing words, a blank `workerSrc` or a `labels.page` that is not a function throw a `RangeError`.

PDF.js parses in a worker. Scalewing ships the worker entry for its own pinned PDF.js version as `@scalewing/react/document-viewer-worker`; bundle it as a module worker and pass its URL as `workerSrc`. With Vite:

```tsx
import { DocumentViewer } from '@scalewing/react';
import workerSrc from '@scalewing/react/document-viewer-worker?worker&url';

<DocumentViewer
  data={bytes}
  workerSrc={workerSrc}
  label={guide.title}
  labels={{
    previous: t('reader.previousPage'),
    next: t('reader.nextPage'),
    page: (page, count) => t('reader.pageOf', { page, count }),
    loading: t('reader.opening'),
    failed: t('reader.failed'),
  }}
  failedAction={<Button onPress={retry}>{t('reader.tryAgain')}</Button>}
/>;
```

The consumer needs no PDF.js dependency of its own. With another bundler, build `@scalewing/react/document-viewer-worker` as a module worker (`new Worker(url, { type: 'module' })`) and pass the built file's URL. `pdfjs-dist` has an optional native canvas for Node (`@napi-rs/canvas`, 28 to 35 MB per platform) that a browser never loads; a pnpm consumer can skip it with `ignoredOptionalDependencies`. `pdfjs-dist` asks for Node 22.13 or later.

`Spinner` shows indeterminate loading in small, medium, or large sizes. Supply localized `label` for the one announced status in a loading region. Use `decorative` on additional indicators beside that status so screen readers do not hear the same message repeatedly. Reduced motion leaves a static accented ring.

`Skeleton` is grey placeholder bars where content is loading, in place of a spinner for a card or a list that is coming: a polite status named by `label` ("Loading this week's games"), read once, its bars hidden from assistive technology. `variant="lines"` (default, `skeletonVariants`) draws `lines` bars of text (1 to 6, 3 by default) with ragged ends, the last of several shorter; `variant="rows"` draws `lines` list rows, a mark and a bar at the 44 px row height with hairlines between. The bars are the quiet grey fill and pulse gently, still under reduced motion; forced colours draw their edges. Put one Skeleton where each loading block will be, at its width. Each Skeleton announces its label once as it appears, so several at once are several announcements: keep one named status per loading region (other placeholders in that region can wait for it), or accept that each is read. Removing a Skeleton announces nothing, so say "loaded" another way if it matters (a heading the content brings, or a status of your own). Blank words, `lines` outside 1–6 or an unknown `variant` throw a `RangeError`.

```tsx
<Skeleton label="Loading this week's sightings" />
<Skeleton label="Loading rangers" variant="rows" lines={4} />
```

`LiveRegion` is a status line whose words change and are read out. It renders a region that is always mounted and starts empty (`role="status"` with `aria-live="polite"`, or `role="alert"` with `aria-live="assertive"`, both `aria-atomic="true"`), and swaps its words in as a new keyed child each time `children` (a string, the words in the consumer's language) or `announceKey` changes, so new words are read, and the same words again when only the key changes (a second "Copied"). Empty `children` clears it and announces nothing. Screen readers miss words added the moment a region appears, so its first words wait until it has been mounted for 100 ms; later changes show at once (a re-render with the same words and key changes nothing, so nothing is re-read). `politeness` (`liveRegionPolitenesses`) is `'polite'` (default), read when the reader is idle, or `'assertive'`, read at once: keep that for an error the person must hear before going on. By default the words are drawn inline in a `span` with `Text`'s look (`variant`, default `body`, and `color`, default `text`); `visuallyHidden` keeps them for assistive technology only (`sw-sr-only`), for a change the page already shows another way, such as a button's label turning to "Copied". `id` names the region, for example for a control's `aria-describedby`. An unknown politeness throws a `RangeError`; `variant` or `color` with `visuallyHidden` throws a `TypeError`.

Use `LiveRegion` rather than your own `role="status"` or `aria-live` whenever words change on a region already in the page: a save line ("Saving…", "Saved"), a count after a filter, a copy confirmation, a step's result. A `role="status"` element mounted with its words already inside is often not read, text replaced in place is read inconsistently across screen readers, and the same words twice are not read again; `LiveRegion` handles all three. Put it on the status line itself, never on a heading or a whole card, and keep one per message. Components that own their announcements keep them: `Toast` (`status` / `alert`), `Notice`, `Skeleton`, `Field`'s and `Select`'s error region, `Pagination`'s range, `ActionBar`'s and `Dialog`'s status lines, `ScheduleGrid`'s steps; do not wrap them in another region.

```tsx
<LiveRegion color="muted" variant="caption">
  {saving ? 'Saving…' : 'Saved'}
</LiveRegion>

<Button onPress={copy}>{copied ? 'Copied' : 'Copy code'}</Button>
<LiveRegion announceKey={copies} visuallyHidden>
  {copies > 0 ? 'Code copied' : ''}
</LiveRegion>

<LiveRegion color="danger" politeness="assertive">{error}</LiveRegion>
```

`EmptyState` is where a list or a page has nothing yet: a centred panel on the surface with a dashed hairline edge (the md radius) that fills its column, so it sits in a page column or inside a `Card`. `title` (required) says what is empty ("No teams in Spring 2027 yet"), a heading at `titleAs` (`emptyStateTitleElements`: `"h2"` by default in a page, `"h3"` inside a card under its own heading) in title type. `description` is a muted line under it, usually what to do next. `steps` (opt-in, `readonly string[]`) are numbered steps under the line, in order, such as how to set something up: an `ol` in the text colour (class `sw-empty-state-steps`), centred as a block at most the reading width but read from its start edge, so its numbers (tabular figures) line up in the margin a spacing step 5 deep and its items sit a step 2 apart, the same hanging list as `MarkdownView`'s; in right-to-left text the numbers hang on the right. It sits after the line and before the actions; an empty array draws no list. `icon` is a decorative glyph (Lucide in your app) in a quiet subtle-fill square over the title, hidden from assistive technology. `actions` are the ways out, such as a primary and a neutral `Button`, in a centred row that wraps (a 44 px target on a touch screen). The panel is a plain `div`, not a landmark or a live region: if it replaces a list after a person's action, say so yourself. An empty slot (nothing, an empty Fragment or array, or blank words) draws no box. Inside a bordered `Card` (the default glass or `outlined`) the dashed edge sits just inside the card's own hairline and reads as a double edge: where the empty panel is the card's whole content, use it in place of the card, or in an `elevated` or `filled` Card, which draw no hairline. Forced colours keep the dashed edge. A blank `title`, `description` or step, or an unknown `titleAs`, throws a `RangeError`.

```tsx
<EmptyState
  icon={<Users />}
  title="No nests counted yet"
  description="Bring back last spring's nests, or paste a list."
  actions={
    <>
      <Button onPress={copy}>Copy last spring's 12 nests</Button>
      <Button variant="neutral" onPress={paste}>
        Paste a list
      </Button>
    </>
  }
/>
```

```tsx
<EmptyState
  title="No camera traps yet"
  steps={[
    'Strap the camera to a tree on a game trail.',
    'Sign in with the reserve’s ranger account.',
    'Choose the trail, if the reserve has more than one.',
  ]}
/>
```

`MessageCard` is a centred message on an outlined card where a screen cannot go on, or has nothing to show yet, such as a paused account, a list that could not load or a device that was removed: an optional `icon` over the `title`, up to two muted `lines`, and one `action`. The card is a `Card` (`variant="outlined"`, padding 6) holding a centred `Stack` (gap 3), inside a `sw-container-form` column: 420 px wide and centred where there is room, the full width below it. `icon` is your Lucide glyph at spacing step 5 (`size={24} strokeWidth={1.75}`), drawn in the muted colour and hidden from assistive technology. `title` is a heading-size heading at `headingAs` (`messageCardHeadingElements`: `"h2"` by default, `"h1"` where the card is the whole page), centred. `lines` are muted centred paragraphs: two or fewer (more is allowed but not advised). An empty `icon` (nothing, `false`, `''`) draws no box. `action` is `{ label, onPress, variant?, icon? }`, a `Button` under them (padded by step 2) of `variant` `"neutral"` (the default, grey) or `"primary"` (where it is the page's one way on, `messageCardActionVariants`), its `icon` (a glyph at step 4) before its words. `alert` (default `true`) makes the card `role="alert"`, read when it appears, and gives its action the focus; `alert={false}` is a plain statement, nothing announced or focused, for a state the person did not cause. Use `EmptyState` for an empty list inside a page and `Notice` for a note in a page's flow. A blank title, line or action label, or an unknown `headingAs` or variant, throws a `RangeError`.

```tsx
<MessageCard
  icon={<CirclePause size={24} strokeWidth={1.75} aria-hidden />}
  title="This list is paused."
  lines={['Its owner can turn it back on.']}
  action={{ label: 'Go back', onPress: goBack }}
/>

<MessageCard
  alert={false}
  icon={<Users size={24} strokeWidth={1.75} aria-hidden />}
  title="Nobody is set up yet"
  lines={['Add someone in Settings to use this page.']}
  action={{ label: 'Open Settings', onPress: openSettings }}
/>
```

`GlyphTile` is a small rounded square in a categorical colour with the consumer's glyph in white: the mark of a kind beside its name, such as a service in a list. `hue` is one of the `@scalewing/tokens` categorical colours (`green`, `blue`, `orange`, `purple`, `teal`, `rose`, or `neutral`); which kind takes which hue is yours. `size` is `sm` (24), `md` (28, the default) or `lg` (32); the glyph is drawn at spacing step 4 in white, which keeps 3:1 on every fill; pass the SVG (a Lucide component) as the tile's direct child, since only a direct-child SVG is sized. It is always `aria-hidden`, so put the kind's name in visible text beside it. An unknown `hue` or `size` throws a `RangeError`. It may hold up to three letters in place of the glyph, such as initials (`<GlyphTile hue="neutral" size="sm">NSL</GlyphTile>`): words given as its children are drawn in one line at weight 600 and sized from the tile, not the text round it (one letter at half its side, two at 0.42, three at a third), so they fit every size; blank words or more than three letters throw a `RangeError`. `shape="round"` (default `"square"`; `glyphTileShapes`) draws it as a circle, such as a team's crest; an unknown shape throws a `RangeError`. New class `sw-glyph-tile-round`.

```tsx
<Inline gap={2} align="center">
  <GlyphTile hue="teal">
    <Waves />
  </GlyphTile>
  <Text>Reef</Text>
</Inline>
```

`PickList` is a field over an always-open list to pick one row from, such as an item by its name in a `Dialog` whose footer adds it. `label` names the field and the list (drawn unless `labelVisuallyHidden`), `query` and `onQueryChange` are its words, and `items` (`PickListItem`: `id`, `label`, optional `description` and `end` value) are the rows the consumer filters from them, best match first. Focus stays in the field: the first row is active (drawn in the quiet accent tint of a `Table`'s current row, its description and end value in the text colour), ↑ and ↓ move it (wrapping), Enter or a press calls `onPick(id)`, and typing starts over at the first row. `onActiveChange(id | undefined)` follows the active row for a footer's own button, such as a state setter, and is never a commit late: a key or pointer move calls it from its own handler, so the consumer's state changes in the same commit as the rows, and new rows or new words (which the consumer's render starts) call it from a layout effect, before the browser paints and before any press or key, so a footer never shows or picks the row before. Any function will do; the latest one passed is called. `emptyText` shows, and is announced, with no rows; `countText` is announced otherwise. The list keeps the height of `rows` one-line rows (1 to 12, 6 by default, at most 40 % of the window) whatever it holds, so the dialog does not move. `autoFocus` takes the focus on mount. Filter `items` in the same render as `query`; results that arrive late need no `items` until they match, so Enter never picks a row from older words. Words the consumer sets, such as a cleared query, start at the first row too. Blank words, repeated ids or a bad row count throw a `RangeError`.

```tsx
<Dialog
  footer={
    <Button
      disabled={activeId === undefined}
      keyHint="Enter"
      onPress={() => add(activeId)}
    >
      Add item
    </Button>
  }
  onClose={close}
  open={open}
  title="Find item"
>
  {open ? (
    <PickList
      autoFocus
      emptyText="Nothing matches"
      items={matches(query)}
      label="Name or code"
      onActiveChange={setActiveId}
      onPick={add}
      onQueryChange={setQuery}
      query={query}
    />
  ) : null}
</Dialog>
```

`Combobox` is a text input with a list of suggestions, an ARIA 1.2 combobox with list autocomplete. Pass the `label` (drawn above the input unless `labelVisuallyHidden`), the controlled `inputValue` and `onInputChange`, and `groups` you filter from the text yourself: `{ label?, options }`, each option `{ value, label, description?, badge?: { label, tone? }, disabled? }`. Typing, a press on the input or ArrowDown opens the list on the popover layer under the input, at least as wide; each group with a `label` is a `role="group"` under its heading. ArrowDown and ArrowUp move the active option (named by the input's `aria-activedescendant`; focus stays in the input) and wrap; Enter or a press chooses it and calls `onSelect(value)` (set `inputValue` to its label yourself), and a disabled option is shown and read as unavailable but never chosen. `action` (`{ label, onPress, badge? }`) ends the list as one more option, such as adding a new entry. `emptyText` shows when no group has an option, and a polite live region, always in the page, announces it (and, with `countText: (count) => string`, the number of options); `note` is a muted line under the list that describes the input while open. `listLabel` names the list when it differs from the input's label. The active option is held by its value, so it stays put when your results change under it. Escape closes the list and a second Escape empties the input; Alt+ArrowUp, Tab, a blur or a press outside closes it. The input is a `Field` input, so `description`, `error`, `required`, `disabled`, `placeholder` and `size` (`md` or `xs`; `comboboxSizes`) work as on any field. Blank words, duplicate option values, an unknown `size` or badge tone throw a `RangeError`, and an `action` without `onPress` a `TypeError`.

`CommandPalette` is a search over the product on the top layer: a modal dialog named by `label`, near the window's top, holding a field (an ARIA combobox, `placeholder`) over an always-open listbox of grouped results. Keep `query` and `onQueryChange` yourself and filter `groups` from the words: `{ id, label, items }`, each item `{ id, label, detail?, icon?, onSelect }`; a group with no items is not drawn. The field takes focus as it opens, its words selected. ↓ and ↑ move the active row, wrapping (`aria-selected`, the quiet fill and the Enter key cap at its end); Enter or a press chooses it: it calls `onOpenChange(false)`, and once the palette has closed the item's `onSelect` runs, so it can move focus to the page. Each opening starts on the first row. With no items the field is `aria-expanded="false"`; the status starts empty as the palette opens and is filled just after, so its first words are announced. Escape, a press outside or the shortcut again call `onOpenChange(false)`, and focus returns to where it was before the palette opened (unless a chosen item moved it). A polite status says `loadingText` while `loading`, `emptyText` when nothing is left, else `countText(n)`; the first two are also drawn in place of the results. `hint` is a muted footer line ("↑↓ to move · Enter to open · Esc to close"). `shortcut="mod+k"` listens on the document for ⌘K on Apple systems and Ctrl+K elsewhere (the key in K's place too, on a layout that types another letter there) and calls `onOpenChange(!open)`; it is left alone while focus is in another text field, and works from the palette's own field. Give it to one palette per page: two listening palettes would both open. Rows are 44 px on a coarse pointer; forced colours draw the active row in `Highlight`. `CommandPaletteTrigger` is the button that opens it: a search pill with the consumer's `icon`, the `placeholder` words and a `shortcutLabel` key cap ("⌘K" or "Ctrl K", hidden from assistive technology), named by `label` (start `placeholder` with its words), or with `compact` the glyph alone in a round quiet button; the sm height, 44 px on a coarse pointer. Blank words, a group without a caption, empty or duplicate ids, `loading` without `loadingText`, an unknown `shortcut` or a trigger glyph that draws nothing throw a `RangeError`.

```tsx
<CommandPaletteTrigger
  label="Search"
  placeholder="Search species and sites"
  shortcutLabel="⌘K"
  icon={<Search />}
  onPress={() => setOpen(true)}
/>
<CommandPalette
  open={open}
  onOpenChange={setOpen}
  label="Search"
  placeholder="Search species and sites"
  query={query}
  onQueryChange={setQuery}
  groups={resultsFor(query)}
  emptyText="No species or sites match"
  countText={(n) => `${n} results`}
  hint="↑↓ to move · Enter to open · Esc to close"
  shortcut="mod+k"
/>
```

`MultiSelect` is several choices from a short list behind one trigger, such as which kinds a list shows. The trigger reads the muted `label` and then `summary` (your words for what is chosen, such as "All entries" or "2 services") with a chevron; it opens a panel named by the label with `allLabel` and `clearLabel` commands over one checkbox per option, each with an optional `icon` (use a small `GlyphTile`, never a bare dot) and a hairline before an option with `separatorBefore`. `onChange` reports the checked values in the options' order. It is a disclosure of native checkboxes, not a listbox: the first checkbox takes focus as it opens, Escape closes it and returns focus to the trigger, focus or a press outside closes it, and disabling it while open closes it. Blank words, no or duplicate options, a value that is not an option, or an unknown `align` throw a `RangeError`.

`PasteRows` is rows pasted from a spreadsheet: a `Field` text area (`label`, `description`, `error`, `required`, `disabled`, `placeholder`, `rows` default 6, spell check off) for the controlled `value` (`onValueChange`), and, once something is pasted, a polite status line (`countLabel(n)`, such as "Found 2 columns") followed by one `Select` `size="xs"` per found column, its label visually hidden (`columnLabel(position)`, default "Column 1", a 1-based position), offering `columns` (`{ id, label }[]`, such as Team, Division, Don’t use). `mapping` holds one column id per found column, in order; a change calls `onMappingChange` with the whole new array (a missing entry, or an id not in `columns`, counts as the first choice). It parses rows and cells only, with the exported pure `parsePastedRows(text, delimiter?)` (`{ rows, columnCount, delimiter }`): rows on CR, LF or CRLF, cells on tabs or commas (`delimiter`: `auto`, tab when the text holds a tab, else comma; `tab`; `comma`; pass `tab` when one column may hold commas), quoted cells as spreadsheets write them (a cell that starts with a quote runs to the next closing quote, across tabs and line breaks), cells trimmed, blank rows dropped, short rows padded with `''`. Call it on the same `value` to derive the default mapping and the preview; what the columns mean, headers, checks and the preview are the consumer's. Query the text area by its label (role `textbox`), each column by `getByRole('combobox', { name: 'Column 1' })`, and the count by role `status`. While `disabled` the text area is disabled and the column Selects are left out (the count line stays). A blank label, no columns, a blank or repeated column id or label, or `rows` under 1 throws a `RangeError`.

```tsx
<MultiSelect
  label="Show"
  summary={
    shown.length === options.length ? 'All sightings' : `${shown.length} kinds`
  }
  options={[
    {
      value: 'forest',
      label: 'Forest',
      icon: (
        <GlyphTile hue="green" size="sm">
          <Trees />
        </GlyphTile>
      ),
    },
    { value: 'station', label: 'Station moves', separatorBefore: true },
  ]}
  value={shown}
  onChange={setShown}
  allLabel="All"
  clearLabel="Clear"
/>
```

`Notice` is a tinted note in the page's flow (`tone`: `info`, `success`, `warning` or `danger`). The fill is the tone mixed into the surface (the accent tint for `info`) and the words are the tone moved toward the text color, so they keep 4.5:1 on the fill in every palette (only where a palette's own `danger` is under 4.5:1 on its surface does the note stay at least as readable as that). `title` is a bold lead; a text message (values interpolated in it included) shares its row while it fits and wraps under it otherwise, and a message with any element (a `span`, or a sentence and a `Checkbox` or `Field` in a `Stack`) is stacked under it. Write the message as plain text or a `span`, not a `Text`, which brings its own color. A control inside keeps its own colors; its muted description takes the notice's ink so it stays readable on the fill. A `Button` inside keeps the page's muted colour (since 2.12.0), so a `neutral` Button's grey fill, and a neutral disabled one's words, look as they do outside a notice: the notice's parts re-point `--sw-color-muted` to the ink, never the notice itself, which keeps the page's value in `--sw-notice-page-muted` (private) for its Buttons. `action` is one link or small `Button` at the end of the row; `icon` is a consumer glyph before the text, hidden from assistive technology. `danger` is `role="alert"` and the other tones `role="status"`; `role="none"` is for a note that is part of the page from the start (no live region). Screen readers announce an `alert` that appears, but not reliably a `status` mounted with its words: to have a status heard, keep the Notice mounted and change its words, or move focus to it. It never dismisses itself. Pass `tabIndex={-1}` and a `ref` to move focus to it. `variant="band"` makes it a full-width square strip of page chrome in caption type with its words centered, at least the `xs` control height, such as an environment strip first on the page (`<Notice tone="warning" variant="band" title="Field station">Records here stay out of the census.</Notice>`). It is as wide as its container, so put it outside any padded column, as the page's first child. A glyph or an action stays on the words' row and the words wrap. A band has no live region unless you pass `role`. An unknown `tone`, `role` or `variant`, a blank `title`, or a note with neither a title nor a message throws a `RangeError`.

```tsx
<Notice tone="danger" title="$30.00 short.">
  Add the bills or change the amount.
</Notice>

<Notice
  tone="info"
  role="none"
  title="Three surveys are due this week."
  action={<Button size="sm" variant="ghost" onPress={openTasks}>Open tasks</Button>}
/>
```

`Progress` shows a known value between zero and a positive maximum. It uses native progressbar semantics and displays the value and maximum beside the localized label. Invalid bounds throw instead of silently clamping. Optional `tone` is `accent`, `success`, `warning` (such as the time left before a sign-out) or `danger`; an unknown tone throws. `showCount={false}` hides the visible `value / max` count when the page shows its own count caption, so the count appears once; the progress bar still exposes its value and maximum.

`Tooltip` adds supplementary plain-text help to one labelled, focusable trigger, or names an icon-only one (`relationship="label"`, below). Supply localized `content` and an existing trigger element; by default it has its own accessible name. It opens on hover or on a visible focus (`:focus-visible`: the keyboard, not the focus a click or a tap gives), closes on pointer leave, blur, Escape, or outside touch, and a tap on a control (a button, a link, a form control or its label, an editable region, an element with a widget role, or anything inside one) does what the control does and leaves the tooltip closed, so on a touch screen a `Tooltip` on a `Button` is never shown. For an icon-only hint whose button does nothing but show it, such as an ⓘ beside a figure, use `InfoTip` (below), which a tap, a click, Enter or Space opens; do not make a non-control focusable to get a tap. A tap still toggles a `Tooltip` whose trigger does nothing else on a tap, such as an existing focusable badge. The bubble is placed beside its trigger on the top layer while it shows and stays a `space-2` inset inside the screen. Keep required instructions visible outside the tooltip. `disabled` turns the tooltip off, not its trigger: the trigger stays mounted, enabled and focusable, and there is no tooltip, no `aria-describedby` from it, and Escape is left to the page. Use it when what the tooltip says is visible at some widths, such as text shown only from `md` up, instead of rendering the trigger with and without a `Tooltip`, which mounts a new trigger and drops its focus. Focus, hover and touch are still followed, so a trigger that still has focus, the pointer or an open touch toggle shows the tooltip as soon as it is enabled again (Escape pressed while disabled reaches the page and does not stop that). `disabled` must be the same in the server render and the first client render, or hydration mismatches; read a breakpoint through a hydration-safe store, such as `useSyncExternalStore` with a server snapshot. `relationship="label"` makes the tooltip its trigger's name instead of its description, for an icon-only control whose tooltip says what it is: the trigger gets `aria-labelledby` (after its own, if any) and no `aria-describedby` from the tooltip, so the text is read once. The tooltip stays in the page, hidden, so it names the trigger while it is not shown, and it wins over an `aria-label`. While `disabled` there is no tooltip to name the trigger, so give the trigger its own name for that state: visible text, such as a label shown only from `md` up, or an `aria-label`. Do not use `relationship="label"` while the trigger shows visible text that differs from `content`: the tooltip would replace that visible label as the name (WCAG 2.5.3, label in name). The default, `relationship="description"`, is the supplementary help above. `relationship` must also be the same in the server render and the first client render.

`InfoTip` is a toggletip: a ghost icon-only `Button` whose only job is to show its tip, built on `Tooltip`'s bubble and placement. `label` is the button's accessible name and `content` its tip, plain text as `Tooltip`'s, both localized by the consumer; `children` is the decorative glyph (a Lucide `Info` with `aria-hidden`); `size` is a Button size, and the default `md` and every size on a coarse pointer are a square 44 px target. Hover and a visible focus show the tip as `Tooltip` does. A press of the button (a tap, a click, Enter or Space) shows it and keeps it shown when the pointer leaves, and the next press hides it; Escape (taken only while the tip shows), blur and a press outside also hide it. The tip is the button's description (`aria-describedby`), read once on focus; a press also puts it in a visually hidden polite live region (`role="status"`, empty until a press opens the tip and emptied when it closes), so a screen reader user who presses the button hears it even with descriptions or hints turned off. The button is `type="button"` and never submits a form, and the ref reaches it. An empty `label` or `content` throws a `RangeError`. There is no `disabled`: where the tip is shown as text instead, render no `InfoTip`.

```tsx
<Inline gap={1}>
  <Text>Expected waders: 128</Text>
  <InfoTip
    content="Counted at the last high tide, before the hides opened"
    label="About the expected waders"
  >
    <Info aria-hidden size={16} />
  </InfoTip>
</Inline>
```

`Article` is a page that reads like a post, on a card (`variant`, as `Card`'s) no wider than the reading width (`--sw-reading-max`, 46rem): an optional `cover` photo (`{ src, alt }`, `alt` required, `''` when it only decorates) (or `null`) edge to edge across the top at 3:1 (2:1 below `md`) with the card's top corners; then, a space-6 from the top and bottom and a space-8 from the sides (space-5 all round below `md`), the `eyebrow` (muted caption type at the label's weight) with your `actions` at its row's end (such as a language switch; under the eyebrow, at its start, when the row is too narrow), the `title` in heading type (`titleAs`: `h1` by default, on the article's own page; `h2` or `h3` under other headings), the muted `meta` line (such as "Manager 1 · Oct 16 · 4 min read"), a hairline, and the body (`children`, your own content, such as paragraphs or Markdown your app draws). It is an `article` landmark named by its title, and its ref is that element; the eyebrow and meta are `div`s, so any content fits. The card sits at the start of a wider column. Empty parts draw nothing. A blank `title`, an unknown `titleAs` or `variant`, or a `cover` with a blank `src` or no `alt` throws a `RangeError`.

`contentLang` (opt-in) is the language of the title and the body, a BCP 47 tag such as `es`, when it is not the page's, such as a guide shown in Spanish on an English screen because it exists only in Spanish or the reader chose Español (WCAG 3.1.2, Language of Parts). It sets `lang` on the title's heading and on the body's box only; the eyebrow, the meta line, the actions and the cover's `alt` stay in the page's language, since they are the app's words (write the cover's `alt` in the page's language, or mark it yourself). The article's name is unchanged. Pass `lang` on the `Article` instead when every word in it, the app's included, is in that language. A blank `contentLang` throws a `RangeError`.

```tsx
<Article
  cover={{ src: cover.url, alt: cover.alt }}
  eyebrow="Field guide · Wetlands › Herons"
  title="How to count herons at the north hide"
  meta="Ranger 1 · Oct 16 · 4 min read"
  actions={
    <SegmentedControl
      aria-label="Language"
      variant="raised"
      items={languages}
      value={language}
      onChange={(id) => setLanguage(id === 'es' ? 'es' : 'en')}
    />
  }
  variant="outlined"
>
  <Stack gap={4}>{paragraphs}</Stack>
</Article>
```

`MarkdownView` draws Markdown someone wrote or pasted (`source`) in Scalewing's type, as React elements and never as HTML from a string: paragraphs, headings (`#` drawn as an `h2`, since the page has its own title, `##` an `h3`, `###` and deeper an `h4`, in the title, body and label sizes; a `#` followed straight by a `###` skips a level, as written), bullet and numbered lists, bold, italic, links, block quotes as a highlighted box (the accent's tint with an accent bar; a link or photo caption in it is the text colour), line breaks, thematic breaks (a `Separator`) and photos. A link opens only `http`, `https` or `mailto` addresses, read as the browser would (`new URL`), in a new tab with `rel="noopener noreferrer"`, and carries your `newTabLabel` (required, such as "(opens in a new tab)") as hidden words; reference links and autolinks follow the same rule, and any other scheme (such as `javascript:` or `data:`), a relative or protocol-relative address shows as the link's plain words. Links are the accent, underlined; in the harvest palette's dark scheme the accent is 4.24:1 on the surface, a palette gap the tokens tests record. The only image is `![caption](photo:<id>)`: `resolveImage(id)` returns its `{ src, alt? }` or `null`; it is drawn as a figure at the page's width with the caption under it, outside any paragraph, when its `src` is relative, `https:`, `http:`, `blob:` or a `data:` PNG, JPEG, GIF, WebP, AVIF or SVG and it has words (its `alt`, else the caption). Keep `resolveImage` stable (`useCallback`): a new function reads the source again. Raw HTML (a tag's words stay), scripts, tables, other images and unresolved or wordless photos are left out; code is shown as plain text without highlighting. Quotes, lists and marks nested past 16 levels are shown as their words (a block reaching the parser's 128th level, where it stops reading, is reported once as it may be lost), and the parser's work stays linear, so a realistic 50,000-character page reads in about 7 ms and the slowest crafted one in about a tenth of a second (measured in the request). Each heading gets an id from its words, after `idPrefix`: give every view on a page its own (such as `"page-"`; `''`, the default, is none), or a heading such as "Content" takes the page's `content` id; repeats get `-2`, `-3`. `inspectMarkdown(source, { resolveImage, idPrefix })` gives the same `headings` (`id`, `level`, `text`) for an "On this page" `Nav`, the first 100 `omissions` (`kind`: `html`, `table`, `image`, `link`, `code` or `limit`, and up to 80 characters of `source`) and `omissionCounts` for every kind, for an editor to say what will not be shown. The parser is `markdown-it` (CommonMark, with GFM tables only so they are recognised and left out); its HTML renderer is never used. A `source` that is not text, an `idPrefix` other than `''` or a letter followed by letters, digits, `-` or `_`, or a `resolveImage` that is not a function throws a `RangeError` in both; a blank `newTabLabel` throws in the view.

```tsx
// One stable resolver for both: a new function reads the source again.
const resolveImage = useCallback((id: string) => photos[id] ?? null, [photos]);

const { headings, omissions } = inspectMarkdown(page.body, {
  resolveImage,
  idPrefix: 'page-',
});

<MarkdownView
  source={page.body}
  resolveImage={resolveImage}
  idPrefix="page-"
  newTabLabel="(opens in a new tab)"
/>;
```

`Separator` divides sections with a token-colored line. It is horizontal by default; use `orientation="vertical"` in a flex row. Set `decorative` when the line only supports layout so assistive technology ignores it.

`Band` is a full-width stretch of the page in one fill, its content in a centred column with the page gutter (16 px, 24 px from `md`): a site's footer, one dark closing section, a grey strip between white ones. `tone` is `surface`, `subtle` or `inverse`, the dark band (`--sw-color-inverse`, which a brand moves with a theme overlay such as `colors: { inverse: '#0B2038' }`). Inside the inverse band the theme's words, muted words, hairlines, subtle fill, accent and `onAccent` read on the dark fill, so `Text`, a filled `Card`, a primary `Button` and the focus ring need no band-aware variant; every plain link, a quiet one included, takes the band's words with a half-strength underline. The `surface` band is the cards' fill (white in light), so it stands apart from a grouped or dark page. `width` is `container` (default) or `reading`; `as` is `section` (default), `div`, `aside` or `footer`; `paddingY` (default 8), `paddingTop` and `paddingBottom` take spacing steps. Name a `section` band with `aria-labelledby` on its heading. An unknown tone, width or element throws a `RangeError`.

```tsx
<Band tone="inverse" aria-labelledby="closing-title">
  <Text id="closing-title" variant="title">
    Count with us
  </Text>
</Band>
```

`SiteHeader` is a public site's header. Supply `brand` (such as a logo linked to the home page), `navLabel` and `items` (`{ id, label, href, current? }`, `current` as SectionNav's: `page`, `location` or `true` sets `aria-current`), `labels` (`openMenu`, `closeMenu`) and the decorative `menuIcon` and `closeIcon` glyphs. From `lg` the bar shows the brand, the destinations as a row of links (the current one at label weight over a bar in the words' colour, a thick underline in forced colours) and `actions` at its end, such as a language switch, Sign in (`Box as="a" link="quiet"`) and a `ButtonLink`. Below `lg` it shows the brand, `compactActions` and a menu button that opens, under the bar over the rest of the window, the destinations as large rows (the current one in the accent) and `menuActions` at the panel's foot, such as full-width `ButtonLink`s. The menu is a native `details`, so it opens and closes by touch, click and keyboard with no script, as a page rendered on the server needs; its `summary` is the button, named `openMenu` or `closeMenu` by its state. Script adds Escape (focus back on the button), and closes it when a link in it is chosen, focus leaves it, a press lands outside it, or the window widens to `lg`; nothing traps focus. A page rendered on the server has the no-script menu until it hydrates; a site that never hydrates keeps it, which still opens and closes. While the menu is open the bar's `compactActions` step aside (the menu holds its own `menuActions`), as does a `search` button, so the bar shows only the brand and the close button. The bar is 56 px tall below `lg` and 72 px from it, on the solid surface with a hairline under it; `sticky` (default `true`) keeps it at the window's top. While a sticky header is on the page the document's `scroll-padding-top` clears the bar, its hairline and a small gap, so a `#fragment` link, `:target` and `scrollIntoView` land below the bar instead of under it; a header with `sticky={false}` leaves the scroll padding alone. An optional `skipLink` (`{ label, href }`, such as `{ label: 'Skip to content', href: '#main' }`) is the header's first focusable element: visually hidden until it has focus, then a pill on the surface with the focus ring over the bar's start. Give the target (usually `main`) the matching `id`, and `tabIndex={-1}` so every browser moves focus there with the jump. No items, blank or repeated ids, blank labels or hrefs, a blank `navLabel` or menu label, or a skip link with a blank label or an `href` that is not a `#fragment` throw a `RangeError`.

```tsx
<SiteHeader
  skipLink={{ label: 'Skip to content', href: '#main' }}
  brand={<a href="/">Wetland Trust</a>}
  navLabel="Main"
  items={[{ id: 'marsh', label: 'Marsh', href: '/marsh', current: 'page' }]}
  actions={<ButtonLink href="/contact">Contact the rangers</ButtonLink>}
  compactActions={
    <a href="/es" lang="es" hrefLang="es">
      Español
    </a>
  }
  menuActions={
    <ButtonLink href="/contact" width="full">
      Contact the rangers
    </ButtonLink>
  }
  labels={{ openMenu: 'Open the menu', closeMenu: 'Close the menu' }}
  menuIcon={<MenuIcon />}
  closeIcon={<CloseIcon />}
/>
```

An optional `search` (`SiteHeaderSearchOptions`: `{ action, name?, label, placeholder, labels: { open, close, cancel? }, icon }`) adds the site's search. It is one GET form drawn once: from `lg` a search field in the bar (an sm pill with a hairline and the decorative `icon`, named `label`, showing `placeholder`), after the destinations and pushed to the bar's end with the `actions`. The field starts at a 10rem floor and grows up to 16rem into the bar's spare room, so on a crowded bar (long words in another language) it gives up its width before any destination or action wraps; only once it is at 10rem do they shrink. Below `lg`, a round search button (named `labels.open`, 44 px on touch) before the compact actions that opens the same form over the whole window as a native popover on the top layer, with the filled field at the top (the body size, so an iPhone does not zoom in), a close button beside it (named `labels.close`, drawn with `closeIcon`) and the results under it. With `labels.cancel` (such as `'Cancel'`) that button shows the word instead of the glyph, as an iPhone app's search does beside the field's own clear ✕: the word in the accent, at label size and 44 px tall, its visible words its only name (no `aria-label`). Opening, closing (Escape or the close button) and submitting need no script: the form sends the query to `action` as `name` (default `q`), the site's results page. The popover is not modal and the browser moves no focus into it, so the site's script should focus the field on the popover's `toggle` event; with no script the reader taps the field. It needs Popover support (Safari 17, Firefox 125, Chrome 114); without it only the field from `lg` is drawn. An open search stays a full-window overlay if the window widens past `lg` until it is closed. The results are the consumer's: Scalewing draws an empty, `hidden` panel (`.sw-site-header-search-results`, which the field's `aria-controls` names) holding a polite status line (`.sw-site-header-search-status`), a list (`.sw-site-header-search-list`) and a row `template` (`.sw-site-header-search-row`: an `li` holding an `a.sw-site-header-search-result` with a `-title` and a `-text` span); a site's script fills them as the reader types and un-hides the panel. The status is a polite live region inside the panel, so write its final words after un-hiding it, in a later task (after the search resolves), or the first announcement may be missed. From `lg` the panel drops down under the field's end as a raised panel over the page, each result a row that takes the quiet fill on hover; below `lg` the results fill the window under the field, each a row with a hairline. A server render puts the row in the template's `content`; a client render leaves it as the template's child. A blank `action`, `label`, `placeholder` or button name (`cancel` included when given), a `name` that is not a plain parameter name, or no `icon` throws a `RangeError`.

```tsx
<SiteHeader
  …
  search={{
    action: '/docs/search/',
    label: 'Search the docs',
    placeholder: 'Search the docs',
    labels: { open: 'Search', close: 'Close search', cancel: 'Cancel' },
    icon: <SearchIcon />,
  }}
/>
```

`Hero` is a public page's opening, a `section` named by its title: an optional `eyebrow` (muted label words), the `title` (the page's one `h1`, in the `hero` size), an optional `lead` (the `lead` size) and `actions` (links or buttons in a wrapping row, stacked to the full width below `md`), with an optional `media` picture. From `md` the picture keeps its own width at the row's end and the words take the rest; below `md` it sits centred under the words. With no picture the words keep the reading width (`--sw-reading-max`). Put it in the page's column (`sw-container`); it sets no gutter or fill of its own. The title always names the section (`aria-labelledby` is not a prop). Leave out `actions` or `media` rather than passing an empty fragment, which keeps its row or column. A blank `title` throws a `RangeError`.

```tsx
<Hero
  eyebrow="For birdwatchers"
  title="Every heron counted."
  lead="The north marsh in every season, from the hide to the shore."
  actions={<ButtonLink href="/visit">Plan a visit</ButtonLink>}
  media={<img alt="The heron hide at dawn" src="/hide.jpg" />}
/>
```

`ScreenPreview` is a drawn stand-in for an app's screen on a public page, until a real screenshot replaces it: a `figure` whose screen is one image (`role="img"`) named by `label`, its alternative text, so a screen reader hears that sentence instead of the rows; an optional `caption` shows under it as the `figcaption`. An optional `eyebrow` and `title` head the screen. Its content is `PreviewGroup`s of `PreviewRow`s (`label` at the start, `value` at the end in tabular numerals; `kind` `plain`, `total` in bold past a hairline, `note` a small label over its words, `filled` on the quiet fill, or `alert` on the danger tint) and `PreviewTiles` (`items` of `{ id, label, value }`, three to a row on a phone, six from `md`). `frame="card"` (default) is a surface card whose groups are parted by hairlines; `frame="device"` draws a phone at every width: a near-black bezel in the inverse colour (dark in both schemes, with a hairline rim so it stands apart from a black page) round a screen on the grouped canvas with a surface header and each group a card; a `PreviewImage` alone fills that screen edge to edge. Below `md` the phone takes its column's width with a thinner bezel, so two side by side on a phone page stay phones; from `md` it is 20rem wide. A theme overlay of `inverse` recolours the bezel with the dark band. A blank `label`, an unknown `frame` or `kind`, no tiles, or a blank or repeated tile id throws a `RangeError`.

When the real screenshot exists, a `PreviewImage` (`src`, `width`, `height`) holds it in the same frame, filling the screen's body with its height following. It is decorative: `label` stays the alternative text.

```tsx
<ScreenPreview
  frame="device"
  label="Today's census: 14 herons, 6 egrets, 20 birds in all"
  eyebrow="Census · Today"
  title="Birds on the marsh"
  caption="A photo of the real board goes here."
>
  <PreviewGroup>
    <PreviewRow label="Grey herons" value="14" />
    <PreviewRow kind="total" label="All birds" value="20" />
  </PreviewGroup>
</ScreenPreview>
```

`SiteFooter` is a public site's footer on the dark inverse band (`Band tone="inverse"`, so a brand moves it with a theme overlay of `inverse`). Supply `brand` (such as a logo for a dark background), an optional `tagline`, and `groups`: each `{ id, label, links }` is a `nav` named by its label, which shows above its links (hidden from assistive technology, since the `nav` already carries it). Each link is `{ id, label, href, current?, lang?, hrefLang? }`; `lang` and `hrefLang` pass through to the link unchecked; `current` sets `aria-current="page"` and draws it in the band's words at label weight, the others in its muted words, underlined on hover and focus. `legal` and `end` fill the bottom row past a hairline, such as the copyright and a language switch; a plain link that is all of `legal` or `end` gets the 44 px target on a coarse pointer too (a link inside running legal words stays inline). Below `md` the brand takes the full width and the groups two columns; from `md` the brand and the groups share one spread row. Links get the 44 px target on a coarse pointer. Put it last in the page's `body` (outside a `section` or `article`) so it is the page's `contentinfo` landmark. No groups, a group with no links, blank or repeated ids, blank labels or a blank `href` throw a `RangeError`.

```tsx
<SiteFooter
  brand={<img alt="Wetland Trust" src="/logo-white.svg" />}
  tagline="Counting birds since 1990."
  groups={[
    {
      id: 'visit',
      label: 'Visit',
      links: [{ id: 'marsh', label: 'North marsh', href: '/marsh' }],
    },
  ]}
  legal="© Wetland Trust"
  end={
    <a href="/es" lang="es" hrefLang="es">
      Español
    </a>
  }
/>
```

`DocsLayout` is a docs page's frame on a public site: grouped links to the docs' pages at the start, the article in the middle at the reading width, and an optional `aside` at the end, such as an "On this page" `SectionNav`. It renders on the server with no script and needs no hydration. Supply `navLabel` (the navigation landmark's name, such as "Docs"), `labels.openNav` (the disclosure's words below `lg`, such as "Browse the docs"), `groups` and the article as `children`. Each group is `{ id, label, items }`: its label a small muted caption that names the list of links under it. Each item is `{ id, label, href, current?, lang?, hrefLang? }`; `current` is SectionNav's (`page`, `location` or `true` sets `aria-current`) and the current link takes SectionNav `filled`'s quiet fill at label weight, the others in the text colour with no hairline or underline; `lang` and `hrefLang` pass through to the link.

The frame is centred at `SiteHeader`'s bar width with its gutters, so the navigation lines up with the brand. From `lg` (64rem) it is two columns: the navigation (15rem) and the content. From 80rem (an internal width of the component, not a public breakpoint) a given `aside` is a third column (13rem) at the end; below that width the aside is not shown at all (`display: none`), so keep the same links in the article. The navigation and the aside stick below the window's top, below a sticky `SiteHeader`'s bar when one is on the page, and scroll on their own only when taller than the window. Below `lg` there is no side column: the navigation is a native `details` disclosure at the top of the content, its `summary` a full-width row with `labels.openNav` and a chevron, at least the md control tall (44 px), which opens the same groups as large rows. It opens and closes by touch, click and keyboard with no script. The navigation is drawn twice (the side list and the disclosure's) and CSS displays only one, so only one `nav` named `navLabel` is in the accessibility tree at a time. Links get the 44 px target on a coarse pointer; in forced colours they are `LinkText` and the current one has a `Highlight` edge.

`DocsLayout` is a plain `div`, not a landmark: put it inside the page's one `main` (give that `main` the skip link's `id`), with the article as its children. No groups, a group with no items, blank or repeated group ids, blank group labels, items with blank ids, labels or hrefs, item ids repeated anywhere in the navigation, or a blank `navLabel` or `labels.openNav` throw a `RangeError`.

```tsx
<main id="main" tabIndex={-1}>
  <DocsLayout
    navLabel="Guide"
    labels={{ openNav: 'Browse the guide' }}
    groups={[
      {
        id: 'start',
        label: 'Start here',
        items: [
          { id: 'home', label: 'Field guide home', href: '/guide/' },
          {
            id: 'first',
            label: 'Your first count',
            href: '/guide/first',
            current: 'page',
          },
        ],
      },
    ]}
    aside={
      <SectionNav
        aria-label="On this page"
        items={[{ id: 'before', label: 'Before you go', href: '#before' }]}
        verticalFrom="md"
      />
    }
  >
    <article>…</article>
  </DocsLayout>
</main>
```

`DescriptionList` pairs terms with what each says, one `DescriptionItem` per row: a `dl` whose items each group a `dt` (`term`) with its `dd` (`children`). From `md` up the term sits in a start column as wide as the widest term, up to 40% of the list, and the detail beside it; every row aligns to its top, so a term and its detail's first line start level, and a hairline divides the rows, with no space above the first row or below the last. Below `md` each term sits over its detail. The list sets only the layout: pass your own `Text` for the term and the detail. Each child of a term or a detail is its own line with its own line height (a column), as wide as its content unless it sets its own width (a `Progress` fills the detail; a `Field` keeps its input's width): wrap inline content, such as words and a link on one line, in one element such as an `Inline`. Long unbreakable words wrap inside their column. A `dl` has no ARIA role, so name a list with a visible heading, and `aria-labelledby` on the `section` around it, rather than an `aria-label` on the list.

`layout="spread"` (opt-in; the default is `columns`) sets each row on its own two columns at every width, for a short box of facts such as a side panel's details: the term at the row's start, as wide as its words up to half the row, and the detail at the row's end, its lines end-aligned. The hairlines, padding and top alignment are the same, and a phone keeps each term beside its detail. An unknown `layout` throws a `RangeError`; `descriptionListLayouts` lists the layouts.

```tsx
<DescriptionList>
  <DescriptionItem
    term={
      <Text variant="caption" color="muted">
        Wetland
      </Text>
    }
  >
    <Inline align="start" gap={2} wrap>
      <Text variant="data">12 herons</Text>
      <Text variant="caption" color="muted">
        Recounted
      </Text>
    </Inline>
  </DescriptionItem>
</DescriptionList>
```

`StatTile` is one prominent figure with its label: a `label`, a consumer-formatted `value` (tabular figures; `tone` `accent`, `success`, `danger` or `warning` colours it), an optional `caption` under it and an optional `glyph` in a tinted circle. `emphasis="primary"` fills the one figure a page leads with in the accent. `appearance="plain"` (default `"card"`, `statTileAppearances`) drops the tile's surface, edge, radius and padding, top-aligned, for figures inside a card that already has them, such as four answers in a row divided by hairlines: compose a `Grid` and a vertical `Separator` before every tile but the first, hiding the one that would start a row below `md` (`Inline hideBelow="md"` around it). A plain tile cannot be `primary` (there is no surface to fill), and an unknown appearance throws a `RangeError`.

`FigureStrip` is a period's figures as one card (the surface, a hairline, the large radius): `columns` (one to four, `FigureStripColumn`: `label`, `span` muted after it, `value` at the heading size in tabular numerals, `change`, StatTile's change line, and `secondary`, `FigureStripSecondary`: a `label`, up to two `values` and a `change`) and an optional `footer` (muted caption words under a hairline, such as what the figures are compared with). From `md` the columns are equal and divided by hairlines, each spanning four grid rows by subgrid (label, figure, change, secondary), so a column without a change keeps its secondary level with its neighbours'; the secondary sits under a hairline, its label taking the free width and its figures after it. One column fills the width, its secondary at the end beside the figure. Below `md` each column is a row: the label over the secondary at the start, the figure (at the title size) over its change at the end, hairlines between rows. Each column is a group named by its label and span. No columns or more than four, a blank label or value, a blank secondary label, more than two secondary figures and a change StatTile refuses throw a `RangeError`. Use StatTile for a figure on its own.

`FigureChange` is one before-and-after figure, inline and on one line, for a table cell (a `TableCell numeric`, or a product's figure cell wrapping one) or the line under a field. `variant` is `arrow` (the default): the old figure muted, an arrow and the new one at weight 600 ("14.40 → 13.20"); `was`: one caption line under the field that holds the new figure, its arrow, the drawn `wasLabel` and the old figure ("↑ was 18.00"); or `struck`: the old figure muted and struck through (an `s` element), then the new one at weight 600, such as a regular price before the price paid. `from` is the old figure and `to` the new one (arrow and struck only), both in the consumer's format. `direction` (`up` or `down`; `figureChangeDirections`) colours up amber (warning) and down green (success): the new figure, or the whole was line, and gives a was line its ↑ or ↓; leave it out for a change that is neither (a margin), drawn without a tone. `directionLabel` (needed with `direction`) is a word said first and not drawn, such as "Up", so the direction is never the colour alone; `fromLabel` and `toLabel` are words said before each figure and not drawn ("from" and "to", "Regular" and "now"), needed on `arrow` and `struck` (the types and a `RangeError` say so), so assistive technology hears the old figure and the new one by name, not two numbers in a row. The arrows are decorative (`→` mirrored right to left), and the parts are apart by spaces, so the two figures are not run together when read or copied. `id` lets a field's `aria-describedby` name a was line. In a table's current row the tones move toward the text colour; on a pressable row's quiet fill they read as text; a struck row mutes them. Classes `sw-figure-change*`. A blank figure or word, a missing or stray part, or an unknown variant or direction throw a `RangeError`.

```tsx
<TableCell numeric>
  <FigureChange from="14.40" to="13.20" direction="down" directionLabel="Down" fromLabel="from" toLabel="to" />
</TableCell>

<Field label="Case cost" numeric width="sm">
  <input aria-describedby="cost-was" inputMode="decimal" value={cost} onChange={onCost} />
</Field>
<FigureChange id="cost-was" variant="was" from="24.00" wasLabel="was" direction="up" directionLabel="Up" />

<FigureChange variant="struck" from="5.49" to="4.49" fromLabel="Regular" toLabel="now" />
```

`PaperSheet` lays a document out on US Letter pages at their real size, named by `aria-label` or `aria-labelledby` (a `group`), each page a `PaperPage`: a `head`, the content and a foot (`foot` at its line's start, `footEnd` at its end, such as who printed it and "Page 1 of 2"; the caption type, muted on screen and the text colour on paper) inside half an inch of margin. The consumer gives each page what fits it (so many rows a page) and writes its number: the content takes the room between the head and the foot, what does not fit is cut, as on paper, and nothing flows to the next page. With `printOnly`, printing the document prints only its pages, as `LabelSheet printOnly` does for labels (they share the stage and the print rules: the rest of the document left off, each page on the named Letter page with no margin of the browser's), so the browser's own header and footer can stay off. Its children are its pages, fragments opened and empty ones left out (a page behind a condition); anything else throws a `TypeError`.

```tsx
<PaperSheet aria-label="Ringing log" printOnly>
  {pages.map((rows, index) => (
    <PaperPage
      key={index}
      head={<Text as="h2" variant="heading">Ringing log</Text>}
      foot="Printed by the ringing group"
      footEnd={`Page ${index + 1} of ${pages.length}`}
    >
      <Table aria-label="Ringed birds" flush>…</Table>
    </PaperPage>
  ))}
</PaperSheet>
<Button onPress={() => window.print()}>Print</Button>
```

`ShelfLabel` lays out one shelf label from its fields at its real size (the CSS inch, 96 px; on screen a lone label shows its edge as a hairline, in a `LabelSheet` the cut lines are its edges). `size` (`shelfLabelSizes`) is `letter` (the default, or its sheet's), a Letter sheet's 2.75 × 1.25 in. tag; `roll`, a 2.4 × 1.25 in. roll tag; or `sign`, a whole Letter page. Its fields, every word the consumer's and formatted: `name` (cut after two lines on a Letter tag, three on a roll tag or a sign), `detail` (the item's size under it), `box` (a tag over the name for a box's label, "Box of 24"), `price` (`ShelfLabelPrice`: `amount`, a raised `currency` before it, a small `per` after it, "/lb") or `deal` (a deal's step drawn large in the price's place, "2 for $5.00"), never both; `lines` (up to `shelfLabelMaxLines`, 2, small lines: "Reg. 4.29 · Save 0.50", "Each 0.92"); `flag` (a sale's word: a filled edge down a tag's start, its word turned to read upward, and a banner across a sign, keeping its fill in print); `unitPrice` (`ShelfLabelUnitPrice`, `{ value, unit }`, in a box at the foot's start); `barcode` or `plu`; `department` and `date` (the tag's day, "Dec 8" or "From Mon, Dec 14"), a line each at the end of the small lines (on a sign, at the bottom edge's end). The foot is the unit price's box and the code, the bars never squeezed, and the name keeps up to three lines. Given more than its paper holds, a tag gives way by whole lines, never by cutting one, in a fixed order: the department and day join on one line ("Bird food · Dec 8"), then the day stays alone (the department when there is no day), then neither; then the item's size, the box's tag, the second small line and the first. The price, the bars and the name never give way. It decides by measuring itself after layout, before paint: it takes steps in that order until it fits, then gives back, most important first, any step taken before the last that still fits, so a line that freed no room is not lost. With no layout (the server, a test) every part is drawn; a label mounted with no size (in a closed `Dialog`, under a hidden region) fits itself when it gets one, and fits itself again when the document's fonts finish loading; that refit is flushed before the next paint, so a Dialog opens on fitted labels, and the labels on a page share one observer, so labels that refit together do it in one render, not one each. Only height and the department and day lines are measured: a price or a unit price box wider than the tag is not detected and has no step, so keep a price to what its size holds. A `LabelSheet`'s print copy is laid out unseen so its labels measure themselves too. `barcode` is digits: 12 a UPC-A, 13 an EAN-13 (a GTIN-13 starting with 0 is its UPC-A, the same bars, printed as one), drawn by Scalewing as SVG bars from the GS1 symbol tables (start, centre and end guards, the left half's parity from the first digit, light margins of 9 or 11 and 7 modules, one rectangle a run of bars in the text colour), its digits under them (1-5-5-1 or 1-6-6); 14 a case's ITF-14, its digits printed (1-2-5-5-1) and no bars. The tags' bars are 1.2 in. wide with their margins, over GS1's 80 % floor for EAN/UPC (a 0.264 mm module, 1.175 in., `minimumBarsWidth` in `label-geometry.ts`), and a quarter inch tall, well under GS1's full height, as shelf tags are; Scalewing claims the symbol tables and that width, nothing more, and the tags are still to scan on a store's own printers. A wrong check digit or another length throws a `RangeError`, so one bad code would stop a whole sheet: check each code first with `isShelfBarcode(digits)` (12, 13 or 14 digits with a right check digit, the rule `ShelfLabel` uses) and draw a code that fails with its `plu` or with no code. A box's tag takes the case's own code, or none: never the single item's, which would ring one unit at the box's shelf (Scalewing cannot tell them apart; the consumer passes the right one). `plu` is words in the code's place ("PLU 4011"). The bars are hidden from assistive technology and the digits read; the label is an `article` named by its `name`. Print type is stated in points and sizes in inches, every print measure (gaps, rules, paddings, a sign's spacing) in `label-geometry.ts`, the one exception to the 13 px type floor, since it is read on paper; a test keeps point and inch values out of the label generators. In forced colours the tag keeps an outline and the flag a border. A blank name or word, a price and a deal (or neither), a barcode and a plu, more than two lines, a bad barcode, an unknown size, or a size other than its sheet's throw a `RangeError`.

```tsx
<ShelfLabel
  name="Valle Verde Frijol Pinto"
  detail="12 oz"
  price={{ currency: '$', amount: '1.29' }}
  unitPrice={{ value: '10.8¢', unit: 'per oz' }}
  barcode="074100012126"
  department="Grocery"
  date="Dec 8"
/>
<ShelfLabel size="roll" flag="SALE" name="Leche Entera" detail="128 fl oz"
  price={{ currency: '$', amount: '3.79' }} lines={['Reg. 4.29 · Save 0.50', 'Ends Wed, Dec 16 · Limit 4']} … />
<ShelfLabel name="Tortillas de Maíz" deal="2 for $5.00" lines={['Reg. 2.69 each · Limit 4']} … />
```

A consumer that draws the same label somewhere else, such as a thermal printer's whole dots, reads it through public names, never the label's markup. `shelfBarcodeBars(digits)` returns the bars `ShelfLabel` draws for a code, the one encoding its own SVG is drawn from (`ShelfBarcodeBars`: `kind`, `upc-a` or `ean-13`, a 13-digit code that starts with 0 reporting `upc-a` with its 9 and 9 margins, as the label draws it; `modules`, the symbol's whole width with its light margins, 113; `quietStart` and `quietEnd`, those margins, 9 and 9 or 11 and 7; and `bars`, each `ShelfBarcodeBar` one bar: its start and its width in modules, the start counted from the symbol's start edge, its light margin included; every field is read-only), or `null` where the label draws no bars: a case's 14 digits, or anything `isShelfBarcode` refuses (another length, such as an EAN-8 or a UPC-E, or a wrong check digit). The drawn symbol is `.sw-shelf-label-bars`, stretched to `--sw-shelf-label-bars-width` (1.2 in. on a tag and a roll tag), so one module is that width over `modules`; the foot is `.sw-shelf-label-foot`. `--sw-shelf-label-foot-end` is the room between the foot's end and the paper's edge, the label's own inline padding by default (7pt on a tag and a roll tag, 48pt on a sign); set it on the label, as `--sw-shelf-label-bars-width`, to move only the foot, for example `0pt` to let the bars' white light margin reach into the padding. Give it a unit: a bare `0` makes the foot's `calc` invalid and is silently dropped. The foot measures it from `--sw-shelf-label-padding-inline`, which each size owns; do not set that one. `--sw-shelf-label-bars-width` and `--sw-shelf-label-foot-end` are the two a consumer sets. Set both with a selector more specific than the size's class (`.sw-shelf-label-roll`), such as a class on the label's parent and `> .sw-shelf-label`.

```tsx
const symbol = shelfBarcodeBars('074100012126');
// { kind: 'upc-a', modules: 113, quietStart: 9, quietEnd: 9,
//   bars: [{ start: 9, width: 1 }, { start: 11, width: 1 }, …] }
```

```css
.my-roll-tag > .sw-shelf-label:has(.sw-shelf-label-bars) {
  --sw-shelf-label-bars-width: 1.25in;
  --sw-shelf-label-foot-end: 0pt;
}
```

`LabelSheet` lays labels out on US Letter pages (8.5 × 11 in.) at their real size, named by `aria-label` or `aria-labelledby` (a `group`). `layout` (`labelSheetLayouts`): `tags` (the default), pages of 3 × 8 Letter tags (2.75 × 1.25 in., 1/8 in. in from the sides and 1/2 in. from the top and bottom), dotted cut lines over the grid (an SVG, in the muted colour), each child a `ShelfLabel` at the sheet's size (fragments opened, so `<>{tags}</>` is each tag), across then down, as many pages as they need (`tagsPerSheet`, 24, a page); `signs`, one child a page, each a `ShelfLabel` sign; `test`, the one page a device's first print offers: the cut lines and two rulers (inches along the grid's top edge and down its start edge, a tick every eighth, the inch numbered) and an optional `note` in the bottom margin. `start` (1 to 24, tags only) is the first page's first position, for a sheet whose first tags were used: the positions before it are hatched on screen (a dashed outline in forced colours, which drop the hatch) and blank on paper. On screen the pages stand one under another on a stage that scrolls sideways when narrower than a page, and only then (or while it holds the focus, so a window widened under it never drops the focus) is a tab stop with the focus ring, so keys scroll it. `printOnly` puts a copy at the end of `body` (`sw-label-print`, laid out unseen on screen in a 1 px clipped, hidden box so its labels measure themselves, hidden from assistive technology, in the light theme): while it is mounted, printing the document prints only those pages, the rest of `body` (a `Dialog` included) left off, each page on the named page `sw-label-sheet` set to `@page sw-label-sheet { size: letter; margin: 0 }`, so at Actual size the browser adds no margin and the tags meet their cut lines; other printing keeps the browser's own page. Call `window.print()` from the consumer. Every sheet mounted with `printOnly` prints, each its own copy, in the order they mounted, so mount one at a time unless you mean them all. A product whose `html` or `body` has a fixed height with `overflow: hidden` may clip printing to one page; the generated rules do not change them. A label printed alone (a roll tag, a sign outside a sheet) takes the light theme's ink and paper in print, whatever the screen's theme. Named pages are in Chrome and Edge 85+, Firefox 110+ and current Safari (checked in WebKit 26); a browser without them keeps its own margins, which the test sheet's rulers show. An unknown layout, a `start` outside 1 to 24 or on another layout, a `note` off the test sheet or blank, and labels on the test sheet throw a `RangeError`.

```tsx
<LabelSheet aria-label="Shelf tags" start={4} printOnly>
  {rows.map((row) => <ShelfLabel key={row.id} {...tagOf(row)} />)}
</LabelSheet>
<LabelSheet aria-label="Test sheet" layout="test" note="Each tag measures 2.75 × 1.25 in." printOnly />
<Button onPress={() => window.print()}>Print</Button>
```

`change` is how the value moved, on a line under it: `{ value, direction?, tone?, detail? }` (`StatTileChange`). `value` is the consumer's words with their sign ("+12.4%", "−0.6 pts", "4 → 66 units"); `direction` (`up`, `down` or `flat`, `statTileChangeDirections`) draws a decorative arrow before them; `tone` (`default`, `muted`, `success`, `danger` or `warning`, `statTileChangeTones`) colours the words and the arrow, and the consumer decides which move is good, since up is not always; `muted` is a change with nothing to compare. `detail` is muted words after them ("vs $12,340 last year"). The sign is in the words, so a move never rests on colour or the arrow alone. `secondary` is a second figure under a hairline after the caption, such as a margin under a total: `{ label?, value, change?, caption? }` (`StatTileSecondary`). A tile with either aligns to its top so a row of tiles lines up. `compactBelow="md"` is a phone form: below `md` a tighter tile, the value at the title size, and the caption and every change's `detail` left out (`display: none`, so assistive technology does not read them there either), so put nothing there the tile needs. Blank words, or an unknown direction, tone or breakpoint, throw a `RangeError`.

```tsx
<Grid columns={3} columnsBelow={{ md: 1 }} gap={3}>
  <StatTile
    compactBelow="md"
    label="This week"
    value="1,284"
    caption="Mon to Sun"
    change={{
      direction: 'down',
      tone: 'danger',
      value: '−3.1%',
      detail: 'vs 1,325 a year ago',
    }}
    secondary={{
      value: 'Adults 58.0%',
      change: { direction: 'flat', value: '0.0 pts' },
    }}
  />
</Grid>
```

```tsx
<Card padding={5}>
  <Grid columns={4} columnsBelow={{ md: 2 }} gap={4}>
    {answers.map((answer, index) => (
      <Inline align="stretch" gap={4} key={answer.label}>
        {index > 0 ? (
          // 2 is columnsBelow md: an answer that starts a row there has no hairline.
          <Inline
            align="stretch"
            hideBelow={index % 2 === 0 ? 'md' : undefined}
          >
            <Separator orientation="vertical" decorative />
          </Inline>
        ) : null}
        <StatTile appearance="plain" {...answer} />
      </Inline>
    ))}
  </Grid>
</Card>
```

`ListGroup` is rows in one list with a hairline between each pair, the web twin of react-native's: a `ul` (its list role kept) named by `aria-label` or `aria-labelledby`. `variant="panel"` (the default) is one bordered panel; `plain` draws no panel and no hairline above the first row (the card's edge or heading is above it), only between rows, for rows inside a `Card`. `variant="tiles"` keeps one list (its name, its list items, a screen reader's count of them) and lays its rows out as tiles: each row its own bordered panel on the surface with no hairline between them, in `tileColumns` equal columns (`2`, `3` the default, or `4`; `listTileColumnCounts`, `ListGroupTileColumns`) a spacing step 3 apart from `md` up, one a row below it, such as a strip of new arrivals under its heading. A row's press fill and inset focus ring stay inside its tile, and fill it: tiles on one grid row are as tall as the tallest, and a shorter tile's row stretches to its edges (an `action` stays centred); `truncate` keeps a long title to one line in a narrow tile. With `maxHeight`, tiles scroll as a bounded list does: the grid sits in the same named scroll region (a keyboard stop, its name required), `rows` counts rows of tiles (each the counted row of a title and one detail line, 62 px, inside its two hairlines, the gap between them; one tile a row on a phone), and an edge with more past it fades the tiles into whatever is behind them (a mask over a spacing step 5, no band painted, so it reads on any page colour; none while the region itself has keyboard focus, so its ring is whole, and none in forced colours). Since the count assumes a detail line, title-only `lg` tiles (58 px with their hairlines) show a part of the next row under the fade. `maxHeight={{ rows: 'fit' }}` (a list or tiles) is as many whole rows as the window has room for, so the page fits the window: measured in the browser before paint (the region's top in the page, and everything in flow below it in each box that holds it, up to the document, a box's stretch past its content not counted), and again when the window, the region, its list or a box holding it changes size, it bounds the region to the bottom of the last whole row that fits (`--sw-list-fit-height`), never less than one row, and with room for every row it sets no bound, so the list shows every row without a scroll. The page around it should not itself be longer than the window for other reasons, or the list keeps one row; a list inside its own scrolling pane is not fitted to that pane. Tab moves through the tiles in their reading order, row by row, and the region keeps a spacing-step-5 margin (`scroll-padding-block`) so a focused tile scrolls fully into view, clear of the shade, its ring whole; the margin is clamped to what the region has over one row of tiles, so a region one row tall (`rows: 1`) keeps none: its focused tile is whole, with its ring, but may sit under both fades. There is no virtualisation: every tile is in the DOM. Tiles take no `footer` (they do not add up to a total), and `tileColumns` needs `tiles`; either throws a `RangeError`, as does a count other than 2, 3 or 4. `size="lg"` (opt-in; default `"md"`, `listGroupSizes`, `ListGroupSize`) makes every row of the group at least 56 px tall on every pointer (spacing steps 8 and 2, class `sw-list-group-lg`), its parts centred in the row, a larger press target than the 44 px a pressable row takes on a coarse pointer, such as a grid of names chosen at a shared counter; a row of a title and a detail is taller than that already. A bounded list counts the same rows at either size. An unknown size throws a `RangeError`.

A `ListRow`'s `facts` (one to three `ListRowFact`: `label`, `value`, `tone`, one of the value tones) are a line under its title and value, across the row: three fixed columns whatever the count, so they line up from row to row, each a muted caption label over its value in tabular numerals, the third at the column's end; a pressable row is described by them. A `ListGroup`'s `columns` (two to eight `ListGroupColumn`: `label`, `align` `'end'` by default or `'start'`) draw a header of the labels pinned to the page's top (or to the group's region with `maxHeight`), on the surface, hidden from assistive technology; each `ListRow`'s `cells` (one `ListRowCell` per column: `value`, `tone`) are a line under its title in the same columns, each read after its column's label ("Avg 25.4"). A blank cell is an empty one in its column, hidden from assistive technology. Use them for a table read on a phone, such as an order sheet. A `ListRow`'s `note` (any node, such as words with a consumer glyph, no control) is a line across the row under its title and any facts or cells (`sw-list-row-note`), such as what needs doing; it describes the row (`aria-describedby`), with a pressable row's other lines or, on a row that does not press, alone; an empty note draws nothing. The note is in the row's text, the label size at the body weight (never larger than the title); a `Text` inside it keeps its colour, such as `color="muted"` for a quiet note, and takes the note's size, line height and weight, in compact density too. A row with a note, facts or cells keeps its top line as a row without them has it: the title and detail take the room left, so the `tag` and value stay beside the title however long the detail, and the row's `action` stays on that top line (where `:has()` is supported), centred where an unlined row's would be (its padding round the title and one detail line), the note and the facts under it across the row. A row with both, facts outside one to three, a blank fact label or value, a cell value that is not text, an unknown tone, cells outside a group with columns or not one per column, a column count outside two to eight, and columns with `tiles` throw a `RangeError`.

```tsx
<ListGroup
  aria-labelledby="who"
  variant="tiles"
  size="lg"
  maxHeight={{ rows: 4 }}
>
  {people.map((person) => (
    <ListRow
      key={person.id}
      title={person.name}
      truncate
      accessory="none"
      onPress={() => choose(person)}
    />
  ))}
</ListGroup>
```

Each `ListRow` has a `title` (weight 600, or the body weight with `titleAppearance="plain"`; `tone="danger"` for a row that ends something), an optional muted `detail` line, an optional `value` at its end (weight 600, tabular figures; `valueTone` `success`, `danger`, `muted`, `accent` or `warning`, the warning colour's ink moved halfway to the text colour so it keeps 4.5:1 on the surface in every palette; `valueBadge` draws the value as a `Badge` in that tone instead, such as a status, still read in the row's name, never with `valueTone`; `valueDetail` a muted line under it) and an optional `leading` mark such as a status dot, hidden from assistive technology, so the words say what it means. With `onPress` the whole row is a button, and with `href` a link (`onPress` then takes a plain press for a client router); either adds a chevron, a quiet fill under the pointer and 44 px on a coarse pointer, and the row is named by its title and value and described by its detail lines (`aria-label` replaces the name). `selected` makes a pressable row a choice: a check while true, `aria-pressed` on a button or `aria-current` on a link (on a row with neither `onPress` nor `href` it throws, since nothing could read the state). `accessory="none"` hides the chevron of a row that acts in place; `disabled` blocks presses. A row with neither `onPress` nor `href` only states something. `maxHeight={{ rows }}` bounds the list to that many rows of a title and one detail line (or, with `rows: 'fit'`, to the whole rows the window has room for), the rest scrolling inside its own named region, which shades an edge with more rows past it; a bounded list must be named. `footer` stays pinned under the rows, outside the scroll, such as a `ListRow` with the count and the total (a row there is not a list item). An empty title or value, an unknown variant, tone or badge tone, a `valueDetail`, `valueTone` or `valueBadge` without a value, a value both toned and a badge, or a bad row count throws a `RangeError`.

`PersonPicker` is people to choose from as large tiles, such as the names at a shared sign-in screen: a `ListGroup` of `lg` tiles (three across from `md`, or `tileColumns` 2 or 4, and one a row below it), each a `ListRow` button named by the person's `name` (or its `aria-label`, such as "Ada O., PIN locked", where the name alone is not enough), with an optional `tag` (a `Badge`) before its end and no chevron. `people` is `{ id, name, tag?, 'aria-label'? }[]` in the order to show them; `onChoose(id)` gets the pressed person's id. From `searchFrom` people (13 by default, a whole number from 1) a search `Field` labelled `labels.find` comes first and narrows the tiles to names starting with what was typed, its outer spaces trimmed, compared without capitals or accents (NFD, marks removed); the tiles then scroll inside a region named `labels.list`, `scrollRows` rows at a time: 4 by default (`maxHeight={{ rows: 4 }}`), a whole number from 1, or `'fit'`, as many whole rows as the window has room for (`maxHeight={{ rows: 'fit' }}`), so a sign-in screen's names fill it down to what follows them and scroll only when they do not all fit. With nobody to show, a muted `role="status"` line says `labels.noMatch`; while the search is shown that status is mounted from the start, empty and taking no room, so a screen reader reads its words when they appear (an empty `people` shows the line too). The first tile takes the focus when the picker mounts (`autoFocus`, default true; pass `false` where something else should); narrowing leaves the focus in the field. The same filter is exported as `peopleStartingWith(people, typed)`, with `comparableName`. Blank labels or names, a repeated id and a bad `searchFrom` or `scrollRows` throw a `RangeError`. `tileColumns={2}` sets a handful of names two across, a block and not one thin row; an unknown count throws a `RangeError`.

```tsx
<PersonPicker
  people={people.map((person) => ({
    id: person.id,
    name: person.name,
    ...(person.locked
      ? {
          'aria-label': `${person.name}, PIN locked`,
          tag: (
            <Badge tone="warning" size="sm">
              PIN locked
            </Badge>
          ),
        }
      : {}),
  }))}
  onChoose={choose}
  labels={{
    list: 'Who’s working?',
    find: 'Find your name',
    noMatch: 'No name starts with that.',
  }}
/>
```

`FixtureRow` is one pairing of two sides, such as a game: `home` and `away` (`{ name, mark? }`, the mark a hidden crest beside the name on the centre's side), `center` (a kickoff time, `centerKind="time"`, the default, in a small grey chip, or a score, `"score"`, in bold figures; both tabular), then `meta` (muted, such as the field) and `status` (`{ label, tone }`, a small `Badge`) at the end. The home side ends at the centre and the away side starts from it, mirrored in right-to-left; names wrap. Rows live in a `FixtureGroup` (`{ title, children }`), a caption that names their list (a date and a venue): the list is one grid and each row a subgrid of it, so the centres and ends line up down the run whatever the names (a browser without subgrid, before Chrome 117 or Safari 16, draws each row on its own grid, unaligned). Below `md` the end moves under the sides; `metaHideBelow` (`md` or `lg`) leaves the meta out below it. With `href` the whole row is a link and with `onPress` alone a button (with both, `onPress` takes a plain press on the link for a client router), with a chevron, a hover fill, an inset focus ring and 44 px; `aria-label` names it in your words ("Heron Marsh with Otter Pool, 8:00"), otherwise it is named by what it shows, in order. A blank title, a row outside a group, a side without a name, a blank centre, an unknown `centerKind` or `metaHideBelow`, a bad status, a blank `href`, or an `aria-label` that is blank or on a row with neither `href` nor `onPress` throws a `RangeError`.

```tsx
<FixtureGroup title="Sunday 25 October · North meadow hides">
  <FixtureRow
    home={{ name: 'Heron Marsh', mark: <Crest /> }}
    away={{ name: 'Otter Pool', mark: <Crest /> }}
    center="8:00"
    meta="Hide 1"
    metaHideBelow="md"
    href="/counts/1"
    aria-label="Heron Marsh with Otter Pool, 8:00, Hide 1"
  />
  <FixtureRow
    home={{ name: 'Pine Ridge' }}
    away={{ name: 'Bittern Fen' }}
    center="14–9"
    centerKind="score"
    status={{ label: 'Counted', tone: 'success' }}
  />
</FixtureGroup>
```

`FixtureGroup` `titleHidden` (opt-in, default `false`) keeps `title` as the list's name (`aria-labelledby`) but does not draw the caption: it moves to a visually hidden element (`sw-sr-only`) out of the layout, so the first row starts where the caption would. Use it when the heading above already says what the caption would, such as one result in a sheet titled with the pairing and the day; the title is still required and still must be nonblank.

```tsx
<Text as="h3" variant="title">Heron Marsh vs Otter Pool</Text>
<FixtureGroup title="Heron Marsh vs Otter Pool, Sunday 25 October" titleHidden>
  <FixtureRow home={{ name: 'Heron Marsh' }} away={{ name: 'Otter Pool' }} center="14–9" centerKind="score" />
</FixtureGroup>
```

`FixtureCard` is one pairing as a small vertical scorecard, for a narrow column where `FixtureRow`'s boxes in the row's middle cannot fit. It draws no edge, fill or radius: it sits inside a `Card`, and you separate several with your own divider. It needs no `FixtureGroup`. `home` and `away` (`{ name, note? }`) are stacked, each name in body at weight 500 with its `note` under it in muted caption, and that side's score box at the end, the boxes in one column. Names wrap and never truncate. `score` is `FixtureRow`'s `FixtureScore`, with the same boxes and keys (digits only, selected on focus, Enter calls `onSubmit`, Escape calls `onCancel`, 32 px on a fine pointer, 44 px on a coarse one) and the same polite `error` line, here under the sides; the root is a group named by `score.label`. `meta` (caption size in the muted ink; a coloured `Text` inside it keeps its colour) and `menu` make a top line, drawn only with one of them; `actions` is a wrapping row under the sides and `detail` is under the actions with no type of its own, so give it a `Text`. A blank name or score label throws a `RangeError`.

```tsx
<Card padding={4}>
  <Stack gap={3}>
    <FixtureCard
      meta="Sun, Oct 18"
      menu={
        <ActionMenu
          label="More for Heron Marsh v Otter Pool"
          items={items}
          trigger={<Dots />}
          triggerAppearance="icon"
        />
      }
      home={{ name: 'Heron Marsh', note: 'North hide' }}
      away={{ name: 'Otter Pool' }}
      score={{
        label: 'Count, Heron Marsh v Otter Pool',
        home: { value: tally.home, label: 'Heron Marsh count' },
        away: { value: tally.away, label: 'Otter Pool count' },
        onChange: change,
        onSubmit: record,
        onCancel: reset,
      }}
      actions={
        <Button size="sm" variant="neutral" onPress={record}>
          Record
        </Button>
      }
    />
    <Separator decorative />
    {/* the next FixtureCard */}
  </Stack>
</Card>
```

Muted words on a row's quiet fill: a pressable `FixtureRow` (and a detail under one with an `action` or `select`, which the fill spans), a pressable `ListRow` (hovered or pressed) and a `TableRow pressable` (hovered, pressed or with its action focused) show the quiet grey fill, on which the muted colour falls under 4.5:1 in most palettes (4.14:1 in `ink` light, 3.47:1 in `harvest` dark). While the fill shows, the parts on it read the muted token as the text colour, which keeps 4.5:1 there in every palette and scheme: the details, the meta, a muted `TableCell`, the chevron, and a consumer's `Text color="muted"` inside the row, with no prop and no change at rest. Toned words (a value's or a cell's success, danger or accent, a danger title, a Badge) keep their tone. Forced colours replace both colours and outline the hovered row in `Highlight`, as before.

`FixtureRow` `flag` (opt-in, `FixtureFlag`: `{ label, tone? }`) marks an issue at the row's start, such as a clash: a round mark a space-4 across with a "!", in the tone's tint and ink (`warning`, amber, the default, for something that needs the person; `danger`, red), its edge keeping 3:1 on the surface in every palette and the text colour in forced colors. The mark is `aria-hidden` with `label` as its `title` tooltip, and `label` is read first in the row from a visually hidden span ("Can't-play clash Heron Marsh 8:00 Otter Pool"); with `aria-label` it is put before your words with a comma ("Can't-play clash, Heron Marsh vs Otter Pool, 8:00"), so do not repeat it there. From `md` the mark sits on the first line at the row's start, the home side kept clear of it; below `md` it leads the second line, before the details, so it never squeezes the home name. A row with nothing on that line below `md` (no `status`, and no `meta` or one hidden below `md` by `metaHideBelow`) keeps the mark inline on its first line instead, as from `md` (class `sw-fixture-row-flag-inline`), rather than gaining a line that holds only the flag. A blank `label` or an unknown `tone` throws a `RangeError`. `action` (opt-in) is a control after the row, such as a small neutral `Button` ("Move", named in your words: `aria-label="Move Heron Marsh vs Otter Pool"`): it is the row's sibling in its list item, outside a link or button row's press area and after it in the Tab order, a press on it never opens the row, and it stays centred on the row's height in the run's last column at every width (from `md` the row's one line, below `md` both lines), so every row's action lines up. Where `:has` is supported the hover fill spans the row and its action. An empty slot draws nothing. The run has a column for it at the end, and one for `select` at the start (`sw-fixture-list` is `auto minmax(0, 1fr) auto minmax(0, 1fr) auto auto auto`, six below `md`); a row spans every column but those two (`grid-column: 2 / -2`), and an `auto` column no row uses takes no space. New classes `sw-fixture-row-flagged`, `sw-fixture-flag`, `sw-fixture-flag-mark`, `sw-fixture-flag-warning`, `sw-fixture-flag-danger`, `sw-fixture-item-action` and `sw-fixture-action`.

```tsx
// move is your own handler, such as opening a Move dialog.
<FixtureRow
  home={{ name: 'Heron Marsh' }}
  away={{ name: 'Pine Ridge' }}
  center="8:00"
  meta="Hide 1"
  flag={{ label: 'Tide clash' }}
  action={
    <Button
      aria-label="Move Heron Marsh vs Pine Ridge"
      onPress={move}
      size="sm"
      variant="neutral"
    >
      Move
    </Button>
  }
/>
```

`FixtureRow` `select` (opt-in, `FixtureSelect`: `{ label, checked, onCheckedChange, disabled? }`) is a leading checkbox that chooses the row, such as games picked to postpone. It is a `Checkbox` with its `label` visually hidden ("Select Heron Marsh vs Pine Ridge"; name it by the words the row shows), the row's sibling in its list item before the row: outside a link or button row's press area, before it in the Tab order, and a press on it (or Space) calls `onCheckedChange` and never opens the row. The box is the standard 24 px `Checkbox` box, its own target on a fine pointer and 44 × 44 px on a coarse one (the row's start padding dropped there, as the target pads the box); it is centred on the row's height in the run's first column at every width, so the boxes line up down the run. `disabled` keeps it shown and unchanged. It works with `flag` (the box comes first, then the mark), `action`, `href` and `onPress`, and the hover fill spans the whole item where `:has` is supported. The run's columns are shared, so on a phone a select, side marks, a chevron and an action in one run leave the names little room: leave the marks out or hide `meta` there. A `select` without a nonempty `label`, a boolean `checked` or an `onCheckedChange` throws a `RangeError`. New type `FixtureSelect`; new classes `sw-fixture-item-select`, `sw-fixture-select` and `sw-fixture-row-flag-inline`.

```tsx
// chosen, choose and pickTime are your own state and handlers.
<FixtureRow
  home={{ name: 'Heron Marsh' }}
  away={{ name: 'Pine Ridge' }}
  center="8:00"
  select={{
    label: 'Select Heron Marsh vs Pine Ridge',
    checked: chosen.has('g1'),
    onCheckedChange: (checked) => choose('g1', checked),
  }}
  action={
    <Button
      aria-label="Pick a time for Heron Marsh vs Pine Ridge"
      onPress={pickTime}
      size="sm"
      variant="neutral"
    >
      Pick a time
    </Button>
  }
/>
```

`FixtureRow` `score` (opt-in, `FixtureScore`) puts two score boxes between the sides in place of `center`, for typing a result: `{ label, home, away, onChange(side, value), onSubmit(), onCancel?(), disabled?, error? }`, each box a `FixtureScoreBox` `{ value, label, ref?, invalid? }`. The boxes sit in a `role="group"` named by `label` ("Score, Heron Marsh v Otter Pool"), each a text input named by its own `label` (the side's name), home first, with a hidden en dash between them; none of those words is drawn, so name them in the consumer's language. Each box is `inputmode="numeric"`, `pattern="[0-9]*"`, `maxLength` 2 and `autocomplete="off"`; typed or pasted non-digits are dropped before `onChange` is called with the side (`'home'` or `'away'`) and the box's digits, and a change that keeps the same digits is not reported. Focus selects a box's text, so a typed score replaces it. Enter in either box calls `onSubmit` (not while an IME composition is open) and Escape calls `onCancel`, which should put the boxes back, such as to the saved score (Escape is prevented then, so an enclosing `Dialog` stays open; without `onCancel` it is left alone). `disabled` shows both boxes locked, with the canvas's disabled look. `error` ("Type both scores.") is said under the row in a polite live region in caption type and the danger ink, from the home side's start; it describes both boxes (`aria-describedby`) and marks them `aria-invalid` with a danger edge (`Mark` in forced colors), and a box's `invalid` (`true` or `false`) overrides that for the box, so a filled box can stay unmarked; an empty `error` shows nothing. `ref` reaches a box's input, such as to focus the home box of the row a link opened or the next game's after a save. The boxes are squares the sm control height (32 px) on a fine pointer, so the row keeps its 44 px height, and the 44 px touch target on a coarse one; below `md` their margin is a space-2 step. A row with `score` is never a link or a button (its boxes are their own controls), and it works with `flag`, `select`, `action`, `meta`, `status` and `detail`; the Tab order is the select, the home box, the away box, anything in `detail`, then the action. On a touch screen the numeric keypad may have no Return key (iOS), so give touch users a visible action, such as a small neutral "Record score" `Button` in `action`. With neither `center` nor `score`, with both, with `centerKind` beside `score`, with `href` or `onPress` beside `score`, or with a score lacking a nonempty `label`, boxes with a string `value` and a nonempty `label`, an `onChange` or an `onSubmit` (or with an `onCancel` that is not a function or an `error` that is not a string), it throws a `RangeError`. `center` is optional when `score` is given. New types `FixtureScore`, `FixtureScoreBox`, `FixtureScoreSide`; new classes `sw-fixture-score`, `sw-fixture-score-box`, `sw-fixture-score-dash`, `sw-fixture-score-error`.

`FixtureRow` `detail` (opt-in, `ReactNode`) is a full-width part under the row, such as a reason field while an official score is changed: in the row's list item after the row (and after a score's message), outside a link or button row's press area, and before the action in the Tab order (so a reason field comes before a Record button), spanning the run's columns from the home side's start (after a `select`'s box) to the action's end, with the row's inline padding and a space-2 step below. An empty slot draws nothing. New classes `sw-fixture-item-below` (an item with a score or a detail) and `sw-fixture-detail`.

```tsx
// tally, missing, change, record, reset, reason, setReason and homeBox are your own.
<FixtureRow
  home={{ name: 'Heron Marsh' }}
  away={{ name: 'Otter Pool' }}
  score={{
    label: 'Score, Heron Marsh v Otter Pool',
    home: { value: tally.home, label: 'Heron Marsh', ref: homeBox },
    away: { value: tally.away, label: 'Otter Pool' },
    onChange: change,
    onSubmit: record,
    onCancel: reset,
    error: missing ? 'Type both scores.' : undefined,
  }}
  meta="Changing the official 0–0"
  action={
    <Button
      aria-label="Record Heron Marsh vs Otter Pool"
      onPress={record}
      size="sm"
      variant="neutral"
    >
      Record score
    </Button>
  }
  detail={
    <Field label="Reason" labelVisuallyHidden>
      <input
        onChange={(event) => setReason(event.currentTarget.value)}
        placeholder="Why?"
        value={reason}
      />
    </Field>
  }
/>
```

`ScheduleGrid` is items in a grid of rows (such as times) by columns (such as places), moved between cells. Props: `label` (the grid's name), `columns` and `rows` (`{ id, label }[]`, in order), `rowsLabel` (opt-in, the header over the rows' labels, "Time"; without it that corner is blank and `aria-hidden`), `items` (`{ id, columnId, rowId, label, content }[]`: `label` is the item's name in words, `content` what its card draws; hold no controls in it), `disabledCells` (opt-in, `{ columnId, rowId, reason }[]`: never a target, drawn on the quiet fill with the reason), `canDrop` (opt-in, `(itemId, target) => true | { reason }`, where `target` is `{ kind: 'move', columnId, rowId }` for an empty cell or `{ kind: 'swap', itemId, columnId, rowId }` for another item; omitted, every target is allowed), `onMove(itemId, { columnId, rowId })`, `onSwap(itemId, otherItemId)`, `disabled` (opt-in: nothing can be picked up; the cells still take focus) and `labels` (`Partial<ScheduleGridLabels>`, an `undefined` entry keeping the default; `defaultScheduleGridLabels` holds the English words: `open`, `movingFrom`, `releaseToMove`, `releaseToSwap`, `instructions`, and the announcements `pickedUp(item, mode)`, `moved(item, row, column)`, `swapped(item, other)`, `cancelled(item)`). The grid holds no rules: `canDrop` decides every target and is asked for every cell while an item is carried (keep it cheap), and the grid moves nothing itself: `onMove` and `onSwap` report, and you update `items`. It is a `table` with `role="grid"` named by `label` and described by `labels.instructions` (visually hidden), its column and row headers `th`, and each cell a `gridcell` named by what it holds (the item's `label`, `labels.open` or a disabled cell's reason) and, while an item is carried, what it would do (", Moving from here", ", Release to move here", ", Release to swap", or ", " and the blocked reason); the drawing inside a cell (the card, its words and captions) is `aria-hidden`, so the name is read once. Cells with the same contents share a name, as the headers tell them apart for assistive technology: in a test, find one by its row (`within(getByRole('row', { name: /^10:30/ })).getAllByRole('gridcell')[1]`). The grid is one Tab stop with roving focus: the arrows move by a cell (the horizontal ones swapped in right-to-left), Home and End go to the row's ends and with Control (or ⌘) to the grid's first and last cells. On an item, M or Space picks it up; while carried, the arrows choose the target (the focused cell shows the accent ring and its caption), Enter or Space drops it there and Escape cancels and puts focus back on the item. A mouse drags (a press that moves 4 px; a pen too, where the browser does not pan the page under it): the cell under the pointer is the one hover target, and the release drops it; outside the grid it cancels. Touch never drags, so a finger still scrolls the page: a tap on an item picks it up and a tap on a cell drops it; a tap on its own cell, or a press anywhere outside the grid, cancels. A mouse may use the same press-then-press path (WCAG 2.5.7). Dropping on an empty allowed cell calls `onMove`, on another allowed item `onSwap`, on its own cell cancels; a blocked or disabled target is refused with its reason announced (a key or tap carry keeps the item to try elsewhere, a drag ends). Each step (picked up, moved, swapped, cancelled, refused) is said in a polite `role="status"` live region inside the grid, a repeat said again. `pickedUp` is given how the item was picked up as its second argument (`ScheduleGridCarryMode`: `'keyboard'`, `'tap'` for a press then a press, or `'drag'`), and the default words fit it ("Choose a cell with the arrow keys…" only for keys; "Press a cell to drop it there, or press outside the grid to cancel." for a tap; "Release it on a cell to drop it there." for a drag); a one-argument function still works. A carry by keys or taps is also cancelled (and announced) when focus leaves the grid, such as a Tab past it, but not when the window itself loses focus; a press on a row or column header keeps focus where it was, so it never cancels a carry. A drag's release always ends it, even one that arrives before the pick-up has rendered: it drops on the cell under it, or cancels outside the grid. While an item is carried its own cell takes a dashed edge and "Moving from here", every cell `canDrop` blocks shows its reason in the warning ink with a warning edge (an open one on the warning tint), the target has the accent ring (an open one on the accent tint), and disabled cells keep their grey look; only open cells are filled, so an item's card stays on the surface its words were made for. Columns share the width equally, each at least the `md` table column (8rem), the rows' labels the `sm` one; when they do not fit, the grid scrolls sideways inside its own box, never the page. Cells are at least 44 px plus a space-3 high. Forced colors keep every edge (a blocked one dotted) and draw rings in Highlight. Classes `sw-schedule-grid*` (see the catalog). A blank `label`, `rowsLabel` or word in `labels`, a message in `labels` that is not a function, no columns or rows, a blank or repeated id or label, an item or disabled cell outside the grid, two items in one cell, a cell disabled twice, a disabled cell that holds an item or has no reason, or a `canDrop` reason that is blank throws a `RangeError`.

```tsx
// TalkCard, napping, move and swap are your own component and functions.
<ScheduleGrid
  label="Sunday talks by habitat"
  columns={[
    { id: 'otter', label: 'Otter Pool' },
    { id: 'heron', label: 'Heron Marsh' },
  ]}
  rows={[
    { id: '9', label: '9:00' },
    { id: '10', label: '10:30' },
  ]}
  rowsLabel="Time"
  items={[
    {
      id: 'otters',
      columnId: 'otter',
      rowId: '10',
      label: 'Otter feeding',
      content: <TalkCard />,
    },
  ]}
  disabledCells={[
    { columnId: 'heron', rowId: '10', reason: 'Closed for mowing' },
  ]}
  canDrop={(itemId, target) =>
    napping(itemId, target) ? { reason: 'Otters nap before 10:30' } : true
  }
  onMove={(itemId, slot) => move(itemId, slot)}
  onSwap={(itemId, otherId) => swap(itemId, otherId)}
/>
```

`DateToggleCalendar` is month grids where each day that can be toggled is a toggle button, such as the days off in a season. Props: `label` (names its `group`), `min` and `max` (`YYYY-MM-DD`: the first and last day that can be toggled; the months shown run from `min`'s month to `max`'s, at most 24), `value` (the days on, `YYYY-MM-DD`, in any order) and `onChange` (the days on after a press, sorted and without repeats, holding only days that can be toggled: a `value` entry outside `min`–`max` or on a day `isDateDisabled` refuses is not drawn and is dropped from the next `onChange`, so keep such days elsewhere if you need them), `isDateDisabled` (opt-in, `(date) => boolean`, days between the bounds that cannot be toggled, such as days with no games), `toggledLabel` (opt-in, words read after a day that is on, "day off"), `locale` (a BCP 47 tag; by default the nearest `lang`, then en-US), `weekStartsOn` (0 Sunday, the default, or 1 Monday) and `disabled` (opt-in: the days keep focus, `aria-disabled`, and presses change nothing). Each month is a `grid` named by its title ("April 2027") with weekday column headers; a day that can be toggled is a `button` with `aria-pressed`, named by its full date ("Sunday, April 4, 2027", then ", day off" while on); a day outside the bounds or disabled is its muted number in a `gridcell` that is `aria-disabled` and named by its date, not a control; neighbouring months' days are blank. The whole calendar is one Tab stop: the first day on, else the first day that can be toggled, then wherever focus last was. The arrows move between days that can be toggled, skipping the rest: left and right to the previous or next one (swapped in right-to-left), up and down by weeks to the nearest one on the same weekday; Home and End go to the month's first and last, PageUp and PageDown to the first of the nearest earlier or later month that has one; a key at an edge does nothing and keeps the page still. Space and Enter toggle (the native button). A day is DateField's 44 px round square: a day that is on takes the accent fill and onAccent figures at weight 600 (Highlight in forced colors), hover the quiet fill on a day that is off. The months sit side by side in as many columns as fit, each seven days wide, and stack on a phone. Classes `sw-date-toggle*`. A blank `label` or `toggledLabel`, a bound or value that is not a `YYYY-MM-DD` date, `min` after `max`, more than 24 months, or an unknown `weekStartsOn` throws a `RangeError`.

```tsx
// surveyDays (a Set of YYYY-MM-DD days that can be toggled), daysOff and setDaysOff are your own.
<DateToggleCalendar
  label="Survey days off"
  min="2027-03-28"
  max="2027-06-27"
  isDateDisabled={(date) => !surveyDays.has(date)}
  toggledLabel="day off"
  value={daysOff}
  onChange={setDaysOff}
/>
```

A row can also carry three trailing parts. `unread` marks it new for the person, such as a document they have not opened: an accent dot after the title's last word (drawn as a border, so forced colors keep it in the text color), hidden from assistive technology, and `unreadLabel` (required while `unread`, such as "New") is read after the title, in a pressable row's name ("Heron calls New"). `tag` is a short status before the row's end, such as a `Badge` ("Only in English"), centred on the row and never wrapped; a pressable row is described by it after its detail lines. `action` is a control after the row and outside its press area, such as an `ActionMenu` of the row's own commands named by the consumer ("More for Heron calls"): it is the row's sibling in the list item, centred on the row, after it in the Tab order, and a press on it never opens the row; it keeps the row's end inset (a space-4 in a panel or outside a ListGroup, none in a plain list), and where `:has` is supported the hover fill spans the row and its control. An empty slot (`undefined`, `null`, `false` or `''`, as conditional JSX gives) draws nothing, for `leading` too. Pair `action` with `accessory="none"` when the row's own chevron would sit beside it. An unread row without `unreadLabel`, or a blank one, throws a `RangeError`. An `aria-label` replaces the whole name, unread words included.

`truncate` (opt-in) keeps a row's title and its detail line to one line each, cut with "…" where they do not fit, for a long list read at a glance such as a shelf of documents. The title's words sit in their own box, so the unread dot follows the cut words and is never hidden; the whole words stay in the row's name and description and in a `title` tooltip on the words and the detail. The value, its detail, the tag and the action keep their words whole. A tooltip needs a pointer, so on a touch screen or from the keyboard the cut words are whole only in what the row opens and in what assistive technology reads; keep `truncate` for rows that open their whole content, or whose words a person does not need in full to choose.

`titleLang` (opt-in) is the title's language, a BCP 47 tag such as `es`, when it is not the page's, such as a document's Spanish title in a list on an English page (WCAG 3.1.2, Language of Parts). It sets `lang` on the title's box, which holds the title's words and the wordless unread dot, so a screen reader speaks the title in that language and the browser hyphenates and shapes it as such; the detail, the value and its detail, the tag, the unread words and the action stay in the page's language (give a tag its own `lang` inside it if it needs one). A pressable row's name and description are unchanged: the title is still read first. It works with `truncate` (the words box sits inside the marked title) and on every kind of row. A blank `titleLang` throws a `RangeError`.

```tsx
<ListRow
  leading={
    <GlyphTile hue="orange">
      <Feather />
    </GlyphTile>
  }
  title={guide.title}
  detail={guide.detail}
  href={guide.href}
  onPress={() => router.push(guide.href)}
  unread={guide.isNew}
  unreadLabel="New"
  tag={guide.onlyOne ? <Badge>Only in English</Badge> : undefined}
  accessory="none"
  action={
    <ActionMenu
      label={`More for ${guide.title}`}
      trigger={<Ellipsis />}
      align="end"
      items={items}
    />
  }
/>
```

```tsx
<Card padding={4}>
  <Text as="h3" id="look" variant="label">
    Worth a look
  </Text>
  <ListGroup aria-labelledby="look" variant="plain">
    <ListRow
      leading={<Circle size={8} fill="currentColor" />}
      title="Wed, Oct 7 · North marsh counted 6 fewer herons"
      detail="Recounted Sat, Oct 10 by Field team A"
      href="/nights/2026-10-07"
      onPress={() => router.push('/nights/2026-10-07')}
    />
  </ListGroup>
</Card>

<ListGroup
  aria-label="Night counts"
  maxHeight={{ rows: 5 }}
  footer={<ListRow title="8 nights" value="+0" />}
>
  {nights.map((night) => (
    <ListRow
      key={night.id}
      title={night.name}
      detail={night.detail}
      value={night.change}
      valueTone={night.tone}
      onPress={() => openNight(night)}
    />
  ))}
</ListGroup>
```

`Card` defaults to `glass`; `outlined` and `elevated` are solid surfaces, and `filled` is a quiet `--sw-color-subtle` fill with no border for plain information apart from pressable rows.

`--sw-color-accentSubtle` is the accent tint from `@scalewing/tokens`: a quiet fill behind accent text or glyphs that keeps 4.5:1. The stylesheet and every palette file set it, and a palette that moves the accent or surface retints it.

`--sw-control-radius` is the one corner every field takes (a text input, a search, a Select, a MultiSelect, a DateField and its calendar entry, a PeriodPicker): the small radius (`--sw-radius-sm`, 8 px) in both schemes. A field is a rounded rectangle, a choice a pill, a container a card; a consumer drawing its own field frame reads this variable rather than a step of the radius scale.

`Text` steps `figureLg`, `figure`, `hero`, `display`, `headline`, `heading` and `lead` down to the compact token sizes below the `md` breakpoint; consumers do not size type per viewport. `figure` (64 px) and `figureLg` (128 px), paragraphs in tabular figures, are a screen's key number, such as a total or the change due; use one `figureLg` on a screen. `hero` (an `h1`), `headline` (an `h2`) and `lead` (a `p`) are a public page's sizes: its one opening title, its section titles and the sentence under them; an app's screens keep `display` and `heading`. `opening` (an `h1`, 46 px) is a phone app's one opening title; it is already a phone's size, so it does not step down.

`sw-container-reading` centres a column at the reading width (`--sw-reading-max`, 46rem, `Article`'s), as `sw-container` centres a page's column at the container width (72rem): `width: 100%`, the max width and auto inline margins, full width below it. Use it for a form or text that reads better narrower than the page, such as an open form of one column. As with `sw-container`, the width is the content box's, so put padding or a border on a child.

`sw-container-form` is the same at the form width (`--sw-form-max`, 26.25rem, 420 px), the narrowest: for a short form on its own, such as a sign-in or set-up card, so its fields don't stretch across a wide window. Put the card inside it: `<Box className="sw-container-form"><Card>…</Card></Box>`. `MessageCard` sits at this width by default.

`sw-font-mono` sets an element, or a native text control such as the `textarea` in a `Field`, in the platform's monospace face (`ui-monospace, monospace`, the generic names only) at the size it already has, for words read as typed code or marks, such as a Markdown source being written. It outranks the canvas's text control rules.

`Text` has no margin of its own. Its default `p` and `h1`–`h4` elements drop the browser's block margins, so the `gap` of the `Stack` or `Inline` around it alone sets the spacing; put more space in that `gap`, not in a margin. The reset has zero specificity (`:where(.sw-text-*)`), so an authored margin, such as `sw-sr-only` or a consumer class, still applies.

`Text` takes an optional `align` (`start`, `center`, `end`) mapped to generated `sw-text-align-*` classes, for a heading that must stay centered when it wraps.

`Text` `font="mono"` (default `"sans"`; `textFonts`, `TextFont`) sets the words in the platform's monospace face through the generated `sw-font-mono` class (`ui-monospace, monospace`, the generic names only, so each platform draws its own), keeping the variant's size, weight, letter spacing and `color`, for a code read or typed character by character, such as a join code: `<Text variant="headline" font="mono">R8M 3TW</Text>`. The face is fixed-width, so figures and letters line up; the text stays selectable. An unknown font throws a `RangeError`.

`Grid` places children in one to four (or six) equal-width columns with a token `gap` step. `columnsBelow={{ md: 2 }}` drops to fewer columns below the `md` breakpoint so tiles and stat cards stay readable on a phone. It accepts every `Box` prop.

`fit` (`narrow` 15rem, `medium` 16.25rem, `wide` 18.75rem) fits the columns to the grid's width instead of a fixed count: as many columns as fit at that minimum, sharing the row, and one column when the grid is narrower than it, so a row of cards reflows on a tablet and stacks on a phone with no breakpoint. A fitted grid takes no `columns` or `columnsBelow` (either throws a `RangeError`, as an unknown `fit` does); keep `columnSpan` for fixed-column grids. `gridFits` lists the names.

```tsx
<Grid fit="narrow" gap={4}>
  {habitats.map((habitat) => (
    <Card key={habitat.id}>…</Card>
  ))}
</Grid>
```

Every `Box`-based component (`Box`, `Stack`, `Inline`, `Card`, `Grid`, …) takes `columnSpan` (1, 2, 3, 4 or 6) to cover several columns of the `Grid` it sits in directly, through the generated `sw-grid-span-*` classes. A span is capped at the columns the grid has at the current width, so it never adds an implicit column, and `columnsBelow` still decides the phone layout. A form about twice the width of a side panel, stacking below `md`:

```tsx
<Grid columns={3} columnsBelow={{ md: 1 }} gap={4}>
  <Stack columnSpan={2} gap={4}>
    {form}
  </Stack>
  <Card variant="outlined">{panel}</Card>
</Grid>
```

Values outside the catalog throw a `RangeError`. There is no per-breakpoint span and no arbitrary column template.

Every `Box`-based component also takes `shrink`. `shrink={false}` (opt-in, the generated `sw-no-shrink`, `flex-shrink: 0`) keeps the box at its natural size along its parent's main axis when the parent is a flex container short of room (its width in an `Inline` row, its height in a `Stack` column): it gives up none of it and its siblings give way instead, such as a header's actions (a `Button` and an account `ActionMenu` in their own `Inline`) beside navigation that wraps. An `Inline` or `Stack` otherwise shrinks below its content (`min-width: 0`), so the controls in it would be squeezed or spill out of it. The box can then be larger than its parent, so keep it for content that fits at the widths you support. `shrink` left out or `true` changes nothing.

`Grid` `align` (`start`, `center`, `end`, `stretch`) sets where each child sits in the height of its row, with the same generated `sw-align-*` classes as `Stack` and `Inline`. Unset, children stretch. `align="end"` keeps a row of fields level when one label wraps:

`Grid` `rail` (`md` or `lg`, `gridRails`) is a main column beside a side rail from that breakpoint, the main column first and taking the free space, the two stacked below it. `railWidth` (`gridRailWidths`; needs `rail`) is `fixed` (the default), the 20rem rail, or `wide`, two fifths of the grid beside three (a 3:2 split) for a rail that holds a form or a table of its own. Two fifths of a tablet is too narrow for that, so pair `wide` with `rail="lg"`: between 48rem and 64rem the two stack. A rail grid takes no `columns`, `columnsBelow` or `fit`, and a child's `columnSpan` is ignored.

```tsx
<Grid align="end" columns={2} gap={3}>
  <Field label="Nest height above the waterline">{heightInput}</Field>
  <Field label="Eggs">{eggsInput}</Field>
</Grid>
```

`DenominationGrid` shows integer counts per unit across a fixed set of columns. The `strip` layout is a captioned table: each row has a toned label with an icon slot, muted zero cells, optional signed deltas toned by sign, and an optional consumer-formatted `total` that shows under the label on a phone. Pass `totalLabel` (for example "Total") to name the total column: it renders a `th scope="col"` shown over the totals from `md` up and visually hidden below it, and without it the corner stays an empty cell as before (either way the column takes no width on a phone). `labelWidth` (`xs` to `xl`, the `Table` column sizes) lines a strip's columns up with every other strip of the same columns in a container of the same width, such as the cards of a feed: the row labels take that width and the count columns share the rest of the region equally, so no content moves a column. `labelAppearance="plain"` (default `"tone"`) sets every row label in the text color at label weight with no tone stripe, in both layouts, for a grid whose rows need no color to tell apart; a row's `tone` still colors its total, and an unknown value throws. Three more grid-level options match a framed count sheet, each off by default: `frame="table"` (default `"none"`) draws a strip as a framed table, its scroll region a surface inside a border hairline at the `sm` radius, the heading row on the subtle fill, a rule between columns, the counts at label size centred under their heads and the cells padded a space-3 step across (the tiles layout has no frame and ignores it); `totalEmphasis="strong"` (default `"default"`) sets the row totals in bold label type, a neutral row's in the text color and a toned row's in its tone, under the label on a phone too; and `cellToneAppearance="pill"` (default `"text"`) sets a `cellTones` count of a strip's read-only row on a rounded tint of its tone in the tone's ink (the `Notice` fill and words, 4.5:1 on the tint except where a palette's own `danger` is already under 4.5:1, harvest and mocha dark), outlined in forced colors; entry counts and tiles keep their tone border. A strip row's `valueRow` (`{ label, cells }`, opt-in) adds a line right under it that gives each column's value, such as the money its count adds up to: its own table row on the subtle fill, `label` (such as "Value") in the label column (named with the row's label, "Counted Value", for table navigation), each of `cells` (one consumer-formatted string or `null` per column; `null` or `''` leaves it blank) centred under its count at label size in tabular figures, and the row's `total` moved onto it (bold with `totalEmphasis="strong"`, under the line's name on a phone); the counts' own total cell stays empty. It keeps the row's tone and `disabled` (a disabled line fades its values). Each entry count with a value is described by it (`aria-describedby`, before an error), and the value is no tab stop. The grid still does no arithmetic. A `valueRow` in the tiles layout, a blank label, or cells that are not one string or `null` per column throw a `RangeError`. With `zeroLabel=""` a toned zero or empty count shows nothing in either appearance, so tone only counts that are there. An unknown value of any of them throws a `RangeError`. `zeroLabel` (default `"—"`) is what a zero or empty read-only count shows; an empty string leaves those counts blank, so only the counts that are there stand out (it suits the strip, where the column header names each blank cell, better than tiles, where a blank tile is only its column's name), and a `zeroLabel` that is not a string throws. On a phone the total cell stays in the table, visually hidden, so a screen reader still reads each total in its row; the copy under the label is `aria-hidden`. A strip wider than its container scrolls sideways inside its own keyboard-focusable region, named after `label`, with the row labels pinned at the start and the same edge shade as `Table` while counts are scrolled out of view (the start shade is cast from the pinned labels' edge, since they cover the region's own); the page never scrolls sideways. The `tiles` layout stacks the column label, the count, and an optional `subtotal` string per column. Each tiles row shows its label line (icon, label and `total`) when the grid has several rows, or when a lone row has an icon or a `total`; a lone plain row is named by the grid's `label` alone. Every row is a region named by its `label`, except a lone plain row whose `label` is the grid's own: it has no name of its own, so assistive technology hears the grid's group once rather than a region repeating it. `rowRole="group"` (default `"region"`) keeps every named row's name but makes it a `group` instead of a landmark region, for a page with many grids (one per order card, say) whose rows would otherwise fill the landmark list; the strip ignores it, since its rows are table rows, and an unknown `rowRole` throws a `RangeError` in either layout. A row's icon and its label words stay on one line in both layouts (`sw-denomination-label-line`): a long label wraps its words beside the icon, never under it, and on a phone the strip's total goes on its own line under them. A row's `cellTones` (one Badge tone or `null` per column) tones a single count in place: the count is set in the tone over its signed or zero look, and in the tiles layout its tile's border takes the tone too, so a short bill turns red without leaving its row; `neutral` or `null` leaves a count as it is, a row's `tone` still colors only its label, and a `cellTones` that is not one known tone or `null` per column throws. The tone never says why on its own; put that in words beside the grid. Every negative count, signed or not and in either layout, is written with the typographic minus ("−1"), never a hyphen. The primitive does no arithmetic and no currency formatting; tones reuse the Badge vocabulary. Invalid columns, rows, or cells throw.

`DenominationGrid` board options, all opt-in.

- A row's `negativeAppearance="plain"` (`denominationNegativeAppearances`, default `"danger"`) sets its negative counts in the text colour with their minus. Use it for counts that go out by design, such as bills paid out: going out is not an error, so never red. `"danger"` stays for a shortage.
- `transposeBelow="md"` (or `"lg"`; `denominationTransposeBreakpoints`; the strip layout only) draws the strip transposed below that width, for a phone. Each denomination is a row (its label and caption, pinned while the columns scroll), each grid row a column (its label over its counts, entry steppers or value line), and the totals a last row named by `totalLabel`. Names, entry, cell tones, the zero label and quiet and disabled rows are the strip's; a disabled row says so on its column heads. It reads the width with the breakpoint's media query, so a server render draws the strip, and crossing the breakpoint (turning a phone) remounts the grid, so a count being typed loses focus.
- `pinEnd` (opt-in; needs `transposeBelow`, a `TypeError` otherwise) keeps the transposed grid's last column in view at the inline end while the columns between scroll: the last grid row's value line with its total (or, without one, its counts and total), on the glass fill with the end shade before it while there is more to scroll, so a phone always sees each denomination's worth and the total, as a long table keeps its total pinned. It changes nothing while the strip is not transposed. New classes `sw-denomination-scroll-pin-end`, `sw-denomination-transposed-end`.
- `countDigits` (3 to 6, entry rows only) keeps that many digits' room in every entry count before the strip scrolls, such as 4 for counts in the thousands in seven columns. The default room is 3.
- An unknown appearance or breakpoint, `transposeBelow` on tiles, or a `countDigits` out of range or without entry rows throws a `RangeError`.

```tsx
<DenominationGrid
  label="Bird rings"
  columns={ringColumns}
  countDigits={4}
  transposeBelow="md"
  totalLabel="Total"
  rows={[
    { id: 'kept', label: 'Keep on hand', cells: kept, entry, valueRow },
    {
      id: 'given',
      label: 'Given out',
      cells: given,
      signed: true,
      negativeAppearance: 'plain',
    },
  ]}
/>
```

A strip row with `entry` makes its counts editable: each column holds a `Stepper` (`width="full"`, its label hidden and named by the row label and the column's label and caption as its header reads, such as "Received $20" or "Counted $1 × 100") whose count is the row's `cells` entry (`null` is an empty box). `entry.onChange(columnKey, value)` reports a change; `entry.decrementLabel` and `entry.incrementLabel` name the buttons; `entry.max` caps each column (`null` for none), `entry.errors` puts a message under a column's count (`null` for none), and `entry.placeholder` fills an empty box. `entry.limitAppearance` is the Steppers' `limitAppearance`: `"plain"` keeps − at 0 (and + at a cap) unfaded. The minimum is 0. The grid still does no arithmetic, so recompute the row's `total` in `onChange`. A strip with an entry row centres its heads and read-only counts over the steppers, and each count keeps spacing step 8 of room, so a narrow strip scrolls in its region instead of crushing it. A `cellTones` tone on an entry count draws its border in the tone (danger for a difference); an `accent` tone, for a suggestion or a change, is the `Stepper`'s `changed` look (border and tint); a message in `entry.errors` wins. A row `caption` is a muted line under its label ("from the customer"), and a column `caption` a muted note after its label ("× 100"). Captions show in both layouts. In the strip, `emphasis="quiet"` sets a row on the subtle fill, for a row to compare against, and `disabled` fades a row that does not apply, disables its entry and marks it `aria-disabled`. Entry rows, quiet rows and disabled rows need the `strip` layout. An entry row's counts are zero or more and it is not `signed`; its label is its own among the entry rows, as each column's label and caption are, so every count has its own name. Breaking any of these, a cap or message list that is not one per column, a cap that is not a whole count of zero or more, blank button names or captions, an unknown `emphasis`, or a `disabled` that is not a boolean throws a `RangeError`.

```tsx
<DenominationGrid
  label="Tag packs"
  columns={[
    { key: 's', label: 'S', caption: '× 10' },
    { key: 'm', label: 'M' },
  ]}
  totalLabel="Total"
  rows={[
    {
      id: 'fitted',
      label: 'Fitted',
      caption: 'this morning',
      cells: fitted,
      total: `${tags(fitted)} tags`,
      entry: {
        onChange: (key, value) => setCount(key, value),
        decrementLabel: 'One less',
        incrementLabel: 'One more',
        max: [6, 4],
        placeholder: '0',
      },
    },
    { id: 'stock', label: 'In stock', emphasis: 'quiet', cells: [6, 4] },
  ]}
/>
```

`FilterChips` presents a long, wrapping single-choice filter set. Provide a localized group `label`, controlled `value`, `onChange`, and options with stable values and localized labels. An optional non-negative integer `count` renders as a tabular chicklet after the label and is part of the option's accessible name; a zero count quiets the chip until it is selected: it drops its glass fill and sets its label in the muted color (4.5:1 in every palette), without fading, since it can still be chosen. Native radios provide arrow and Space navigation; disabled options are skipped. A `value` of `''` is nothing chosen yet, for a choice the person must still make, such as a reason. `required` sets `required` on each radio and shows the required mark after the label (hidden from assistive technology). `error` puts a message under the chips, as `Field`'s does (a polite live region kept in the page, out of the layout while empty), links it to the group by `aria-describedby`, sets `aria-invalid` on the group and edges every chip in the danger color (`Mark` in forced colors); an empty string is no error. `aria-describedby` adds your own description ids, such as a hint, before the error. A value that is neither `''` nor an option throws a `RangeError`; a filter set always passes a real option. Inside a `<form>`, the browser checks `required` radios on submit and shows its own message first, so a form that shows `error` itself sets `noValidate`.

`FilterChips` options for chips that sit above a list, all opt-in: `labelVisuallyHidden` keeps `label` as the group's name without drawing it, for chips whose words and place already say what they filter; `countAppearance="inline"` (`filterChipCountAppearances`, default `"figure"`) writes the count in the chip's own words after a middle dot ("Open · 3"), the dot hidden so the name reads "Open 3"; `overflow="scroll"` (`filterChipsOverflows`, default `"wrap"`) keeps the chips on one row that scrolls sideways inside its own box, never the page, each chip on one line, a focused chip scrolled into view and the focus ring unclipped. `multiple` turns several chips on at once, such as the days of a week: each chip is a native checkbox and its own Tab stop, `value` is a list of the chosen values (empty for none) and `onChange` receives every chosen value in the options' order. A multiple group cannot be `required` (nothing makes a checkbox group required); say what is needed in `error`. A value that is no option, a multiple `value` that is not a list, `required` with `multiple`, or an unknown count appearance or overflow throws a `RangeError`.

`selectedStyle="neutral"` (`filterChipsSelectedStyles`) draws the chosen chip in the text colour's dark fill with the surface's words (light in the dark scheme), 4.5:1 in every palette, so a page's one accent stays for its form's or sheet's action; an error's edge and forced colours' Highlight still win. `size` (`filterChipsSizes`, `FilterChipsSize`; unset by default, the chips' own height) holds the chips at a control height so they stand level with other controls in one toolbar: `"md"` the md control's in every density (the compact density's chips are otherwise a step under its md controls), `"sm"` the sm control's, 44 px on a coarse pointer. An unknown size throws a `RangeError`.

An option's `tone` (`filterChipTones`, `FilterChipTone`; default `"neutral"`) set to `"warning"` draws that chip, while it is not chosen, in the warning tint with its words and count in the warning ink (a warning `Notice`'s fill and words, 4.5:1 in every palette and scheme), for a choice that shows what needs a look, such as documents missing a translation. Its words must say why; the tint only draws the eye. Chosen, it is the accent like every chip; with a zero count it is quiet like every chip; it keeps the chips' hairline, so an `error`'s danger edge still shows; forced colours draw it as every chip. An unknown tone throws a `RangeError`.

```tsx
<FilterChips
  label="Nocturnal surveys"
  labelVisuallyHidden
  countAppearance="inline"
  overflow="scroll"
  value={nights}
  onChange={setNights}
  options={[
    { value: 'all', label: 'All', count: 7 },
    { value: 'owls', label: 'Owls heard', count: 3 },
  ]}
/>

<FilterChips
  label="Watch days"
  multiple
  value={watchDays}
  onChange={setWatchDays}
  options={[
    { value: 'fri', label: 'Fri' },
    { value: 'sat', label: 'Sat' },
  ]}
/>

<FilterChips
  label="Camera traps to check"
  labelVisuallyHidden
  multiple
  value={unchecked}
  onChange={setUnchecked}
  options={[
    { value: 'unchecked', label: 'Not checked this week', count: 2, tone: 'warning' },
  ]}
/>
```

`FilterChipsRow` lays several `FilterChips` groups on one row, for filters that need more than one kind of choice, such as kinds (one choice) and a toggle that narrows them (a checkbox). Each group keeps its own name, choices and Tab stops; the row is a plain `div` that lays them out a space-2 apart, their chips level along the bottom (an error under one group lifts its chips above the others'). `end` sets a group apart at the row's end, and at its own line's end when the row wraps. `overflow` (`"wrap"` by default, or `"scroll"`) wraps the groups onto more lines, or keeps every group's chips on one row that scrolls sideways together inside the row's own box, never the page, the focus ring unclipped and a focused chip scrolled into view; inside a scrolling row a group's own `overflow` gives way, and a group is as wide as its chips, so a drawn label or an `error` wraps under them. An empty `end` draws nothing; an unknown `overflow` throws a `RangeError`.

`Toolbar` is one row of a page's controls above what they change: `children` at its start (the scope, such as chips) and `end` at its end (such as a `PeriodPicker`), on one line, centred so controls of one height share a baseline, a space-3 between the two and a space-2 inside each, each wrapping on its own; below `md` the start and the end take a row each, the end at the start edge and its controls sharing that row's width (`flex: 1 1 auto`), so a phone shows the period across the screen under the chips. It sets no heights: give every control in it one size (`FilterChips size="md"` beside an md `PeriodPicker`, `Select` and `Button`). It is a layout `div` (it takes a div's attributes, such as `aria-label`), not an ARIA toolbar: each control keeps its own Tab stop and keys. A slot that draws nothing is left out. Classes `sw-toolbar`, `sw-toolbar-start`, `sw-toolbar-end`.

```tsx
<FilterChipsRow
  overflow="scroll"
  end={
    <FilterChips
      label="Not translated"
      labelVisuallyHidden
      multiple
      countAppearance="inline"
      value={untranslated}
      onChange={setUntranslated}
      options={[
        {
          value: 'untranslated',
          label: 'Not translated',
          count: 2,
          tone: 'warning',
        },
      ]}
    />
  }
>
  <FilterChips
    label="Kinds"
    labelVisuallyHidden
    countAppearance="inline"
    value={kind}
    onChange={setKind}
    options={kinds}
  />
</FilterChipsRow>
```

`DateField` is a controlled date-only field that draws its own calendar. Supply `value`, `min`, and `max` as valid `YYYY-MM-DD` dates; use an empty `value` for a blank field. Its callback returns a date-only string or an empty string, without timezone conversion. Invalid serialized dates and inverted bounds throw; a value outside the bounds remains visible with invalid styling. `required` marks the label with the same `aria-hidden` asterisk as `Field` and sets the entry's native `required`. Its label is drawn as `Field`'s (the same label words and mark inside a `<label>` that keeps the canvas type), so its label row and its gap to the entry match a `Field` beside it. For a blank required field, supply `error` when form validation runs to show the message and invalid styling.

`DateField` `entry="calendar"` (opt-in; `dateFieldEntries`, default `"typed"`) is a day picked, never typed, such as a hire date: one neutral `Button` shaped as a field's control (the small radius, sized to its words on one line at the column's start) holding the calendar glyph and the chosen day in the locale's medium style ("Oct 6, 2026"), or `labels.chooseDate` while the field is empty (pass "Choose a day"). It opens the same calendar, which picks, steps by month and year, picks today and, on an optional field, clears. It is named by the label and its words ("Hire date Choose a day"), described by the `description` and `error`, and a label press opens it too. A button has no required state or text to check, so `required` draws the label's mark and says `labels.required` ("Required") after its name, the form's own check supplies `error`, and the danger edge marks it while `error` is set or the value is outside `min`/`max`. A button cannot be `aria-invalid`, so pass an `error` for a value outside the bounds too: the edge alone is colour only. A long day or `chooseDate` in a narrow column ends in an ellipsis; its name keeps the whole words. An unknown `entry` throws a `RangeError`.

```tsx
<DateField
  entry="calendar"
  label="Banding day"
  labels={{ chooseDate: 'Choose a day' }}
  value={bandingDay}
  onChange={setBandingDay}
/>
```

People type the date into a text entry in the locale's numeric order (`MM/DD/YYYY` for en-US, `DD/MM/YYYY` for es), with any non-digit separator, eight bare digits, or ISO `YYYY-MM-DD`. A keystroke calls `onChange` once the entry is complete, meaning its last field is at full width (four year digits, or two digits for a trailing day or month, as in ISO); otherwise the date commits when the person leaves the field or presses Enter, so typing `2024-03-10` never sends `2024-03-01` on the way. If the parent keeps the old value, the typed text stays on screen; any other outside change replaces it. Text that is not a date keeps the last value and, once the person leaves the field, sets `aria-invalid` and shows `labels.invalidEntry`. Like the native date input, the entry blocks form submission through `setCustomValidity`: `labels.invalidEntry` while its text is not a date, and `labels.outOfRange` while its date, typed or given, is outside `min`/`max`. The calendar button beside it opens a WAI-ARIA date picker dialog anchored under the field on the popover layer: the month grid shows today, the selected day, and days outside `min`/`max` as `aria-disabled` (padding before `0001-01-01` or after `9999-12-31` is blank and inert); arrows move by day and week, Home and End to the week's edges, PageUp and PageDown by month, Shift with them by year, Enter or Space selects and closes, and Escape closes and returns focus to the button. Month and year selectors in the header jump decades (the year list spans 120 years back and 20 ahead of today and the shown month, cut to `min` and `max`; the month list offers only months with a day inside them). A new `value`, `min`, or `max` while the calendar is open moves it to the new value or back inside the bounds. **Today** selects today; **Clear** appears only when the field is not `required`. Today is the device's local date unless `today` (a `YYYY-MM-DD` date) is given: pass the business's own day when it keeps a time zone the device may not share, so a phone in another zone after the business's midnight does not mark tomorrow as today, open on it, or pick it while `max` is the business's day. `today` moves the today mark, the empty field's starting day, **Today**, and the year list's span; it may lie outside `min`/`max`, where **Today** is disabled as before. An empty or malformed `today` throws a `RangeError`.

`locale` (BCP 47) sets month and weekday names, spoken dates, and the typed order; it defaults to the nearest `lang` attribute when the field mounts, then `en-US`, and a malformed tag throws. `weekStartsOn` is `0` (Sunday, the default) or `1` (Monday). `labels` overrides the control's own words, English by default: `chooseDate`, `previousMonth`, `nextMonth`, `month`, `year`, `today`, `clear`, `invalidEntry`, `outOfRange`, `required` (said after a required calendar entry's name; `entry="calendar"` only), and the placeholder letters `dayPlaceholder`, `monthPlaceholder`, `yearPlaceholder`. With the typed entry (the default) the field label names only the text entry; the calendar button is named `labels.chooseDate` and described by the field label, so tests find the entry with `getByLabel` or `getByRole('textbox', { name })`. With `entry="calendar"` the one button is named by the label and its words (`getByRole('button', { name })`), and `chooseDate` is its empty text.

```tsx
<DateField
  label="Sighting date"
  value={sightingDate}
  onChange={setSightingDate}
  min="2024-01-01"
  max="2024-12-31"
/>

<DateField
  label="Fecha del avistamiento"
  locale="es"
  weekStartsOn={1}
  labels={{ chooseDate: 'Elegir fecha', today: 'Hoy', clear: 'Borrar' }}
  value={fecha}
  onChange={setFecha}
/>
```

`DateTimeField` is a day and a time in a time zone the consumer names, such as a store's, never the device's: `DateField`'s calendar beside the chosen day's times, and a typed entry. `timeZone` (required, an IANA name such as `America/New_York`) is the zone its today, its list of times and its words are in. `value` is '' (none), an ISO 8601 instant (any offset in; `onChange` gives UTC to the second, `2026-12-10T11:00:00Z`) or, only with `firstTimeLabel`, a day alone `YYYY-MM-DD`. `firstTimeLabel` names a first time above the rest, such as "Store opens" for a start or "Store closes" for an end: choosing it, or typing a day with no time, gives the day alone, so a date alone covers the whole day, and the consumer decides what time that is. `timeStep` (5, 10, 15, 20, 30, the default, or 60; `dateTimeFieldTimeSteps`) spaces the listed times. `min` and `max` are the first and last days (`YYYY-MM-DD`, in the zone) that may be chosen. `label`, `disabled`, `required`, `requiredMark`, `description`, `error`, `locale` and `weekStartsOn` are DateField's; `placeholder` is what the empty entry shows; `labels` (`DateTimeFieldLabels`) are DateField's words less its placeholder letters, plus `time`, the list's heading ("Time"), with `chooseDate` "Choose date and time" and `invalidEntry` "Enter a date and a time." by default.

The entry shows the value in the locale's words on the zone's clock ("Thu, Dec 10, 2026 · 6:00 AM", "Wed, Dec 16, 2026 · Store closes"), always on the Gregorian calendar in Latin digits (so th-TH writes 2026, not the Buddhist year, and ar-EG writes 6:00), about 30 characters wide; text equal to those words is the value itself, unread. Typing changes nothing until Enter or leaving the field; then the words are read. The typed shapes it reads:

- a day and a time: "dec 10 6am", "10 dic 18:00", "12/10 6:30 pm", "2026-12-10 06:00", "2026-12-10T06:00";
- the field's own words, in any locale;
- a whole ISO instant, as `value` is written ("2026-12-10T11:00:00Z");
- a day alone: the first time with `firstTimeLabel`, otherwise the time the value had, on the new day; with no `firstTimeLabel` and no time in the field yet (an empty field), a day alone is refused, since it names no time;
- the first time's words, with a day or alone (the value's day, or today);
- a time alone: on the value's day, or the zone's today;
- a weekday alone ("sat 6pm", "lunes 9:00"): the next such day, or today if it is that day.

In a locale whose own time words it cannot read back once edited (fr-CA "18 h 30"; fi-FI, da-DK and id-ID "18.30"; ja, ko, zh-CN, zh-TW, he-IL and vi-VN; and the repeated hour in fa-IR and bn-BD, whose zone names hold spaces), an edited entry is refused with the invalid-entry words, never read as a wrong value; text left as shown is still the value, and "2026-12-10 18:30" reads in every locale.

Month and weekday names are the locale's or English, whatever the case and accents ("mar" in Spanish is March beside a day and Tuesday alone); numbers follow the locale's order; a joining word of three letters or fewer ("de", "at", "las") says nothing. A day with no year is the coming one, since a start or an end looks forward, unless that day was in the last 30 days, which a correction may mean: on Dec 9, "jan 5" is next January, "dec 1" this Dec 1, "nov 1" next November, and "feb 29" the next leap day. A zone name after a time must be the one in force then ("1:30 AM EST" picks the second 1:30 of a fall-back night); one that is not ("6am EST" in July, any name in a skipped hour) makes the words no value. Words that form no value stay, marked invalid with `labels.invalidEntry`, and block a form's submission (as a day outside `min` and `max` does, with `labels.outOfRange`).

The calendar button opens a dialog on the top layer: the calendar (month steps, month and year, the grid, Clear on an optional field and Today) beside the chosen day's times, a listbox that is one Tab stop (↑ ↓, Page Up, Page Down, Home and End move its active row; Enter, Space or a press chooses). It opens on the value's day with its time in the middle of the list (an empty field opens on today with no day selected). Choosing the value's own day again changes nothing; a day chosen keeps the value's time on that day (or gives the day alone with a first time; with neither it waits for a time) and moves the focus to the times; a time chosen sets the value, closes the dialog and returns the focus to the button; Escape closes it. The list follows the zone's clock on that day: a time the clocks skip (spring forward) is not listed, and typed it moves forward by the gap (2:30 is 3:30); a time they repeat (fall back) is listed twice, each with the zone's short name ("1:30 AM EDT", "1:30 AM EST"), and typed it is the first unless a zone name follows it. Below `md` the times sit under the calendar, four rows tall. A chosen time is the accent fill; rows are 44 px on a coarse pointer. Classes `sw-date-time-field*` (it reuses DateField's `sw-date-field-*`). An unknown zone or step, a value that is none of the three shapes (or a day alone without `firstTimeLabel`), a blank `firstTimeLabel` or label word, or inverted bounds throw a `RangeError`.

```tsx
<DateTimeField
  label="Starts"
  timeZone={store.timeZone}
  firstTimeLabel="Store opens"
  value={starts}
  onChange={setStarts}
/>
<DateTimeField
  label="Termina"
  locale="es"
  timeZone={store.timeZone}
  firstTimeLabel="Cierra la tienda"
  labels={{ chooseDate: 'Elegir fecha y hora', time: 'Hora', today: 'Hoy', clear: 'Borrar' }}
  value={ends}
  onChange={setEnds}
/>
```

`CalendarButton` is an icon-only `Button` that opens the same calendar dialog for a date the page already shows, such as a day heading with its own previous and next steps: `‹ Tuesday, September 22, 2026 [calendar] ›`. It has no text entry and no empty value. Supply `label` (what pressing it does, such as "Choose survey day"), a `YYYY-MM-DD` `value`, and `onChange`; optional `min`, `max`, `today`, `disabled`, `locale`, and `weekStartsOn` behave as on `DateField`, and `id` and a `ref` reach the `<button>`. `labels` takes the calendar's words (`previousMonth`, `nextMonth`, `month`, `year`, `today`) and `nameSeparator`. The button's accessible name is `label`, `labels.nameSeparator` (default `", "`), then the spoken date (`"Choose survey day, Tuesday, September 22, 2026"`); pass the locale's own pause where a comma does not fit, such as `"、"` in Japanese. It comes with `aria-haspopup="dialog"`, `aria-expanded`, and `aria-controls` while open; the calendar dialog is named by `label`. Enter, Space, or a press opens it on `value`. As on `DateField`, a `value` outside `min`/`max` is kept rather than refused, and the calendar then opens on the nearest allowed day with `value` shown selected and disabled; a button has no invalid state, so the page that shows the date flags it if it must. Choosing a day or **Today** calls `onChange` with the new date only when it changed, closes, and returns focus to the button; Escape closes without a change and returns focus; a press outside closes without a change and leaves focus where it landed. An empty or malformed `value`, `min`, `max`, or `today`, inverted bounds, a bad `locale` or `weekStartsOn`, an empty `label`, or an empty label word throws a `RangeError`. `size` (`xs`, `sm`, `md`; default `md`) and `variant` (default `ghost`) follow `Button`; the button is square at every size, and on a coarse pointer it is at least 44 px at every size. Place it beside the heading, not inside it, so the heading's text stays only the date. `range` (`{ start, end }`, both `YYYY-MM-DD` and included) is the period a page shows around `value`, such as a week: the open calendar tints its days as one band of the accent per week row, rounded at its ends, with every number on it in the text color (today keeps its accent ring); `value` stays the selected day. The tint is not announced, so the page's heading names the period. A start after the end throws a `RangeError`.

```tsx
<Inline gap={1}>
  <Button aria-label="Previous day" variant="ghost" onPress={previousDay}>
    ‹
  </Button>
  <Text as="h2" variant="title">
    {spokenSurveyDay}
  </Text>
  <CalendarButton
    label="Choose survey day"
    value={surveyDay}
    onChange={setSurveyDay}
    min="2026-09-01"
    max="2026-09-30"
  />
  <Button aria-label="Next day" variant="ghost" onPress={nextDay}>
    ›
  </Button>
</Inline>
```

`DateRangeButton` shows a range of days and opens a calendar to pick a first and a last day, such as a report's period between its own ‹ and › steps. Supply `label` (what pressing it does, such as "Choose survey period"), `value` (`{ start, end }`, both `YYYY-MM-DD` and included) and `onChange`; optional `min`, `max`, `today`, `disabled`, `locale`, `weekStartsOn`, `id` and a `ref` behave as on `CalendarButton`. The button shows a calendar glyph and the range in the locale, sharing what both ends have ("Oct 6 – 12, 2026"; one day as one date); its name is `label`, `labels.nameSeparator`, then that range. The first press on a day sets the start and the second the end; a press before the start starts over from it, and Apply with only a start applies that one day. Days after `max` are disabled, and once a start is pressed so are the days past `maxDays` (a whole number of days, both ends counted, such as 366). The range being picked and its length (`labels.dayCount`) are a polite status. **Apply** calls `onChange` when the range changed, closes and returns focus to the button; **Cancel**, Escape and a press outside close without a change. `presets` (`{ id, label, range }[]`) are ranges chosen in one press: a press applies its range at once and closes, and the one matching the range shown is pressed; a preset outside `min`/`max` or longer than `maxDays` throws, so compute presets from the same bounds and leave out one that does not fit (such as Last year for a station opened this spring). From `md` up the calendar is a popover with the presets beside two months (above them below `lg`, where both do not fit side by side), the range and the hint, and Cancel and Apply; below `md` it is a `Dialog` bottom sheet titled by `label` with the range under the title, the presets in a row that scrolls sideways, one month and the hint over Cancel and Apply. The keyboard is the calendar's: arrows, Home, End, PageUp and PageDown (with Shift by year) move one focus day across both months, and Enter or Space presses it. `labels` takes `previousMonth`, `nextMonth`, `nameSeparator`, `presets` (the presets group's name), `apply`, `cancel`, `close`, `hint` and `dayCount(days)`, in English by default. `size` (default `md`, at least 44 px tall on a coarse pointer) and `variant` (default `neutral`) follow `Button`. A value outside `min`/`max` or longer than `maxDays` is kept; an empty or malformed date, a start after its end, a `maxDays` under 1 or fractional, repeated preset ids, or an empty word throws a `RangeError`.

`PeriodPicker` is a period as one field, `‹ label · span ⌄ ›`, in the field corner (`--sw-control-radius`), at the md control height (`size="sm"`: the sm one; 44 px on a coarse pointer). `label` names it (read before what it shows). `options` (`PeriodPickerOption`: `value`, `label`, optional `span` such as "Nov 1–28" and `marker` such as "Next") are its menu, `value` the chosen one and `onChange` takes a new one; while `value` is no option (a custom range), `display` (`{ label, span? }`) says what the field shows. The field is a combobox that opens Select's list on the popover layer with Select's keys, each option's span and marker muted after its label. `custom` (`PeriodPickerCustom`: `label` such as "Custom dates…", the range `value`, `onChange`, and DateRangeButton's `presets`, `min`, `max`, `maxDays`, `today`, `weekStartsOn` and `labels`) adds the list's last entry, which opens DateRangeButton's range calendar (a popover from `md`, a bottom sheet below it) starting from its range; Apply or a preset gives `onChange` the range, and focus returns to the field. `previous` and `next` (`PeriodPickerStep`: `label`, `onPress`, `disabled`) are steps either side, icon-only buttons named by their labels: the consumer decides what each does, and `disabled` marks an end with `aria-disabled` (never `disabled`), so the step stays a Tab stop and a press does nothing. Given more width than its words need (a `Toolbar` end on a phone), the frame and the field fill it, the chevron at the field's end. Use it for a period, or any ordered set of dates such as holidays. A blank label, no options, blank or repeated values, blank span, marker or display words, a value that is no option without `display`, a step without a label or `onPress`, an unknown size, and DateRangeButton's own refusals for `custom` throw a `RangeError`.

```tsx
<ButtonGroup aria-label="Survey period" attached>
  <Button aria-label="The period before" variant="neutral" onPress={previous}>
    ‹
  </Button>
  <DateRangeButton
    label="Choose survey period"
    value={period}
    onChange={setPeriod}
    presets={[
      { id: 'week', label: 'Last 7 days', range: lastSevenDays },
      { id: 'month', label: 'This month', range: thisMonth },
    ]}
    max={stationDay}
    maxDays={366}
    today={stationDay}
    labels={{ apply: 'Show' }}
  />
  <Button aria-label="The period after" variant="neutral" onPress={next}>
    ›
  </Button>
</ButtonGroup>
```

```tsx
<Switch
  label="Active habitats only"
  checked={activeOnly}
  onCheckedChange={setActiveOnly}
  description="Hide archived habitats"
/>
```

```tsx
<ActionMenu
  label="Sighting actions"
  items={[
    { id: 'share', label: 'Share', onSelect: shareSighting },
    { id: 'archive', label: 'Archive', onSelect: archiveSighting },
  ]}
/>
```

React is a peer dependency. Rationale: the host app already owns the React runtime.
