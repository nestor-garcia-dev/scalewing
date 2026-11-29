Scalewing request from Teisoro.

Status: in implementation on branch `teisoro/person-picker` (requested 2026-11-29; Teisoro CAP-02 F-001-S04 task 3220, the point-of-sale lane app's pieces). Not released yet.
Renderer: react
Missing surface: `PersonPicker`, people to choose from as large tiles, with a search past a dozen and the tiles scrolling inside their panel.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: Teisoro's shared counter composes the board itself (`counter/NameList.tsx`: a `ListGroup` of `lg` tiles, a search `Field` from 13 people, a starts-with filter that ignores capitals and accents, a muted status when nobody matches, the first name focused on open). Teisoro's point-of-sale lane is a separate product that may not import Teisoro code, and needs the same board on its sign-in screen. Copying the composition and the filter into a second app is the parallel control `docs/CONSUMER_REQUESTS.md` forbids; the board is generic (people, a tag, a search), so it belongs here.
Existing surface this might already be: `ListGroup variant="tiles" size="lg"` (the tiles, without the search, the filter, the empty line or the focus); `Combobox` (typing with suggestions, not a board of tiles); `ContextSwitcher` (a popup to switch a context, not a page of people).
Workaround I almost used: a copy of `NameList` in the lane app.
Teisoro use: the counter's "Who's working?" names (Teisoro swaps `NameList` for it) and the lane's sign-in.

## Accepted API (2026-11-29)

New exports: `PersonPicker`, `PersonPickerProps`, `PersonPickerPerson`, `PersonPickerLabels`, and the pure `peopleStartingWith` and `comparableName` (for a consumer's own tests or a matching filter elsewhere). No new classes, tokens, layers or dependencies: it composes `Stack`, `Field`, `Box`, `Text`, `ListGroup` and `ListRow`.

```ts
type PersonPickerPerson = {
  id: string;
  name: string;
  tag?: ReactNode; // a status before the tile's end, such as a Badge
  'aria-label'?: string; // the tile's whole name ("Ada O., PIN locked")
};
type PersonPickerLabels = { list: string; find: string; noMatch: string };
type PersonPickerProps = {
  people: readonly PersonPickerPerson[];
  onChoose: (id: string) => void;
  labels: PersonPickerLabels;
  searchFrom?: number; // 13
  autoFocus?: boolean; // true
};
function peopleStartingWith<P extends { name: string }>(
  people: readonly P[],
  typed: string,
): P[];
function comparableName(value: string): string; // NFD, marks removed, lower case
```

- The DOM is the counter's: a `Stack` gap 3 holding, from `searchFrom` people, a `Field` labelled `labels.find` around a native `input type="search"` (`autocomplete="off"`), then a `Box` holding either a `ListGroup` (`variant="tiles"`, `tileColumns` 3, `size="lg"`, named `labels.list`, and from `searchFrom` people `maxHeight={{ rows: 4 }}`, so the tiles scroll in a region of the same name) of `ListRow`s (`accessory="none"`, `title` the name, `tag`, `aria-label`), and a muted `Text` with `role="status"` saying `labels.noMatch` with nobody to show; while the search is shown that status is mounted first and empty (no height), so the words are read when they appear (Bar Raiser review), and under `searchFrom` it is drawn only for an empty `people`.
- The filter keeps the given order and the names starting with the typed words, trimmed, compared after NFD with combining marks removed and in lower case; blank typing keeps everyone.
- The first tile takes the focus on mount (`autoFocus`, default true); narrowing leaves the focus in the search field.
- Fails closed: blank labels, a `searchFrom` that is not a whole number from 1, a blank name or a repeated id throw a `RangeError`.

Behaviour difference from Teisoro's `NameList`: `onChoose` gets the id, not the person; the locked tag and name are the consumer's (`tag`, `aria-label`); and while searching, the no-match status is an empty `p` mounted before the list rather than appearing with its words.

Evidence: `packages/react/src/person-picker.test.tsx` (the counter's `NameList.spec.tsx` cases on the generic API: order, first tile focused, choosing by id, no search or region under the threshold, `lg` tiles three across, the named scroll region from 13, a tile named by its `aria-label` with its tag, narrowing without capitals or accents, the muted status, blank typing keeping all, `searchFrom` and `autoFocus` overrides, the fail-closed cases, and the pure filter); gallery "PersonPicker" and `apps/gallery/e2e/person-picker.spec.ts` on desktop-en, mobile-es and forced-colors (the first tile focused on open, 56 px tiles three across or one a row on a phone, a press choosing, the region scrolling with four rows shown, narrowing with accents, the empty status, no sideways scroll, axe WCAG A/AA).

Not verified: Safari and Firefox (the browser specs are Chromium); Teisoro's counter on the new component, which its own specs check when it pins the release.
