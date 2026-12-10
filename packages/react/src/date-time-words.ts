import { dateFormatter, formatterDate } from './date-formatters.js';
import { gregorianLatin, zoneName } from './date-time-text.js';
import { startOfDay } from './zoned-time.js';

/**
 * Lower case with the accents and the invisible direction marks gone, so
 * "Sáb" and "sab" read alike, and Arabic words as Intl writes them.
 */
export function foldText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\p{M}\p{Cf}]/gu, '')
    .toLowerCase();
}

/** A name's letters only, as typed words are compared: "dic." reads "dic". */
export function nameKey(name: string): string {
  return foldText(name).replace(/[^\p{L}]/gu, '');
}

const languages = (locale: string) => [locale, 'en'];

/** A formatter for one part of a date, on the Gregorian calendar in Latin digits. */
function partFormatter(locale: string, options: Intl.DateTimeFormatOptions) {
  return dateFormatter(locale, { ...gregorianLatin, ...options });
}

/** Month names in the locale and in English, long and short, by their letters. */
export function monthWords(locale: string): Map<string, number> {
  const words = new Map<string, number>();
  for (const tag of languages(locale))
    for (const month of ['long', 'short'] as const) {
      const format = partFormatter(tag, { month });
      for (let number = 1; number <= 12; number += 1)
        words.set(
          nameKey(
            format.format(formatterDate({ year: 2023, month: number, day: 1 })),
          ),
          number,
        );
    }
  words.delete('');
  return words;
}

/**
 * A month typed as a word: its whole or short name, or the first three
 * letters or more of names that all mean one month. Null otherwise.
 */
export function monthOfWord(
  word: string,
  months: Map<string, number>,
): number | null {
  const exact = months.get(word);
  if (exact !== undefined) return exact;
  if (word.length < 3) return null;
  const found = new Set<number>();
  for (const [name, month] of months)
    if (name.startsWith(word)) found.add(month);
  return found.size === 1 ? [...found][0]! : null;
}

/**
 * Weekday names in the locale and in English, long and short, by their
 * letters, each to its day of the week (0 is Sunday).
 */
export function weekdayWords(locale: string): Map<string, number> {
  const words = new Map<string, number>();
  for (const tag of languages(locale))
    for (const weekday of ['long', 'short'] as const) {
      const format = partFormatter(tag, { weekday });
      // Jan 1 2023 was a Sunday.
      for (let day = 0; day < 7; day += 1)
        words.set(
          nameKey(
            format.format(
              formatterDate({ year: 2023, month: 1, day: day + 1 }),
            ),
          ),
          day,
        );
    }
  words.delete('');
  return words;
}

/** The locale's words for before and after noon, by their letters ("a. m." is "am"). */
export function dayPeriodWords(locale: string): { am: string; pm: string } {
  const format = partFormatter(locale, { hour: 'numeric', hour12: true });
  const period = (hour: number) =>
    nameKey(
      format
        .formatToParts(
          formatterDate({ year: 2023, month: 1, day: 1 }).setUTCHours(hour),
        )
        .find((part) => part.type === 'dayPeriod')?.value ?? '',
    );
  return { am: period(1), pm: period(13) };
}

/**
 * The zone's short names through the year around a day, folded ("est",
 * "edt", "gmt-5"), so a typed time can say which of a repeated hour it is.
 */
export function zoneWords(
  locale: string,
  timeZone: string,
  around: string,
): Set<string> {
  const start = startOfDay(around, timeZone);
  const month = 31 * 24 * 60 * 60_000;
  const words = new Set<string>();
  for (let step = -6; step <= 6; step += 1)
    words.add(foldText(zoneName(start + step * month, locale, timeZone)));
  words.delete('');
  return words;
}
