import {
  defaultDateFieldLabels,
  type DateFieldLabels,
} from './date-field-labels.js';

/**
 * Words the DateTimeField control speaks or shows on its own: its
 * calendar's (as DateField's, less the typed date's placeholder letters)
 * and its list of times. Products pass their translations; month, weekday
 * and time words come from `Intl`.
 */
export type DateTimeFieldLabels = Omit<
  DateFieldLabels,
  'dayPlaceholder' | 'monthPlaceholder' | 'yearPlaceholder'
> & {
  /** The list of times' heading and name, such as "Time". */
  time: string;
};

export const defaultDateTimeFieldLabels: DateTimeFieldLabels = {
  chooseDate: 'Choose date and time',
  previousMonth: defaultDateFieldLabels.previousMonth,
  nextMonth: defaultDateFieldLabels.nextMonth,
  month: defaultDateFieldLabels.month,
  year: defaultDateFieldLabels.year,
  today: defaultDateFieldLabels.today,
  clear: defaultDateFieldLabels.clear,
  invalidEntry: 'Enter a date and a time.',
  outOfRange: defaultDateFieldLabels.outOfRange,
  required: defaultDateFieldLabels.required,
  time: 'Time',
};

/** Consumer labels over the English defaults; empty strings fail closed. */
export function resolveDateTimeFieldLabels(
  labels: Partial<DateTimeFieldLabels> = {},
): DateTimeFieldLabels {
  const resolved = { ...defaultDateTimeFieldLabels, ...labels };
  for (const [key, text] of Object.entries(resolved))
    if (typeof text !== 'string' || text.trim() === '')
      throw new RangeError(`labels.${key} must be non-empty text`);
  return resolved;
}
