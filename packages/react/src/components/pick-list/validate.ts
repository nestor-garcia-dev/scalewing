import { isBlankText } from '../../blank-text.js';
import { type PickListProps } from './types.js';

const maxRows = 12;

/** Fails closed on words it cannot name a row by, repeated ids or a bad row count. */
export function assertPickList({
  emptyText,
  items,
  label,
  placeholder,
  rows = 1,
}: PickListProps): void {
  if (isBlankText(label) || isBlankText(emptyText))
    throw new RangeError('PickList label and emptyText must be nonempty');
  if (placeholder !== undefined && isBlankText(placeholder))
    throw new RangeError('PickList placeholder is nonempty when given');
  if (!Number.isInteger(rows) || rows < 1 || rows > maxRows)
    throw new RangeError(
      `PickList rows must be a whole number from 1 to ${maxRows}: ${String(rows)}`,
    );
  if (items.some((item) => isBlankText(item.id) || isBlankText(item.label)))
    throw new RangeError('PickList items need nonempty ids and labels');
  if (
    items.some(
      ({ description }) =>
        description !== undefined && isBlankText(description),
    )
  )
    throw new RangeError('PickList descriptions are nonempty when given');
  if (new Set(items.map((item) => item.id)).size !== items.length)
    throw new RangeError('PickList items need unique ids');
}
