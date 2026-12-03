'use client';

import {
  type MouseEvent,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { useDialogCloseRequests } from './dialog-close-requests.js';
import { LiveRegion } from './LiveRegion.js';
import { PaletteList } from './command-palette/PaletteList.js';
import { useActiveRow } from './use-active-row.js';
import { usePaletteShortcut } from './command-palette/shortcut.js';
import {
  type CommandPaletteItem,
  type CommandPaletteProps,
} from './command-palette/types.js';
import { assertCommandPalette } from './command-palette/validate.js';

export {
  commandPaletteShortcuts,
  type CommandPaletteGroup,
  type CommandPaletteItem,
  type CommandPaletteProps,
  type CommandPaletteShortcut,
} from './command-palette/types.js';

/** The words the status says: loading, nothing found, or the count. */
function statusWords(
  { countText, emptyText, loading, loadingText }: CommandPaletteProps,
  count: number,
): string {
  if (loading) return loadingText ?? '';
  if (count === 0) return emptyText;
  return countText?.(count) ?? '';
}

/**
 * A search over the product, on the top layer: a modal dialog named by
 * `label` holding a field (an ARIA combobox) over an always-open listbox of
 * grouped results. ↑ and ↓ move the active row (wrapping), Enter chooses
 * it; Escape, a press outside or the shortcut again close it, and focus
 * returns to where it was. With `shortcut="mod+k"` ⌘K or Ctrl+K opens it
 * from anywhere but another text field. Invalid words or groups throw a
 * `RangeError`.
 */
export function CommandPalette(props: CommandPaletteProps) {
  assertCommandPalette(props);
  const {
    groups,
    hint,
    label,
    loading = false,
    loadingText,
    onOpenChange,
    onQueryChange,
    open,
    placeholder,
    query,
    shortcut,
  } = props;
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<Element | null>(null);
  // Each opening and closing starts the active row over at the first item.
  const [shownOpen, setShownOpen] = useState(open);
  const items = groups.flatMap((group) => group.items);
  const {
    active,
    activeRowId,
    forgetPointer,
    onFieldKeyDown,
    onRowPointerMove,
    reset,
    rowId,
  } = useActiveRow({ listId, onChoose: choose, rows: items });
  if (shownOpen !== open) {
    setShownOpen(open);
    reset();
  }
  // A chosen item's action, run once the dialog has really closed, so it
  // can move focus to the page.
  const pendingRef = useRef<(() => void) | null>(null);
  const { nodeRef, handlers } = useDialogCloseRequests({
    open,
    onClose: () => onOpenChange(false),
  });

  usePaletteShortcut(
    shortcut,
    () => inputRef.current,
    () => onOpenChange(!open),
  );

  // Opening remembers where focus was (before the dialog takes it), then,
  // once the dialog is shown, selects the field's words so typing replaces
  // them. Closing hands focus back unless a chosen item moved it elsewhere.
  useLayoutEffect(() => {
    if (open) openerRef.current = document.activeElement;
  }, [open]);

  useEffect(() => {
    if (open) {
      forgetPointer();
      inputRef.current?.focus();
      inputRef.current?.select();
      return;
    }
    const pending = pendingRef.current;
    pendingRef.current = null;
    pending?.();
    const opener = openerRef.current;
    openerRef.current = null;
    const focus = document.activeElement;
    const lost =
      !focus ||
      focus === document.body ||
      (nodeRef.current?.contains(focus) ?? false);
    if (lost && opener instanceof HTMLElement && opener.isConnected)
      opener.focus();
  }, [forgetPointer, open, nodeRef]);

  function choose(item: CommandPaletteItem) {
    pendingRef.current = item.onSelect;
    onOpenChange(false);
  }

  // A press anywhere but the field keeps focus in it, so the keys work on.
  function keepFocus(event: MouseEvent<HTMLDivElement>) {
    if (event.target !== inputRef.current) event.preventDefault();
  }

  const status = statusWords(props, items.length);
  const showEmpty = !loading && items.length === 0;
  return (
    <dialog
      ref={nodeRef}
      aria-label={label}
      className="sw-command-palette"
      {...handlers}
    >
      {open ? (
        <div className="sw-command-palette-body" onMouseDown={keepFocus}>
          <input
            aria-activedescendant={activeRowId}
            aria-autocomplete="list"
            aria-controls={listId}
            aria-expanded={items.length > 0}
            aria-label={label}
            autoComplete="off"
            className="sw-command-palette-field"
            onChange={(event) => {
              reset();
              onQueryChange(event.target.value);
            }}
            onKeyDown={onFieldKeyDown}
            placeholder={placeholder}
            ref={inputRef}
            role="combobox"
            spellCheck={false}
            type="text"
            value={query}
          />
          <PaletteList
            activeId={active?.id}
            groups={groups}
            label={label}
            listId={listId}
            onActivate={onRowPointerMove}
            onChoose={choose}
            rowId={rowId}
          />
          {loading || showEmpty ? (
            <p aria-hidden="true" className="sw-command-palette-message">
              {loading ? loadingText : props.emptyText}
            </p>
          ) : null}
          <LiveRegion visuallyHidden>{status}</LiveRegion>
          {hint ? <p className="sw-command-palette-hint">{hint}</p> : null}
        </div>
      ) : null}
    </dialog>
  );
}
