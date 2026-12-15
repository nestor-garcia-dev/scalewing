Status: implemented for the tokens 1.11.0, react 2.14.0, and react-native
1.21.0 releases.

Scalewing request from FutMas.

Renderer: tokens, then react and react-native (the primary Button's fill
only)
Missing surface: a green palette, and a primary action fill that can differ
from the accent.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: none of the 18
palettes is green, and `accent`/`onAccent` is one pair doing two jobs: the
colour of links, glyphs, borders, progress and selection, and the primary
Button's fill. A lime fill (`#C8F53C`) is 1.27:1 on a white page, so it
cannot be a light accent (every palette keeps accent at 4.5:1 on its
background), and a dark-green accent would make the light primary Button
dark green rather than lime.
FutMas use: on 2026-12-15 the owner picked a lime look over `signal` on the
"start a league" design canvas: a lime primary button with dark words in
light and dark, dark-green accent words, glyphs, rules and progress on a
white light page, and the lime itself as the accent on a near-black,
green-tinted dark page. The secondary action is an outlined pill.
Existing surface this might already be: named palettes (ADR 0007) and the
action colours from `futmas-action-tiers.md`; this extends both.
Workaround I almost used: a `colors` overlay with hex in FutMas, which its
rules forbid, and which still could not split the fill from the accent.
Proposed API:

- Semantic colours `primary` and `onPrimary`: the primary action's fill and
  its words. `createTheme` keeps them equal to the merged `accent` and
  `onAccent` unless a palette or overlay sets them, so every existing
  palette, and every consumer overlay of `accent`, draws as before.
- A `lime` palette (fun family). Light: accent `#3A7D00` with white marks,
  primary `#C8F53C` with `#10140F` words, text `#10140F`, muted `#5C665D`,
  subtle `#F3F5F1`, border `#D5DAD3`, on the white page and surface. Dark:
  background `#0C100D`, surface `#171D18`, subtle `#222B24`, border
  `#2C362E`, text `#F3F5F0`, muted `#A3ACA4`, accent and primary `#C8F53C`
  with `#10140F` words. It leaves `secondary` on the surface (an outlined
  pill) and `tertiary` on the neutral default.
- Button `variant="primary"` (web and native), a primary `ButtonLink` and
  native `FloatingAction` fill with `primary` and draw `onPrimary`.

Stories, in order (one lane each): tokens (the two keys and the palette),
react (the primary Button and ButtonLink, the palette stylesheets, the
inverse band), react-native (the primary Button and FloatingAction).

Behavior and failure boundary:

- Every palette keeps `onPrimary` on `primary` at 4.5:1 and `primary` apart
  from `secondary`, `tertiary` and `success`.
- Only the primary action moves. Every other accent fill (a selected
  segment, day, chip or step, a count pill, a checked box, radio or switch,
  a progress or chart fill, a primary StatTile) stays on `accent` with
  `onAccent`: in lime's light scheme those are dark green with white marks.
- Lime sets `primary` in both schemes, so an `accent` overlay on top of
  `lime` moves the accent and leaves the lime button.
- The web inverse band remaps `primary`/`onPrimary` as it does the accent
  pair, so a button on a band is unchanged.
- A consumer stylesheet that sets `--sw-color-accent` by hand no longer
  recolours the primary Button; it sets `--sw-color-primary` too (or uses a
  `colors` overlay, which moves both).
- `ColorTokens` gains two required keys: a consumer that builds a whole
  `ColorTokens` object by hand adds them; an overlay (`Partial`) does not.
- Unknown keys and empty values still fail closed in `createTheme`.

Known limits, for the consumer to weigh:

- The lime pill has no edge of its own on a white page (1.27:1); its dark
  words carry it (14.69:1). The canvas the owner approved draws it so.
- The light accent (`#3A7D00`) and `success` (`#087443`) are both dark
  greens of nearly the same lightness (1.15:1 apart), and in dark the lime
  and `success` (`#5BE0A0`) are 1.31:1 apart. They differ in hue only, so a
  status needs its glyph or word, never colour alone.
- The canvas's deeper light fill (`#E9EDE6`) has no token slot and is not
  in the palette.

Scalewing owns the colours, the palette and the Button fills. FutMas owns
which palette it uses and where a status sits beside an action.
