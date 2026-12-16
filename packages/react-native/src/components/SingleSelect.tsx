import { Inline } from './Inline.js';
import { CheckList } from './CheckList.js';
import { Chip } from './Chip.js';
import { LabeledControl } from './LabeledControl.js';
import { SelectGrid, type SelectGridColumns } from './SelectGrid.js';

export type SingleSelectItem = {
  id: string;
  label: string;
  /**
   * A muted line under the label in the `list` variant, and a tile's second
   * line in the `grid` variant; chips omit it.
   */
  detail?: string;
  /**
   * This option can't be chosen now: dimmed, announced unavailable, and
   * still read with its detail, which may say why.
   */
  disabled?: boolean;
};

export type SingleSelectVariant = 'chips' | 'grid' | 'list';

export type SingleSelectProps = {
  /** Cells per row in the `grid` variant (default 3); others ignore it. */
  columns?: SelectGridColumns;
  disabled?: boolean;
  error?: string;
  hint?: string;
  items: readonly SingleSelectItem[];
  label: string;
  onChange: (value: string) => void;
  /** With `grid`, each pill is `<testID>-<item id>`. */
  testID?: string;
  /** The selected item id, or the empty string for no selection. */
  value: string;
  /**
   * `chips` (default) wraps radio pills; `list` stacks full-width radio rows
   * with a check mark, for a screen whose one question is this choice;
   * `grid` lays equal pills in rows of `columns`, the chosen one filled
   * with the primary action fill, under an eyebrow label, for a step page
   * of several questions. An item with `detail` makes a two-line tile.
   */
  variant?: SingleSelectVariant;
};

/**
 * A labeled group of radios for one choice among more options than a
 * SegmentedControl can show. Pressing the selected option again is a no-op.
 */
export function SingleSelect({
  columns = 3,
  disabled = false,
  error,
  hint,
  items,
  label,
  onChange,
  testID,
  value,
  variant = 'chips',
}: SingleSelectProps) {
  const choose = (id: string) => {
    if (id !== value) onChange(id);
  };
  if (variant === 'grid') {
    return (
      <LabeledControl
        error={error}
        hint={hint}
        label={label}
        labelTone="eyebrow"
      >
        <SelectGrid
          accessibilityLabel={label}
          columns={columns}
          disabled={disabled}
          isSelected={(id) => id === value}
          items={items}
          onPress={choose}
          role="radio"
          testID={testID}
        />
      </LabeledControl>
    );
  }
  if (variant === 'list') {
    return (
      <LabeledControl error={error} hint={hint} label={label}>
        <CheckList
          disabled={disabled}
          items={items}
          label={label}
          onPress={choose}
          role="radio"
          value={value ? [value] : []}
        />
      </LabeledControl>
    );
  }
  return (
    <LabeledControl error={error} hint={hint} label={label}>
      <Inline
        accessibilityLabel={label}
        accessibilityRole="radiogroup"
        gap={2}
        wrap
      >
        {items.map((item) => (
          <Chip
            accessibilityRole="radio"
            disabled={disabled || item.disabled === true}
            key={item.id}
            label={item.label}
            onPress={() => choose(item.id)}
            selected={item.id === value}
          />
        ))}
      </Inline>
    </LabeledControl>
  );
}
