'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import { peopleStartingWith } from '../person-names.js';
import { Box } from './Box.js';
import { Field } from './Field.js';
import { ListGroup } from './ListGroup.js';
import { ListRow } from './ListRow.js';
import { Stack } from './Stack.js';
import { Text } from './Text.js';

/** One person to choose: their id, the name on the tile, and an optional status. */
export type PersonPickerPerson = {
  id: string;
  /** The name drawn on the tile, and the tile's name unless `aria-label` is given. */
  name: string;
  /** A status before the tile's end, such as a `Badge`, which describes the tile. */
  tag?: ReactNode;
  /** The tile's whole name where the name alone is not enough ("Ada O., locked"). */
  'aria-label'?: string;
};

/** PersonPicker's words, all of them the consumer's. */
export type PersonPickerLabels = {
  /** Names the list (and, while it scrolls, its scroll region). */
  list: string;
  /** The search field's label. */
  find: string;
  /** Said when nobody's name starts with what was typed. */
  noMatch: string;
};

export type PersonPickerProps = {
  /** The people, in the order the tiles show them. Ids are unique, names not blank. */
  people: readonly PersonPickerPerson[];
  /** Called with the chosen person's id. */
  onChoose: (id: string) => void;
  labels: PersonPickerLabels;
  /**
   * From this many people (13 by default) a search field narrows the
   * tiles to names starting with what was typed, and the tiles scroll
   * inside their region, four rows at a time.
   */
  searchFrom?: number;
  /** Focuses the first tile when the picker mounts. Default true. */
  autoFocus?: boolean;
};

/** The rows of tiles a scrolling picker shows at a time: 12 names three across. */
const scrollRows = 4;
const defaultSearchFrom = 13;

/** Fails closed on blank words, a bad threshold, or a blank or repeated person. */
function assertPersonPicker({
  people,
  labels,
  searchFrom,
}: Pick<PersonPickerProps, 'people' | 'labels'> & { searchFrom: number }) {
  for (const key of ['list', 'find', 'noMatch'] as const) {
    if (typeof labels[key] !== 'string' || labels[key].trim() === '')
      throw new RangeError(`PersonPicker labels.${key} must be nonempty`);
  }
  if (!Number.isInteger(searchFrom) || searchFrom < 1)
    throw new RangeError(
      'PersonPicker searchFrom must be a whole number from 1',
    );
  const ids = new Set<string>();
  for (const person of people) {
    if (person.name.trim() === '')
      throw new RangeError('PersonPicker names must be nonempty');
    if (ids.has(person.id))
      throw new RangeError(`PersonPicker ids must be unique: ${person.id}`);
    ids.add(person.id);
  }
}

/**
 * People to choose from as large tiles: three across from `md`, one a row
 * below it, each a button named by the person. From `searchFrom` people a
 * search field narrows them to names starting with what was typed (case
 * and accents ignored) and the tiles scroll inside a named region, four
 * rows at a time; nobody left is a muted status line. The first tile has
 * the focus when the picker mounts.
 */
export function PersonPicker({
  people,
  onChoose,
  labels,
  searchFrom = defaultSearchFrom,
  autoFocus = true,
}: PersonPickerProps) {
  assertPersonPicker({ people, labels, searchFrom });
  const [typed, setTyped] = useState('');
  const list = useRef<HTMLDivElement | null>(null);
  const searching = people.length >= searchFrom;
  const shown = searching ? peopleStartingWith(people, typed) : people;
  // Read once: only the mount focuses, so a search narrowing the tiles
  // leaves the focus in the field.
  const focusOnMount = useRef(autoFocus);

  useEffect(() => {
    if (focusOnMount.current)
      list.current?.querySelector<HTMLElement>('button')?.focus();
  }, []);

  return (
    <Stack gap={3}>
      {searching ? (
        <Field label={labels.find}>
          <input
            autoComplete="off"
            onChange={(event) => setTyped(event.target.value)}
            type="search"
            value={typed}
          />
        </Field>
      ) : null}
      <Box ref={list}>
        {/* While searching, the status is mounted before anything is typed
            (empty, no height), so its words are read when they appear. */}
        {searching || shown.length === 0 ? (
          <Text color="muted" role="status">
            {shown.length === 0 ? labels.noMatch : null}
          </Text>
        ) : null}
        {shown.length === 0 ? null : (
          <ListGroup
            aria-label={labels.list}
            size="lg"
            tileColumns={3}
            variant="tiles"
            {...(searching ? { maxHeight: { rows: scrollRows } } : {})}
          >
            {shown.map((person) => (
              <ListRow
                accessory="none"
                aria-label={person['aria-label']}
                key={person.id}
                onPress={() => onChoose(person.id)}
                tag={person.tag}
                title={person.name}
              />
            ))}
          </ListGroup>
        )}
      </Box>
    </Stack>
  );
}
