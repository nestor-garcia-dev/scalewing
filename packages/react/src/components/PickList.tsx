'use client';

import { type CSSProperties, useEffect, useId, useState } from 'react';

import { pickListRowsVariable } from '../css/css-pick-list.js';
import { Field } from './Field.js';
import { LiveRegion } from './LiveRegion.js';
import { PickListRows } from './pick-list/PickListRows.js';
import { type PickListItem, type PickListProps } from './pick-list/types.js';
import { assertPickList } from './pick-list/validate.js';
import { useActiveRow } from './use-active-row.js';

export type { PickListItem, PickListProps } from './pick-list/types.js';

/**
 * A field over an always-open list to pick one row from, such as an item
 * by its name in a Dialog whose footer adds it. Focus stays in the field:
 * the first row is the active one, ↑ and ↓ move it (wrapping), Enter or a
 * press picks it, and typing (the consumer filters `items`) starts again
 * at the first. The list keeps one height while its rows change. Blank
 * words, repeated ids or a bad row count throw a `RangeError`.
 */
export function PickList(props: PickListProps) {
  assertPickList(props);
  const {
    autoFocus = false,
    countText,
    emptyText,
    items,
    label,
    labelVisuallyHidden = false,
    onActiveChange,
    onPick,
    onQueryChange,
    placeholder,
    query,
    rows = 6,
  } = props;
  const listId = useId();
  const pick = (item: PickListItem) => onPick(item.id);
  const {
    active,
    activeRowId,
    onFieldKeyDown,
    onRowPointerMove,
    reset,
    rowId,
  } = useActiveRow({ listId, onChoose: pick, rows: items });

  // New words, typed or set by the consumer, start at the first row.
  const [shownQuery, setShownQuery] = useState(query);
  if (shownQuery !== query) {
    setShownQuery(query);
    reset();
  }

  const activeId = active?.id;
  useEffect(() => {
    onActiveChange?.(activeId);
  }, [activeId, onActiveChange]);

  const status =
    items.length === 0 ? emptyText : (countText?.(items.length) ?? '');

  return (
    <div
      className="sw-pick-list"
      style={{ [pickListRowsVariable]: rows } as CSSProperties}
    >
      <Field label={label} labelVisuallyHidden={labelVisuallyHidden}>
        <input
          aria-activedescendant={activeRowId}
          aria-autocomplete="list"
          aria-controls={listId}
          aria-expanded={items.length > 0}
          autoComplete="off"
          autoFocus={autoFocus}
          onChange={(event) => onQueryChange(event.currentTarget.value)}
          onKeyDown={onFieldKeyDown}
          placeholder={placeholder}
          role="combobox"
          spellCheck={false}
          type="text"
          value={query}
        />
      </Field>
      <PickListRows
        activeId={activeId}
        emptyText={emptyText}
        items={items}
        label={label}
        listId={listId}
        onActivate={onRowPointerMove}
        onPick={pick}
        rowId={rowId}
      />
      <LiveRegion visuallyHidden>{status}</LiveRegion>
    </div>
  );
}
