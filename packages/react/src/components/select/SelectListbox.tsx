import {
  useRef,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from 'react';

import { cx } from '../../class-names.js';
import { selectTriggerWidthVariable } from '../../css/css-select.js';
import { hasSelectDetail, type SelectOption } from '../../select-list.js';
import { useAnchorWidth } from '../use-anchor-width.js';
import { useAnchoredPopover } from '../use-anchored-popover.js';
import { SelectOptionDetail } from './SelectOptionDetail.js';

function SelectListOption({
  action = false,
  active,
  children,
  id,
  onCommit,
  onHighlight,
  selected,
}: {
  action?: boolean;
  active: boolean;
  children: ReactNode;
  id: string;
  onCommit: () => void;
  onHighlight: () => void;
  selected: boolean;
}) {
  return (
    <div
      aria-selected={selected}
      className={cx('sw-select-option', action && 'sw-select-action')}
      data-active={active ? 'true' : undefined}
      id={id}
      onClick={onCommit}
      onPointerDown={(event: PointerEvent<HTMLDivElement>) => {
        event.preventDefault();
      }}
      onPointerMove={onHighlight}
      role="option"
    >
      {children}
    </div>
  );
}

type SelectListboxProps = {
  /** The trailing command's label, after the options; never the value. */
  actionLabel?: string;
  /** The trigger the list opens beside, and is at least as wide as. */
  anchorRef: RefObject<HTMLElement | null>;
  /** The Select's root: a press inside it never dismisses the list. */
  rootRef: RefObject<HTMLElement | null>;
  /** A press outside the Select. */
  onDismiss: () => void;
  highlight: number;
  id: string;
  labelId: string;
  optionIdPrefix: string;
  options: readonly SelectOption[];
  value: string;
  onCommit: (index: number) => void;
  onHighlight: (index: number) => void;
  /** The words of the option at an index; its label and details by default. */
  optionContent?: (index: number) => ReactNode;
};

/**
 * The open list: one option per value, then the optional action as the last
 * item (index `options.length`). The trigger keeps DOM focus and points at
 * the highlighted item with `aria-activedescendant`. The list is on the
 * popover layer beside the trigger, so a scrolling or clipping ancestor (a
 * Table's scroll box, a bounded card) never cuts it off, and it is at least
 * as wide as the trigger.
 */
export function SelectListbox({
  actionLabel,
  anchorRef,
  rootRef,
  onDismiss,
  highlight,
  id,
  labelId,
  optionIdPrefix,
  options,
  value,
  onCommit,
  onHighlight,
  optionContent,
}: SelectListboxProps) {
  const listRef = useRef<HTMLDivElement>(null);
  // Its least width first, so the first placement measures it.
  useAnchorWidth(listRef, anchorRef, selectTriggerWidthVariable);
  useAnchoredPopover(listRef, anchorRef, rootRef, onDismiss, {
    align: 'start',
    flipInline: true,
  });
  const actionIndex = options.length;
  const detailed = !optionContent && options.some(hasSelectDetail);
  return (
    <div
      aria-labelledby={labelId}
      className={cx('sw-select-list', detailed && 'sw-select-list-detailed')}
      id={id}
      ref={listRef}
      role="listbox"
    >
      {options.map((option, index) => (
        <SelectListOption
          active={index === highlight}
          id={`${optionIdPrefix}-${index}`}
          key={option.value}
          onCommit={() => onCommit(index)}
          onHighlight={() => onHighlight(index)}
          selected={option.value === value}
        >
          {optionContent ? (
            optionContent(index)
          ) : detailed ? (
            <SelectOptionDetail option={option} />
          ) : (
            option.label
          )}
        </SelectListOption>
      ))}
      {actionLabel === undefined ? null : (
        <SelectListOption
          action
          active={highlight === actionIndex}
          id={`${optionIdPrefix}-${actionIndex}`}
          onCommit={() => onCommit(actionIndex)}
          onHighlight={() => onHighlight(actionIndex)}
          selected={false}
        >
          {actionLabel}
        </SelectListOption>
      )}
    </div>
  );
}
