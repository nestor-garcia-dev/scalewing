'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import {
  type ListGroupTileColumns,
  listTileColumnCounts,
} from '../css/css-list-tiles.js';
import { isListRowCount } from '../list-options.js';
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
   * inside their region, `scrollRows` rows at a time.
   */
  searchFrom?: number;
  /**
   * How many rows of tiles the scrolling region shows (with the search):
   * a whole number (4 by default), or `'fit'`, as many whole rows as the
   * window has room for, so the page fits it, every tile without a scroll
   * when they all fit (ListGroup's `maxHeight={{ rows: 'fit' }}`).
   */
  scrollRows?: number | 'fit';
  /**
   * How many tiles share a row from `md` up (2, 3 or 4; 3 by default),
   * one a row below it: 2 for a short list of people in a narrow column,
   * so a handful of names is a block and not one thin row. An unknown
   * count throws a `RangeError`.
   */
  tileColumns?: ListGroupTileColumns;
  /** Focuses the first tile when the picker mounts. Default true. */
  autoFocus?: boolean;
};

/** The rows of tiles a scrolling picker shows by default: 12 names three across. */
const defaultScrollRows = 4;
const defaultSearchFrom = 13;
const defaultTileColumns = 3;

/**
 * Fails closed on blank words, a bad threshold, row count or tile count,
 * or a blank or repeated person.
 */
function assertPersonPicker({
  people,
  labels,
  searchFrom,
  scrollRows,
  tileColumns,
}: Pick<PersonPickerProps, 'people' | 'labels'> & {
  searchFrom: number;
  scrollRows: unknown;
  tileColumns: unknown;
}) {
  for (const key of ['list', 'find', 'noMatch'] as const) {
    if (typeof labels[key] !== 'string' || labels[key].trim() === '')
      throw new RangeError(`PersonPicker labels.${key} must be nonempty`);
  }
  if (!Number.isInteger(searchFrom) || searchFrom < 1)
    throw new RangeError(
      'PersonPicker searchFrom must be a whole number from 1',
    );
  if (!isListRowCount(scrollRows))
    throw new RangeError(
      "PersonPicker scrollRows must be a whole number from 1 or 'fit'",
    );
  if (!(listTileColumnCounts as readonly unknown[]).includes(tileColumns))
    throw new RangeError(
      `Unknown PersonPicker tileColumns: ${String(tileColumns)}`,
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
 * People to choose from as large tiles: three across from `md` (or
 * `tileColumns`), one a row below it, each a button named by the person. From `searchFrom` people a
 * search field narrows them to names starting with what was typed (case
 * and accents ignored) and the tiles scroll inside a named region,
 * `scrollRows` rows at a time (four, or as many as the window has room
 * for); nobody left is a muted status line. The first tile has
 * the focus when the picker mounts.
 */
export function PersonPicker({
  people,
  onChoose,
  labels,
  searchFrom = defaultSearchFrom,
  scrollRows = defaultScrollRows,
  tileColumns = defaultTileColumns,
  autoFocus = true,
}: PersonPickerProps) {
  assertPersonPicker({ people, labels, searchFrom, scrollRows, tileColumns });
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
            tileColumns={tileColumns}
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
