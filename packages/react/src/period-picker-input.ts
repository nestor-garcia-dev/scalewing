import { isBlankText } from './blank-text.js';
import { type SelectOption } from './select-list.js';

/**
 * One choice in a period picker's menu: its value, its label, muted words
 * for the days it covers (`span`, such as "Nov 1–28"), and a short muted
 * marker after it (such as "Next" for the coming holiday).
 */
export type PeriodPickerOption = SelectOption & {
  span?: string;
  marker?: string;
};

/** What the field shows while the value is no option: a custom range's words. */
export type PeriodPickerDisplay = { label: string; span?: string };

/** One step button: its name, whether it is at its end, and what a press does. */
export type PeriodPickerStep = {
  label: string;
  onPress: () => void;
  /** At the end: drawn off and a press does nothing, but it stays a Tab stop. */
  disabled?: boolean;
};

export const periodPickerSizes = ['sm', 'md'] as const;
export type PeriodPickerSize = (typeof periodPickerSizes)[number];

/**
 * Refuses a picker it cannot draw, with a `RangeError`: a blank label, no
 * options, a blank or repeated value, blank words, a value that is no
 * option without `display`, a step without a name or press, and an unknown
 * size.
 */
export function assertPeriodPicker(input: {
  label: string;
  options: readonly PeriodPickerOption[];
  value: string;
  display: PeriodPickerDisplay | undefined;
  previous: PeriodPickerStep | undefined;
  next: PeriodPickerStep | undefined;
  size: unknown;
}): void {
  if (isBlankText(input.label))
    throw new RangeError('PeriodPicker label must be non-empty text');
  if (input.options.length === 0)
    throw new RangeError('PeriodPicker needs at least one option');
  const values = new Set<string>();
  for (const option of input.options) {
    if (isBlankText(option.value) || isBlankText(option.label))
      throw new RangeError(
        'PeriodPicker option value and label must be non-empty',
      );
    if (values.has(option.value))
      throw new RangeError(
        `PeriodPicker option values must be unique: ${option.value}`,
      );
    values.add(option.value);
    if (option.span !== undefined && isBlankText(option.span))
      throw new RangeError('PeriodPicker option span must be non-empty text');
    if (option.marker !== undefined && isBlankText(option.marker))
      throw new RangeError('PeriodPicker option marker must be non-empty text');
  }
  if (!values.has(input.value) && input.display === undefined)
    throw new RangeError(
      'A PeriodPicker value that is no option needs display',
    );
  if (input.display !== undefined) {
    if (isBlankText(input.display.label))
      throw new RangeError('PeriodPicker display label must be non-empty text');
    if (input.display.span !== undefined && isBlankText(input.display.span))
      throw new RangeError('PeriodPicker display span must be non-empty text');
  }
  for (const [name, step] of [
    ['previous', input.previous],
    ['next', input.next],
  ] as const) {
    if (step === undefined) continue;
    if (isBlankText(step.label) || typeof step.onPress !== 'function')
      throw new RangeError(`PeriodPicker ${name} needs a label and onPress`);
  }
  if (!(periodPickerSizes as readonly unknown[]).includes(input.size))
    throw new RangeError(`Unknown PeriodPicker size: ${String(input.size)}`);
}

/** The words the field shows: the chosen option's, or the display's. */
export function periodPickerShown(
  options: readonly PeriodPickerOption[],
  value: string,
  display: PeriodPickerDisplay | undefined,
): PeriodPickerDisplay {
  const option = options.find((each) => each.value === value);
  if (option) return { label: option.label, span: option.span };
  return display!;
}
