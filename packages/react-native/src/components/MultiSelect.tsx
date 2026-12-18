import { Inline } from './Inline.js';
import { CheckList } from './CheckList.js';
import { Chip } from './Chip.js';
import { LabeledControl } from './LabeledControl.js';
import { SelectGrid, type SelectGridColumns } from './SelectGrid.js';

export type MultiSelectItem = {
  id: string;
  label: string;
  /**
   * A muted line under the label in the `list` variant, and a tile's second
   * line in the `grid` variant; chips omit it.
   */
  detail?: string;
};

export type MultiSelectProps = {
  /** Cells per row in the `grid` variant (default 3); others ignore it. */
  columns?: SelectGridColumns;
  disabled?: boolean;
  error?: string;
  hint?: string;
  items: readonly MultiSelectItem[];
  label: string;
  onChange: (value: string[]) => void;
  /** With `grid`, each pill is `<testID>-<item id>`. */
  testID?: string;
  value: readonly string[];
  /**
   * `chips` (default) wraps checkable pills; `list` stacks full-width rows
   * with a check mark, for a screen whose one question is this choice;
   * `grid` lays equal pills in rows of `columns`, each chosen one filled
   * with the primary action fill, under an eyebrow label, for a step page
   * of several questions. An item with `detail` makes a two-line tile.
   */
  variant?: MultiSelectVariant;
};

export type MultiSelectVariant = 'chips' | 'grid' | 'list';

/** Toggles one id and reports the selection in item order. */
export function toggleSelection(
  items: readonly MultiSelectItem[],
  value: readonly string[],
  id: string,
): string[] {
  const next = new Set(value);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return items.filter((item) => next.has(item.id)).map((item) => item.id);
}

export function MultiSelect({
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
}: MultiSelectProps) {
  const toggle = (id: string) => onChange(toggleSelection(items, value, id));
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
          isSelected={(id) => value.includes(id)}
          items={items}
          onPress={toggle}
          role="checkbox"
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
          onPress={toggle}
          role="checkbox"
          value={value}
        />
      </LabeledControl>
    );
  }
  return (
    <LabeledControl error={error} hint={hint} label={label}>
      <Inline accessibilityLabel={label} gap={2} wrap>
        {items.map((item) => (
          <Chip
            accessibilityRole="checkbox"
            disabled={disabled}
            key={item.id}
            label={item.label}
            onPress={() => toggle(item.id)}
            selected={value.includes(item.id)}
          />
        ))}
      </Inline>
    </LabeledControl>
  );
}
