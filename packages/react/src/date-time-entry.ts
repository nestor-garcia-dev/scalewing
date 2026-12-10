import { type DateEntryPattern } from './date-entry.js';
import { zoneName } from './date-time-text.js';
import { takeDay } from './date-time-typed-day.js';
import {
  type DateTimeValue,
  formatInstant,
  parseDateTimeValue,
} from './date-time-value.js';
import { dayPeriodWords, foldText, zoneWords } from './date-time-words.js';
import { instantsAt, resolveWallTime, wallTimeOf } from './zoned-time.js';

/** What a typed entry is read against. */
export type DateTimeEntryContext = {
  locale: string;
  timeZone: string;
  /** The locale's numeric date order, for "12/10" and "12/10/2026". */
  pattern: DateEntryPattern;
  /** The zone's today, for a day typed with no year and a time with no day. */
  today: string;
  /** The words of the first time, which stand for a day alone. */
  firstTimeLabel?: string;
  /** The field's value: a time alone keeps its day, a day alone its time. */
  current: DateTimeValue;
};

/** Something taken out of typed words, and the words left. */
type Typed<T> = { found: T | null; bad: boolean; rest: string };

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Writes every way of saying before or after noon as "am" or "pm" after
 * its time: "6am", "6 a.m.", "6:30 p. m.", "6p", the locale's own words.
 */
function normalizePeriods(text: string, locale: string): string {
  let out = text;
  for (const [mark, word] of Object.entries(dayPeriodWords(locale)))
    if (word !== '' && word !== mark)
      out = out.replace(
        new RegExp(
          `(\\d)\\s*${[...word].map(escapeRegExp).join('[.\\s]*')}\\.?(?=$|[\\s,،])`,
          'gu',
        ),
        `$1 ${mark}`,
      );
  return out
    .replace(/(\d)\s*([ap])\.?\s*m\.?(?=$|[\s,،])/gu, '$1 $2m')
    .replace(/(\d)\s*([ap])(?=$|[\s,،])/gu, '$1 $2m');
}

/**
 * Finds the time in folded words and takes it out: an hour with minutes
 * ("18:00", "6:30 pm") or with "am" or "pm" ("6 am"). A bare number is a
 * day or a year, never a time.
 */
function takeTime(text: string): Typed<number> {
  const pattern = /(?:^|\s)(\d{1,2})(?::(\d{2}))?(?:\s(am|pm))?(?=$|[\s,،])/gu;
  for (const match of text.matchAll(pattern)) {
    const [whole, hourText, minuteText, period] = match;
    if (minuteText === undefined && period === undefined) continue;
    const at = match.index;
    const rest = `${text.slice(0, at)} ${text.slice(at + whole.length)}`;
    const hour = Number(hourText);
    const minute = Number(minuteText ?? '0');
    const twelve = period !== undefined;
    if (minute > 59 || (twelve ? hour < 1 || hour > 12 : hour > 23))
      return { found: null, bad: true, rest };
    const hours = twelve ? (hour % 12) + (period === 'pm' ? 12 : 0) : hour;
    return { found: hours * 60 + minute, bad: false, rest };
  }
  return { found: null, bad: false, rest: text };
}

/** Takes out a zone name the field writes after a repeated time ("1:30 AM EST"). */
function takeZone(text: string, context: DateTimeEntryContext): Typed<string> {
  const names = zoneWords(context.locale, context.timeZone, context.today);
  const words = text.split(/\s+/);
  const found = words.find((word) => names.has(word)) ?? null;
  return {
    found,
    bad: false,
    rest:
      found === null ? text : words.filter((word) => word !== found).join(' '),
  };
}

/**
 * The instant a wall time names on a day. A typed zone name must be the
 * one in force then: it picks between the two of a repeated hour, and one
 * that is not in force (EST in July, or any name in a skipped hour) makes
 * the words no value rather than a guess.
 */
function instantFor(
  date: string,
  minutes: number,
  zone: string | null,
  context: DateTimeEntryContext,
): number | null {
  if (zone === null) return resolveWallTime(date, minutes, context.timeZone);
  return (
    instantsAt(date, minutes, context.timeZone).find(
      (ms) => foldText(zoneName(ms, context.locale, context.timeZone)) === zone,
    ) ?? null
  );
}

/** The day the field's value is on, in its zone, or null with none. */
function currentDay({
  current,
  timeZone,
}: DateTimeEntryContext): string | null {
  if (current.kind === 'day') return current.date;
  if (current.kind === 'instant') return wallTimeOf(current.ms, timeZone).date;
  return null;
}

/**
 * Reads what a person typed into a DateTimeField: a day and a time ("dec
 * 10 6am", "10 dic 18:00", "12/10 6:30 pm", "2026-12-10T06:00"), the
 * field's own words ("Thu, Dec 10, 2026 · 6:00 AM"), the first time's
 * words with a day ("Dec 16 · Store closes"), a day alone (the first time
 * when the field names one, or else the current time on that day), or a
 * time alone (on the current day, or today), a weekday alone ("sat 6pm",
 * the next Saturday), or a whole ISO instant. Month and weekday names are
 * the locale's or English, whatever the case and accents; a day with no
 * year is the coming one (`comingDay`). A time the clocks skip moves
 * forward by the gap; a repeated one is the first, unless a zone name says
 * which. Returns the value to report ('' when blank), or null when the
 * words are not one.
 */
export function parseDateTimeEntry(
  text: string,
  context: DateTimeEntryContext,
): string | null {
  // A whole ISO instant, as the value itself is written.
  const instant = parseDateTimeValue(text.trim());
  if (instant?.kind === 'instant') return formatInstant(instant.ms);
  let words = foldText(text).trim();
  if (words === '') return '';
  const first = context.firstTimeLabel ? foldText(context.firstTimeLabel) : '';
  const firstTyped = first !== '' && words.includes(first);
  if (firstTyped) words = words.replace(first, ' ');
  words = normalizePeriods(
    words.replace(/(\d{4}-\d{2}-\d{2})t(?=\d)/u, '$1 '),
    context.locale,
  );

  const zone = takeZone(words, context);
  const time = takeTime(zone.rest);
  if (time.bad || (time.found !== null && firstTyped)) return null;
  const day = takeDay(time.rest, context);
  if (day.bad || (zone.found !== null && time.found === null)) return null;

  const date = day.date ?? currentDay(context) ?? context.today;
  if (time.found !== null) {
    const ms = instantFor(date, time.found, zone.found, context);
    return ms === null ? null : formatInstant(ms);
  }
  if (day.date === null && !firstTyped) return null;
  if (firstTyped || context.firstTimeLabel) return date;
  if (context.current.kind !== 'instant') return null;
  const { minutes } = wallTimeOf(context.current.ms, context.timeZone);
  return formatInstant(resolveWallTime(date, minutes, context.timeZone));
}
