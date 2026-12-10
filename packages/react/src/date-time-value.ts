import { isDateOnly } from './date-only.js';

/**
 * A DateTimeField value, read: nothing, a day alone (the field's first
 * time, such as the start of a store's day) or an instant.
 */
export type DateTimeValue =
  | { kind: 'empty' }
  | { kind: 'day'; date: string }
  | { kind: 'instant'; ms: number };

/**
 * An ISO 8601 instant with its offset: `2026-12-10T11:00:00Z`, seconds and
 * milliseconds optional, `Z` or `±HH:MM`.
 */
const INSTANT =
  /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,3})?)?(?:Z|[+-](\d{2}):(\d{2}))$/;

/** Whether an instant string's fields are all in range (no Feb 30, no 25:00). */
function inRange(match: RegExpExecArray): boolean {
  const [, date, hour, min, sec = '0', offsetHours = '0', offsetMinutes = '0'] =
    match;
  return (
    isDateOnly(date!) &&
    Number(hour) < 24 &&
    Number(min) < 60 &&
    Number(sec) < 60 &&
    Number(offsetHours) <= 14 &&
    Number(offsetMinutes) < 60
  );
}

/** Reads a value: '' for none, `YYYY-MM-DD` for a day alone, or an instant. Null when it is none of them. */
export function parseDateTimeValue(value: string): DateTimeValue | null {
  if (value === '') return { kind: 'empty' };
  if (isDateOnly(value)) return { kind: 'day', date: value };
  const match = INSTANT.exec(value);
  if (match === null || !inRange(match)) return null;
  const ms = Date.parse(value);
  return Number.isNaN(ms) ? null : { kind: 'instant', ms };
}

/** An instant as the field reports it: UTC to the second, `2026-12-10T11:00:00Z`. */
export function formatInstant(ms: number): string {
  return `${new Date(ms).toISOString().slice(0, 19)}Z`;
}

/**
 * Throws a RangeError for a value the field cannot hold: not '', a day or
 * an instant, or a day alone where no first time stands for it.
 */
export function assertDateTimeValue(
  value: string,
  dayAlone: boolean,
): DateTimeValue {
  const parsed = parseDateTimeValue(value);
  if (parsed === null)
    throw new RangeError(
      `DateTimeField value must be '', YYYY-MM-DD or an ISO instant: ${value}`,
    );
  if (parsed.kind === 'day' && !dayAlone)
    throw new RangeError(
      'A DateTimeField value is a day alone only with firstTimeLabel',
    );
  return parsed;
}
