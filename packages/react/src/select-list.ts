import { type BadgeTone } from './css/css-data.js';

/** A short tag on an option, such as "Cheapest". */
export type SelectOptionBadge = { label: string; tone?: BadgeTone };

export type SelectOption = {
  value: string;
  label: string;
  /** A muted line under the label in the open list, such as "Case of 40 lb". */
  description?: string;
  /**
   * A figure at the option's end, such as a cost, so a list of choices
   * compares down one edge. The closed field shows it, muted, after the
   * label.
   */
  end?: string;
  /** A tag before the figure, in the open list only. */
  badge?: SelectOptionBadge;
  /**
   * Draws the option in the muted colour, for one that is still a choice
   * but counts for less, such as an old cost. It can be chosen. Say why in
   * its `description`: colour is never the only sign.
   */
  muted?: boolean;
};

/** An option with more than its label to draw. */
export function hasSelectDetail(option: SelectOption): boolean {
  return (
    option.description !== undefined ||
    option.end !== undefined ||
    option.badge !== undefined ||
    option.muted === true
  );
}

/** A consumer bug: a detail, when given, has words, and a muted one says why. */
export function assertSelectOptions(options: readonly SelectOption[]): void {
  for (const { label, description, end, badge, muted } of options) {
    for (const words of [description, end, badge?.label])
      if (words !== undefined && words.trim() === '')
        throw new RangeError(`Select option "${label}" has a blank detail`);
    if (muted && description === undefined)
      throw new TypeError(
        `Select option "${label}" is muted and needs a description that says why`,
      );
  }
}

export function selectedSelectIndex(
  options: readonly SelectOption[],
  value: string,
): number {
  const index = options.findIndex((option) => option.value === value);
  return index < 0 ? 0 : index;
}

export function nextSelectIndex(
  current: number,
  delta: number,
  length: number,
): number {
  if (length <= 0) {
    return 0;
  }

  return Math.min(length - 1, Math.max(0, current + delta));
}

export function selectIndexForKey(
  key: string,
  current: number,
  length: number,
): number | null {
  switch (key) {
    case 'ArrowDown':
      return nextSelectIndex(current, 1, length);
    case 'ArrowUp':
      return nextSelectIndex(current, -1, length);
    case 'Home':
      return 0;
    case 'End':
      return Math.max(0, length - 1);
    default:
      return null;
  }
}
