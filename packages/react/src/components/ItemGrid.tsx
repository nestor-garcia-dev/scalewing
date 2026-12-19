'use client';

import { memo, useLayoutEffect, useRef, type FocusEvent } from 'react';

import { isBlankText } from '../blank-text.js';
import { itemGridCellClass, itemGridMenuClass } from '../css/css-item-grid.js';
import { ActionMenuButton } from './action-menu/ActionMenuButton.js';
import { GlyphTile, type GlyphTileHue } from './GlyphTile.js';
import { Text } from './Text.js';

/** One thing a cell can do, a command in the menu it opens. */
export type ItemGridAction = {
  name: string;
  label: string;
  /** Draws the command in the danger colour, such as Remove. */
  destructive?: boolean;
};

export type ItemGridItem = {
  id: string;
  label: string;
  /**
   * What the cell is read as, when the label alone is not enough, such as
   * "Tigres, Division 1": keep the label's words in it. Defaults to the
   * label.
   */
  accessibilityLabel?: string;
  /**
   * A round mark before the label: 1 to 3 letters (a `RangeError`
   * otherwise) and a categorical tone.
   */
  mark?: { initials: string; tone?: GlyphTileHue };
};

export type ItemGridProps = {
  /** What the list holds, for assistive technology, such as "Division 1 teams". */
  label: string;
  items: readonly ItemGridItem[];
  /**
   * The commands in a cell's menu, at least one. It runs on each cell's
   * render, so keep it pure and cheap. Keep it and `onAction` stable
   * (`useCallback`) so unchanged cells skip their render; `items` may be
   * rebuilt freely, since cells compare what they show.
   */
  actions: (id: string) => readonly ItemGridAction[];
  onAction: (id: string, action: string) => void;
  /**
   * The last cell left while it held the focus: place it, such as on the
   * row that adds one. While cells are left the grid moves it itself.
   */
  onEmptied?: () => void;
};

type CellProps = Pick<ItemGridProps, 'actions' | 'onAction'> & {
  item: ItemGridItem;
};

/** Whether a cell would draw and behave the same, item by item content. */
function sameCell(previous: CellProps, next: CellProps): boolean {
  return (
    previous.actions === next.actions &&
    previous.onAction === next.onAction &&
    previous.item.id === next.item.id &&
    previous.item.label === next.item.label &&
    previous.item.accessibilityLabel === next.item.accessibilityLabel &&
    previous.item.mark?.initials === next.item.mark?.initials &&
    previous.item.mark?.tone === next.item.mark?.tone
  );
}

const ItemCell = memo(function ItemCell({
  actions,
  item,
  onAction,
}: CellProps) {
  const commands = actions(item.id);
  if (commands.length === 0)
    throw new RangeError('ItemGrid actions gives every item a command');
  const name = item.accessibilityLabel ?? item.label;
  if (isBlankText(item.label) || isBlankText(name))
    throw new RangeError('ItemGrid items need a nonempty label');
  return (
    <ActionMenuButton
      align="start"
      className={itemGridMenuClass}
      // The whole name, which the cell may cut. The menu already has it as
      // its own name, so it is not read twice.
      header={<span aria-hidden="true">{item.label}</span>}
      items={commands.map((command) => ({
        id: command.name,
        label: command.label,
        destructive: command.destructive,
        onSelect: () => onAction(item.id, command.name),
      }))}
      label={name}
      triggerClassName={itemGridCellClass}
    >
      {item.mark ? (
        <GlyphTile hue={item.mark.tone ?? 'neutral'} shape="round" size="sm">
          {item.mark.initials}
        </GlyphTile>
      ) : null}
      <Text as="span" maxLines={2} variant="label">
        {item.label}
      </Text>
    </ActionMenuButton>
  );
}, sameCell);

/** Whether nothing holds the focus, or only a dialog that has closed. */
function focusIsLost(): boolean {
  const active = document.activeElement;
  return (
    !active ||
    active === document.body ||
    active.closest('dialog:not([open])') !== null
  );
}

/** The open dialog an element is in, unless the list is in it too. */
function dialogOver(
  list: HTMLElement | null,
  element: Element | null,
): Element | null {
  const dialog = element?.closest('dialog[open]') ?? null;
  return dialog?.contains(list) ? null : dialog;
}

/**
 * Things to open, as cells two to a row (one in a narrow grid): a round
 * mark and a name on a quiet fill, each a button that opens the menu of
 * what can be done with it. For a list the person edits, such as a new
 * season's teams. When a command takes the focused cell away, at once or
 * after a dialog that asked, the focus moves to the cell now in its place,
 * or the last one. Native's twin opens the consumer's action sheet instead.
 */
export function ItemGrid({
  actions,
  items,
  label,
  onAction,
  onEmptied,
}: ItemGridProps) {
  if (isBlankText(label)) throw new RangeError('ItemGrid needs a label');
  const list = useRef<HTMLUListElement>(null);
  /**
   * The cell that holds the focus, and its place as the list now stands.
   * It is kept while a dialog the cell opened has the focus. It can outlive
   * a menu that Tab or a press outside closed, which React reports no blur
   * for; that is harmless, as the focus is only ever moved when it is lost.
   */
  const held = useRef<{ id: string; index: number } | null>(null);

  useLayoutEffect(() => {
    const place = held.current;
    if (!place) return;
    const index = items.findIndex((item) => item.id === place.id);
    if (index >= 0) {
      place.index = index;
      return;
    }
    let waitingFor: Element | null = null;
    const settle = () => {
      // A dialog that asked is still open (or the one under it is): it gives
      // the focus back as it closes, to a cell that is gone.
      waitingFor = dialogOver(list.current, document.activeElement);
      if (waitingFor) {
        waitingFor.addEventListener('close', settle, { once: true });
        return;
      }
      held.current = null;
      if (!focusIsLost()) return;
      if (items.length === 0) {
        onEmptied?.();
        return;
      }
      const cells = list.current?.querySelectorAll<HTMLButtonElement>(
        `.${itemGridCellClass}`,
      );
      cells?.[Math.min(place.index, items.length - 1)]?.focus();
    };
    settle();
    return () => waitingFor?.removeEventListener('close', settle);
  }, [items, onEmptied]);

  function onBlur({ relatedTarget }: FocusEvent<HTMLUListElement>) {
    // Still here, in a dialog a command opened, or in another window.
    if (
      relatedTarget instanceof Element
        ? list.current?.contains(relatedTarget) ||
          dialogOver(list.current, relatedTarget)
        : !document.hasFocus()
    )
      return;
    held.current = null;
  }

  return (
    <div className="sw-item-grid">
      {/* The role stays in Safari, which drops an unmarked list's. */}
      <ul
        aria-label={label}
        className="sw-item-grid-list"
        onBlur={onBlur}
        ref={list}
        role="list"
      >
        {items.map((item, index) => (
          <li
            className="sw-item-grid-item"
            key={item.id}
            onFocus={() => {
              held.current = { id: item.id, index };
            }}
          >
            <ItemCell actions={actions} item={item} onAction={onAction} />
          </li>
        ))}
      </ul>
    </div>
  );
}
