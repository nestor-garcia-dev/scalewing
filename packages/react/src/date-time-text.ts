import { dateFormatter, formatterDate } from './date-formatters.js';
import { parseDateOnly } from './date-only.js';
import { type DateTimeValue } from './date-time-value.js';
import { instantsAt, wallTimeOf } from './zoned-time.js';

const zonedFormatters = new Map<string, Intl.DateTimeFormat>();

/**
 * Every word the field writes and reads is on the Gregorian calendar in
 * Latin digits, whatever the locale's own (th-TH counts Buddhist years,
 * ar-EG writes Arabic-Indic digits): its value and its typed numbers are
 * Gregorian and Latin, so its words must read back to the same day.
 */
export const gregorianLatin = {
  calendar: 'gregory',
  numberingSystem: 'latn',
} as const satisfies Intl.DateTimeFormatOptions;

/** One shared formatter per locale, zone and options, reading the zone's wall clock. */
function zonedFormatter(
  locale: string,
  timeZone: string,
  options: Intl.DateTimeFormatOptions,
): Intl.DateTimeFormat {
  const key = `${locale}|${timeZone}|${JSON.stringify(options)}`;
  let formatter = zonedFormatters.get(key);
  if (formatter === undefined) {
    formatter = new Intl.DateTimeFormat(locale, {
      ...gregorianLatin,
      ...options,
      timeZone,
    });
    zonedFormatters.set(key, formatter);
  }
  return formatter;
}

/** The zone's short name at an instant, such as "EST" or "GMT-5". */
export function zoneName(ms: number, locale: string, timeZone: string): string {
  return (
    zonedFormatter(locale, timeZone, { timeZoneName: 'short' })
      .formatToParts(ms)
      .find((part) => part.type === 'timeZoneName')?.value ?? ''
  );
}

/**
 * Whether the wall time an instant reads comes twice that day (the hour
 * the clocks fall back), so its words need the zone's name to say which.
 */
export function isRepeatedWallTime(ms: number, timeZone: string): boolean {
  const wall = wallTimeOf(ms, timeZone);
  return instantsAt(wall.date, wall.minutes, timeZone).length > 1;
}

/**
 * A time as the locale writes it on the zone's clock ("6:00 AM", "18:00"),
 * with the zone's name after a time that comes twice that day.
 */
export function formatZonedTime(
  ms: number,
  locale: string,
  timeZone: string,
): string {
  const time = zonedFormatter(locale, timeZone, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(ms);
  return isRepeatedWallTime(ms, timeZone)
    ? `${time} ${zoneName(ms, locale, timeZone)}`
    : time;
}

/** A day as the field shows it, such as "Thu, Dec 10, 2026". */
export function formatFieldDay(date: string, locale: string): string {
  const parts = parseDateOnly(date);
  if (parts === null) return '';
  return dateFormatter(locale, {
    ...gregorianLatin,
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(formatterDate(parts));
}

/** Between a day and its time in the field's words. */
export const dayTimeSeparator = ' · ';

/**
 * A value as the field shows it: "Thu, Dec 10, 2026 · 6:00 AM", or a day
 * alone with the first time's words ("Wed, Dec 16, 2026 · Store closes").
 */
export function formatDateTimeText(
  value: DateTimeValue,
  locale: string,
  timeZone: string,
  firstTimeLabel: string | undefined,
): string {
  if (value.kind === 'empty') return '';
  if (value.kind === 'day') {
    const day = formatFieldDay(value.date, locale);
    return firstTimeLabel ? `${day}${dayTimeSeparator}${firstTimeLabel}` : day;
  }
  const wall = wallTimeOf(value.ms, timeZone);
  return `${formatFieldDay(wall.date, locale)}${dayTimeSeparator}${formatZonedTime(value.ms, locale, timeZone)}`;
}
