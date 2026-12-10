import {
  type KeyboardEvent,
  type Ref,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { domIdPart } from '../../dom-id-part.js';
import { type TimeSlot } from '../../time-slots.js';

export type TimeListProps = {
  slots: readonly TimeSlot[];
  /** The slot's value the field holds, or none. */
  selected: string | undefined;
  /** The list's heading and name, such as "Time". */
  title: string;
  onChoose: (slot: TimeSlot) => void;
  listRef: Ref<HTMLDivElement>;
};

/** Rows a page key moves through. */
const pageRows = 6;

/** The row a key moves the active one to, or null for a key the list leaves alone. */
function keyTarget(key: string, index: number, count: number): number | null {
  const last = count - 1;
  switch (key) {
    case 'ArrowDown':
      return Math.min(index + 1, last);
    case 'ArrowUp':
      return Math.max(index - 1, 0);
    case 'PageDown':
      return Math.min(index + pageRows, last);
    case 'PageUp':
      return Math.max(index - pageRows, 0);
    case 'Home':
      return 0;
    case 'End':
      return last;
    default:
      return null;
  }
}

/** Scrolls only the list, never the page, so a row sits in its middle. */
function centreIn(list: HTMLElement, row: HTMLElement) {
  const offset =
    row.getBoundingClientRect().top - list.getBoundingClientRect().top;
  list.scrollTop += offset - (list.clientHeight - row.offsetHeight) / 2;
}

/**
 * A day's times beside the calendar: a titled listbox that is one Tab
 * stop, its active row moved by ↑ ↓, Page Up, Page Down, Home and End and
 * chosen by Enter, Space or a press. The chosen time is the selected row;
 * the active one starts there (or at the first) and is kept in view.
 */
export function TimeList({
  slots,
  selected,
  title,
  onChoose,
  listRef,
}: TimeListProps) {
  const titleId = useId();
  const listId = useId();
  const rowId = (slot: TimeSlot) => `${listId}-${domIdPart(slot.value)}`;
  const [activeValue, setActiveValue] = useState(selected);
  const fallback = slots.findIndex((slot) => slot.value === selected);
  const found = slots.findIndex((slot) => slot.value === activeValue);
  const index = found >= 0 ? found : Math.max(fallback, 0);
  const active = slots[index];
  const shownOnce = useRef(false);

  // The chosen time opens in the middle of the list, the times around it
  // in view; after that the active row only moves as far as it must.
  const activeRowId = active ? rowId(active) : undefined;
  useLayoutEffect(() => {
    if (activeRowId === undefined) return;
    const row = document.getElementById(activeRowId);
    const list = row?.parentElement;
    if (!row || !list) return;
    if (shownOnce.current) row.scrollIntoView?.({ block: 'nearest' });
    else centreIn(list, row);
    shownOnce.current = true;
  }, [activeRowId]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!active) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onChoose(active);
      return;
    }
    const next = keyTarget(event.key, index, slots.length);
    if (next === null) return;
    event.preventDefault();
    setActiveValue(slots[next]?.value);
  }

  return (
    <div className="sw-date-time-field-times">
      <span className="sw-date-time-field-times-title" id={titleId}>
        {title}
      </span>
      <div
        aria-activedescendant={activeRowId}
        aria-labelledby={titleId}
        className="sw-date-time-field-list"
        onKeyDown={onKeyDown}
        ref={listRef}
        role="listbox"
        tabIndex={0}
      >
        {slots.map((slot) => (
          <div
            aria-selected={slot.value === selected}
            className="sw-date-time-field-time"
            data-active={slot === active || undefined}
            id={rowId(slot)}
            key={slot.value}
            onClick={() => onChoose(slot)}
            role="option"
          >
            {slot.label}
          </div>
        ))}
      </div>
    </div>
  );
}
