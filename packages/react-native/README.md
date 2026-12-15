# @scalewing/react-native

React Native / Expo primitives that consume the same Scalewing tokens as the DOM package.

Native `Accordion` is controlled by `open` / `onOpenChange`. Provide a title,
localized disclosure `accessibilityLabel`, and content. Optional `leading`
and `metadata` slots support marks and counts. An optional `subtitle` adds one
muted caption line below the title, and `truncateTitle` keeps the title on
one line with a tail ellipsis instead of wrapping. With `onTitlePress`, the
title is a separate action (named by `titleAccessibilityLabel`, or the title
followed by the subtitle) and only the trailing control toggles. Otherwise the entire header toggles. Collapsed
content unmounts and is absent from the accessibility tree. `flush` drops the
content's side and bottom padding so a plain `ListGroup` of choices runs to
the accordion's edges.

```ts
import { Button, Card, Field, SegmentedControl, Stack, TabBar, Text, ThemeProvider } from '@scalewing/react-native';

<ThemeProvider colorScheme="system" palette="cerulean">
  <Card padding={4}>
    <Stack gap={3}>
      <Text variant="title">Kickoff</Text>
      <Field label="Team name" onChangeText={() => undefined} value="Harbor United" />
      <Button onPress={() => undefined}>Save</Button>
    </Stack>
  </Card>
</ThemeProvider>
```

`Card` defaults to `glass`; `outlined` and `elevated` are solid surfaces,
and `filled` is a quiet `subtle` fill with no border for plain information
apart from pressable rows.

There is no CSS class API. `padding={4}` is spacing step 4, the same step as
`sw-padding-4` on web. Native `Field` renders a controlled `TextInput` with a
visible label and optional hint or error; it accepts standard text-input props
except styling and controlled semantics owned by the component. `variant="search"`
is a filled search capsule: the `label` is not drawn but stays the input's
accessible name, a consumer `leading` glyph (a Lucide magnifier) sits at the
start, the return key defaults to `search`, and while there is text a clear
button named by the required `clearLabel` calls `onChangeText('')`
(`<testID>-clear`). `colorScheme`
is `"light"`, `"dark"`, or `"system"`. Named palettes include both schemes;
`colors` may be `{ light, dark }`.

`Progress` shows a known count out of a total: its `label`, a muted
"value / max" count, and a pill track filled in the `tone` color (`accent`,
`success`, or `danger`). It is one accessible progress bar named by the
label with its value range, and it throws a `RangeError` for an empty label
or a value outside 0..max, like the web `Progress`.

