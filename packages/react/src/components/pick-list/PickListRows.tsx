import { type MouseEvent, type PointerEvent } from 'react';

import { hasSlot } from '../slot.js';
import { type PickListItem } from './types.js';

type PickListRowsProps = {
  activeId: string | undefined;
  emptyText: string;
  items: readonly PickListItem[];
  label: string;
  listId: string;
  onActivate: (item: PickListItem, event: PointerEvent) => void;
  onPick: (item: PickListItem) => void;
  rowId: (item: PickListItem) => string;
};

/** A press on the list keeps the focus in the field, so the keys work on. */
function keepFocus(event: MouseEvent) {
  event.preventDefault();
}

/**
 * The always-open rows: a listbox named by the field's label, or the empty
 * words in the same room. Never a Tab stop: the field's keys move in it.
 */
export function PickListRows({
  activeId,
  emptyText,
  items,
  label,
  listId,
  onActivate,
  onPick,
  rowId,
}: PickListRowsProps) {
  return (
    <>
      <div
        aria-label={label}
        className="sw-pick-list-list"
        hidden={items.length === 0}
        id={listId}
        onMouseDown={keepFocus}
        role="listbox"
        tabIndex={-1}
      >
        {items.map((item) => (
          <div
            aria-selected={item.id === activeId}
            className="sw-pick-list-item"
            id={rowId(item)}
            key={item.id}
            onClick={() => onPick(item)}
            onPointerMove={(event) => {
              if (item.id !== activeId) onActivate(item, event);
            }}
            role="option"
          >
            <span className="sw-pick-list-words">
              <span className="sw-pick-list-label">{item.label}</span>
              {item.description ? (
                <>
                  {' '}
                  <span className="sw-pick-list-detail">
                    {item.description}
                  </span>
                </>
              ) : null}
            </span>
            {hasSlot(item.end) ? (
              <>
                {' '}
                <span className="sw-pick-list-end">{item.end}</span>
              </>
            ) : null}
          </div>
        ))}
      </div>
      {items.length === 0 ? (
        <p
          aria-hidden="true"
          className="sw-pick-list-empty"
          onMouseDown={keepFocus}
        >
          {emptyText}
        </p>
      ) : null}
    </>
  );
}
