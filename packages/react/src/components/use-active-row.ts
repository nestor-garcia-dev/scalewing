'use client';

import {
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { domIdPart } from '../dom-id-part.js';

/** The row `step` away from `index` in a list of `count`, wrapping at its ends. */
export function wrappedIndex(
  index: number,
  step: 1 | -1,
  count: number,
): number {
  return (index + step + count) % count;
}

/** Nothing reported yet, so the first report always goes out. */
const unreported = Symbol('unreported');

/**
 * Reports the active row's id to `onReport` once per change, never late.
 * A move that starts in a key or pointer handler is reported from that
 * handler (`report`), so the consumer's state changes in the same commit
 * as the rows'. A change that starts in the consumer's render (new rows or
 * new words) is derived during that render and reported from a layout
 * effect, which React runs and flushes before the browser paints and
 * before any press or key reaches the page: no frame and no handler ever
 * sees the previous row. A passive effect ran after paint, one commit late.
 */
function useActiveReport(
  activeId: string | undefined,
  onReport: ((id: string | undefined) => void) | undefined,
) {
  const reported = useRef<string | undefined | typeof unreported>(unreported);
  const latest = useRef(onReport);
  useLayoutEffect(() => {
    latest.current = onReport;
    if (reported.current === activeId) return;
    reported.current = activeId;
    onReport?.(activeId);
  });
  return (id: string | undefined) => {
    if (reported.current === id) return;
    reported.current = id;
    latest.current?.(id);
  };
}

/**
 * The active row of an always-open listbox under a field that keeps the
 * focus (CommandPalette, PickList): the first row until the keys or the
 * pointer move it, held by its id so it stays the same row when the rows
 * change under it, and the first again when it leaves them. ↑ and ↓ wrap,
 * Enter chooses, and the active row is kept in view. `onActiveChange`, when
 * given, hears the active row's id as it changes and once at the start
 * (`undefined` with no rows), never a commit late (`useActiveReport`).
 */
export function useActiveRow<Row extends { id: string }>({
  listId,
  onActiveChange,
  onChoose,
  rows,
}: {
  listId: string;
  onActiveChange?: (id: string | undefined) => void;
  onChoose: (row: Row) => void;
  rows: readonly Row[];
}) {
  const [activeId, setActiveId] = useState<string>();
  const pointerAt = useRef<{ x: number; y: number } | null>(null);
  const active = rows.find((row) => row.id === activeId) ?? rows[0];
  const rowId = (row: Row) => `${listId}-${domIdPart(row.id)}`;
  const report = useActiveReport(active?.id, onActiveChange);

  /** Moves the active row from a handler and reports it in the same batch. */
  function activate(id: string | undefined) {
    setActiveId(id);
    report(id);
  }

  const forgetPointer = useCallback(() => {
    pointerAt.current = null;
  }, []);

  const activeRowId = active ? rowId(active) : undefined;
  const firstActive = active !== undefined && active === rows[0];
  useEffect(() => {
    if (!activeRowId) return;
    // The first row brings a caption above it back into view too.
    const list = document.getElementById(listId);
    if (firstActive && list) list.scrollTop = 0;
    else
      document
        .getElementById(activeRowId)
        ?.scrollIntoView?.({ block: 'nearest' });
  }, [activeRowId, firstActive, listId]);

  function move(step: 1 | -1) {
    if (rows.length === 0) return;
    const index = active ? rows.indexOf(active) : -1;
    activate(rows[wrappedIndex(index, step, rows.length)]?.id);
  }

  return {
    active,
    activeRowId,
    rowId,
    /** The first row is active again, as when the field's words change. */
    reset: () => setActiveId(undefined),
    /** Forgets where the pointer was, as when the list is shown anew. */
    forgetPointer,
    onFieldKeyDown(event: KeyboardEvent<HTMLInputElement>) {
      // A key typed into an input method (Safari reports it as keyCode 229).
      if (event.nativeEvent.isComposing || event.keyCode === 229) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        move(event.key === 'ArrowDown' ? 1 : -1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        // A held Enter, such as the one that opened the list, never picks.
        if (active && !event.repeat) onChoose(active);
      }
    },
    onRowPointerMove(row: Row, event: PointerEvent) {
      // A list scrolled under a still pointer reports a move with no movement.
      const last = pointerAt.current;
      pointerAt.current = { x: event.clientX, y: event.clientY };
      if (last && last.x === event.clientX && last.y === event.clientY) return;
      activate(row.id);
    },
  };
}