`Calendar` is the `DateField` month grid shown inline and always open, for a
screen whose one question is a date. It takes the same `value`, `min`, `max`,
`locale`, `weekStartsOn`, and month-navigation labels, opens on the selected
month (else today's), and stays open after a pick.

`MultiSelect` and `SingleSelect` chips are outlined pills that never fill,
so they do not read as buttons. A selected chip turns its outline and label
to the accent and leads with a check.

`MultiSelect` takes `variant="list"` to stack full-width checkbox rows with a
check mark on each selected row instead of wrapping chips. The value contract
and item order are the same. `SingleSelect` takes the same `variant="list"`
for radio rows in one radiogroup, with the mark on the chosen row. In either
list, an item's optional `detail` is a muted line under its label and part of
its accessible name; chips omit it.

`ListGroup` is one bordered panel of `ListRow`s with a hairline between each
pair; an optional `accessibilityLabel` names it. `variant="plain"` draws no
panel and puts a hairline above the first row too, for rows inside a surface
that already has one, such as a `flush` accordion. A `ListRow` has a `title`,
an optional muted `detail` line and trailing `value`, and an optional
`leading` slot for a consumer mark or Lucide glyph. With `onPress` it is a
button with a chevron (`accessory="none"` hides it for a row that acts in
place) and fills with `subtle` while pressed. `selected` makes it a choice
that shows a check while true and announces its selected state.
`tone="danger"` draws the title in the danger colour for a row that ends
something, such as Sign out; any confirm stays the consumer's. Without
`onPress` it is one read-only text element with no chevron. Its accessible
name is the title, detail, and value unless `accessibilityLabel` replaces
it.

`accessory="switch"` makes a row turn a setting on or off in place, like
iOS Settings: a native `Switch` on its end side, on in the `success` green
and off in the `border` grey (the thumb stays the platform's), with
`switchValue` and `onSwitchChange(value)` and no chevron or `onPress`. The
row is one `switch` element named by its lines that announces its checked
and disabled state, and a tap anywhere on it, the switch included, calls
`onSwitchChange` once with the opposite value; the consumer saves and owns
the state. It does not fill while pressed. `disabled` blocks the row and
dims it, switch included.

```tsx
<ListGroup>
  <ListRow
    accessory="switch"
    detail="When a habitat is due a feed"
    onSwitchChange={setFeedingAlerts}
    switchValue={feedingAlerts}
    title="Feeding alerts"
  />
</ListGroup>
```

`StepperRow` is a `ListGroup` row that counts something: a `ListRow`'s
`title`, optional `detail` and `leading` slot, and a compact round minus and
plus around the count on the end side, with `Stepper`'s `value`, `min`,
`max`, `step`, `onChange`, `decrementLabel`, `incrementLabel`, and
`disabled`. The title and detail are one adjustable element that reports the
count (`<testID>-value`); the buttons (`-decrement`, `-increment`) stay
separate 44-point targets and are disabled at their bounds.

`FloatingAction` is a screen's one action as a lifted capsule in the
primary action's fill (`primary` with `onPrimary`, the accent by default) in
thumb reach, over a fade from clear to the page colour so content scrolling
under it fades out. It places nothing itself: the consumer puts it at the
bottom of the screen and lets the platform's keyboard avoidance lift it, with
no keyboard toolbar. Only the capsule takes touches. A string child is its
accessible name; `disabled` dims it and `testID` reaches the capsule. The fade
uses React Native's `experimental_backgroundImage` (New Architecture).

`ActionRow` holds the actions for what a screen shows as tinted tiles under
its title, iOS Contacts style: each `actions` item is a consumer `icon` over
a one-line `label` on the `accentSubtle` tint. The row keeps four equal
slots, so one to four actions keep quarter-width tiles from the start side.
Past four, the first three show and the fourth is a `more` tile whose
`onPress` receives the remaining actions for the product's action sheet;
`more` is required then. Each tile is a button named by its label unless its
`accessibilityLabel` gives a longer name; `disabled` dims it in place, and
`testID` works on the row, each action, and More. Pass Lucide glyphs at
spacing step 5 in `theme.colors.accent` (ADR 0008).

`MatchCard` is one upcoming match as a card that opens it: an optional
muted `leading` line, the large `when` line with a chevron, the two `sides`
(home first) each with a round mark, a centred name that wraps, and an
optional muted `caption`, the `versus` word between them (default "vs"), and
up to two muted `details` lines centred underneath; a third fails closed. It
draws the outlined card's surface, hairline, and large radius and fills with
`subtle` while pressed. A side's mark is its `crest` (a consumer image that
fills the mark) or its `initials` (by default the first letters of its
name), hidden from assistive technology. The whole card is one button named
by its visible lines in order unless `accessibilityLabel` replaces it, with
an optional `accessibilityHint`. At accessibility text sizes the sides stack
so each name has the full width.

```tsx
<MatchCard
  details={['North pond', 'Spring meet']}
  leading="Your next race"
  onPress={openRace}
  sides={[
    { caption: 'Home', name: 'Heron' },
    {
      caption: 'Away',
      name: 'Otter',
      crest: <Image source={otter} style={{ height: '100%', width: '100%' }} />,
    },
  ]}
  when="Tomorrow · 9:00 AM"
/>
```

`SummaryCard` is a figure that opens its list, like a card in a health
app's summary: a glyph and `label` in a `tone` (`accent` by default,
`warning` for something that needs the person, `success` for nothing left to
do) with a chevron, a large `value` (a number or a short phrase such as "All
caught up"; omit it for a card that only opens), optional `crests` (round
marks holding a consumer crest or the team's initials; past four, three and a
"+N" mark), and one muted `detail` line. Long words wrap; nothing truncates.
It draws the filled card's quiet fill and large radius and quiets while
pressed. The whole card is one button named by its label, value, and detail
unless `accessibilityLabel` replaces it, with an optional
`accessibilityHint` and `testID`. Pass a Lucide glyph at spacing step 4 in
`theme.colors[tone]` (ADR 0008); it is hidden from assistive technology.

`SummaryGrid` lays summary cards out in two equal columns a standard gap
apart, the cards in a row the same height. A card with `wide` takes a row of
its own; a card left alone in a row keeps its half, as in a CSS grid. At
accessibility text sizes every card takes the full width.

```tsx
<SummaryGrid accessibilityLabel="Summary">
  <SummaryCard
    detail="Two nests to check"
    icon={<Inbox color={theme.colors.warning} size={theme.space[4]} strokeWidth={1.75} />}
    label="Needs you"
    onPress={openNeedsYou}
    tone="warning"
    value="2"
  />
  <SummaryCard detail="In the next two weeks" label="Coming up" onPress={openComingUp} value="4" />
  <SummaryCard
    crests={[{ name: 'Heron' }, { name: 'Otter', crest: <Image … /> }]}
    detail="Heron, Otter"
    label="Your habitats"
    onPress={openHabitats}
    value="2"
    wide
  />
</SummaryGrid>
```

`SegmentedControl` uses the active palette's accent/onAccent pair for the
selected section, with a 44-point minimum touch height. Labels grow with
system text size. The native example demonstrates switching sections.

`TabBar` gives destinations equal-width, shrinking columns and keeps an
optional trailing control at its token-owned hit target. Destination labels
scale with the system, shrink to 70% of their size to fit their column (as
iOS tab labels do, so five labels of up to 13 characters fit beside the
trailing control on a 390-point phone), and only then ellipsize; their full
accessible names remain on the tab controls.

A destination's `badge` is a count of things waiting on that tab: a danger
pill over the icon's top end corner, shown only for a positive whole number
and reading `99+` past 99. The tab reads it after its label the way iOS does
("Inbox, 3 items"); pass `badgeAccessibilityLabel` with your own words.

```tsx
<TabBar
  items={[
    {
      badge: 3,
      badgeAccessibilityLabel: '3 new sightings',
      icon: <Binoculars {...glyph} />,
      key: 'sightings',
      label: 'Sightings',
      onPress: openSightings,
      selected: true,
    },
  ]}
/>
```

React and React Native are peer dependencies so the host Expo app owns the runtime. Rationale: duplicating React Native inside this package would fight Metro and Expo upgrades.
