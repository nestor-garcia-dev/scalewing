Status: implemented in `@scalewing/react-native` 1.20.0.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: `SummaryCard`, a figure that opens its list, and
`SummaryGrid`, the two-column layout those cards share.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: FutMas F-027-S09
turns its Agenda tab into a summary like Apple Health's: under the next game,
cards such as "Needs you · 3", "Coming up · 4", and "Your teams · 2" with the
teams' crests, each a glyph and label in a tone (blue to open, amber when it
needs the person, green when all caught up) with a chevron, a large figure,
and one muted line, opening its own list. Every card must be one accessible
button with one combined name, and the cards must sit in two equal columns
with level rows, a wide card across both, and one column at the largest text
sizes. `Card` is a surface, not a button; composing a `Pressable`, `Inline`,
`Text`, and a hand-drawn crest per card, plus a row-pairing layout in every
screen, would drift from `MatchCard`'s crest mark and from the theme's tones.
Existing surface this might already be: `MatchCard` (one match, two sides),
`ActionRow` (glyph-over-label tiles with no figure), `ListRow` (a row, not a
card), `Card variant="filled"` (the surface this reuses).
Workaround I almost used: a product `Pressable` around a `Box` with
`background="subtle"`, a copy of the match card's crest circle, and a
flex-wrap grid with percentage widths.
Proposed API (reusable names only):

```tsx
<SummaryGrid accessibilityLabel="Summary">
  <SummaryCard icon={<Inbox … />} label="Needs you" tone="warning" value="3"
    detail="Two nests to check" onPress={openNeedsYou} />
  <SummaryCard label="Coming up" value="4" detail="In the next two weeks"
    onPress={openComingUp} />
  <SummaryCard label="Your habitats" value="2" wide
    crests={[{ name: 'Heron' }, { name: 'Otter', crest: <Image … /> }]}
    detail="Heron, Otter" onPress={openHabitats} />
</SummaryGrid>
```

Behavior and failure boundary: the card is one `button` named by its label,
value, and detail (or `accessibilityLabel`), with an optional
`accessibilityHint`; the glyph, chevron, and crest marks are hidden from
assistive technology. `tone` is `accent`, `warning`, or `success`, each the
theme colour of that name. `value` may be omitted for a card that only opens
somewhere. Crests reuse `MatchCard`'s round mark (consumer image or
initials); past four, three show and a "+N" mark counts the rest, and the row
wraps on a narrow card. It draws the filled card's surface in light and dark
and quiets while pressed. Long words wrap; nothing truncates. `SummaryGrid`
pairs cards in two equal columns with level rows, gives a `wide` card a row
of its own, keeps a card left alone at half width, and stacks every card at
the shared accessibility text-scale threshold.

Scalewing owns the layout, tones, marks, semantics, tests, docs, and the
native example. FutMas owns the copy, the Lucide glyphs, the crest images,
and navigation.
