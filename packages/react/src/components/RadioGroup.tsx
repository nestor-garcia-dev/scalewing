'use client';

import { useId } from 'react';

import { cx } from '../class-names.js';
import {
  assertChoiceDensity,
  type ChoiceDensity,
  radioGroupCompactClass,
} from '../css/choice-row.js';
import {
  radioGridClass,
  type RadioGridColumns,
  radioGridColumnCounts,
  type RadioGroupVariant,
  radioGroupVariants,
} from '../css/css-radio-group-grid.js';
import { isOneOf } from '../is-one-of.js';
import { FieldErrorRegion } from './FieldErrorRegion.js';
import {
  RadioGroupOptionLabel,
  type RadioGroupOption,
} from './radio-group/RadioGroupOptionLabel.js';
import {
  assertRadioGroupDescriptionLayout,
  type RadioGroupDescriptionLayout,
} from './radio-group/radio-group-description-layout.js';
import { radioTabStopValue } from '../tab-stop.js';

export type { RadioGridColumns, RadioGroupOption, RadioGroupVariant };
export { radioGridColumnCounts, radioGroupVariants };
export {
  radioGroupDescriptionLayouts,
  type RadioGroupDescriptionLayout,
} from './radio-group/radio-group-description-layout.js';

export type RadioGroupProps = {
  legend: string;
  /**
   * Keeps the legend for assistive technology without drawing it, for a
   * group a visible heading already names (a form step's title that asks
   * the same question). The group keeps its name; nothing else moves up.
   */
  legendVisuallyHidden?: boolean;
  value: string;
  onChange: (value: string) => void;
  options: readonly RadioGroupOption[];
  required?: boolean;
  disabled?: boolean;
  description?: string;
  error?: string;
  /**
   * Where an option's description goes. `auto` (default): at the row's
   * inline end while it fits beside the label, on a second line under the
   * label when it does not or below md. `stacked`: always on a second line,
   * starting under the label's words, so a long description (what a role
   * may do, say) stays beside its radio on a wide screen. An unknown
   * layout throws a `RangeError`.
   */
  descriptionLayout?: RadioGroupDescriptionLayout;
  /**
   * `compact` (opt-in) draws each option's row 36 px tall on a fine
   * pointer, for a list of options in a sheet; a touch screen keeps the
   * 44 px target. `comfortable` (default) is the md control height. An
   * unknown density throws a `RangeError`.
   */
  density?: ChoiceDensity;
  /**
   * `rows` (default) is a list of radios. `grid` draws the same radios as
   * equal pills in `columns`, the chosen one filled with the primary
   * action's fill, under an eyebrow legend, for a page that asks several
   * short questions; an option with a `description` is a two-line tile.
   * A grid is always the md control height, so it takes no `density`,
   * `descriptionLayout` or option `icon` (a `TypeError`).
   */
  variant?: RadioGroupVariant;
  /**
   * Cells per row in a `grid` (2 to 7, default 3). A narrow group drops
   * columns so words stay whole. Only with `variant="grid"` (a
   * `TypeError` otherwise); another number throws a `RangeError`.
   */
  columns?: RadioGridColumns;
};

function assertVariant(
  props: Pick<
    RadioGroupProps,
    'columns' | 'density' | 'descriptionLayout' | 'options' | 'variant'
  >,
): void {
  const { columns, variant = 'rows' } = props;
  if (!isOneOf(radioGroupVariants, variant))
    throw new RangeError(`Unknown RadioGroup variant: ${String(variant)}`);
  if (
    columns !== undefined &&
    !(radioGridColumnCounts as readonly unknown[]).includes(columns)
  )
    throw new RangeError(`Unknown RadioGroup columns: ${String(columns)}`);
  if (variant === 'rows') {
    if (columns !== undefined)
      throw new TypeError('RadioGroup columns are for variant="grid"');
    return;
  }
  if (
    (props.density ?? 'comfortable') !== 'comfortable' ||
    (props.descriptionLayout ?? 'auto') !== 'auto' ||
    props.options.some((option) => option.icon)
  )
    throw new TypeError(
      'A grid RadioGroup takes no density, descriptionLayout or option icon',
    );
}

export function RadioGroup({
  legend,
  legendVisuallyHidden = false,
  value,
  onChange,
  options,
  required = false,
  disabled = false,
  description,
  error,
  descriptionLayout = 'auto',
  density = 'comfortable',
  variant = 'rows',
  columns,
}: RadioGroupProps) {
  assertVariant({ columns, density, descriptionLayout, options, variant });
  assertRadioGroupDescriptionLayout(descriptionLayout);
  assertChoiceDensity('RadioGroup', density);
  const name = useId();
  const descriptionId = useId();
  const errorId = useId();
  const describedBy = [
    description ? descriptionId : null,
    error ? errorId : null,
  ]
    .filter((id) => id !== null)
    .join(' ');
  const values = options.map((option) => option.value);

  if (options.length === 0 || values.some((option) => option === ''))
    throw new RangeError('options must have nonempty values');
  if (new Set(values).size !== values.length)
    throw new RangeError('options must have unique values');
  if (value !== '' && !values.includes(value))
    throw new RangeError('value must match an option or be empty');
  const entry = radioTabStopValue(options, value);

  return (
    <fieldset
      aria-describedby={describedBy || undefined}
      aria-invalid={Boolean(error)}
      className={cx(
        'sw-radio-group',
        descriptionLayout === 'stacked' && 'sw-radio-group-stacked',
        density === 'compact' && radioGroupCompactClass,
        variant === 'grid' && 'sw-radio-group-grid',
        variant === 'grid' && radioGridClass(columns ?? 3),
      )}
      disabled={disabled}
    >
      <legend
        className={cx(
          'sw-radio-group-legend',
          legendVisuallyHidden && 'sw-sr-only',
        )}
      >
        {legend}
      </legend>
      {description ? (
        <span className="sw-radio-group-description" id={descriptionId}>
          {description}
        </span>
      ) : null}
      <span className="sw-radio-group-options">
        {options.map((option) => (
          <RadioGroupOptionLabel
            checked={value === option.value}
            key={option.value}
            name={name}
            onSelect={() => {
              if (!disabled && !option.disabled) onChange(option.value);
            }}
            option={option}
            required={required}
            isTabStop={option.value === entry}
          />
        ))}
      </span>
      <FieldErrorRegion
        className="sw-radio-group-error"
        id={errorId}
        message={error}
      />
    </fieldset>
  );
}
