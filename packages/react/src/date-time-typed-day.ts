import { addDays, daysBetween, weekdayOf } from './calendar-month.js';
import { parseDateEntry, type DateEntryPattern } from './date-entry.js';
import { formatDateOnly, isValidDateParts } from './date-only.js';
import {
  monthOfWord,
  monthWords,
  nameKey,
  weekdayWords,
} from './date-time-words.js';

/** What a typed day is read against. */
export type TypedDayContext = {
  locale: string;
  /** The locale's numeric date order, for "12/10" and "12/10/2026". */
  pattern: DateEntryPattern;
  /** The zone's today. */
  today: string;
};

/** A day read from typed words: the day, none typed (null), or words that are no day. */
export type TypedDay = { date: string | null; bad: boolean };

const none: TypedDay = { date: null, bad: false };
const bad: TypedDay = { date: null, bad: true };

/** How far back a day typed with no year may be before it means the coming one. */
export const pastDaysKept = 30;

/** Years ahead a day with no year is looked for in (Feb 29 waits for a leap year). */
const yearsAhead = 8;

/**
 * A day typed with no year: the coming one, since what a field like this
 * sets (a start, an end) looks forward, unless that day was in the last 30
 * days, which a correction may mean. So "jan 5" typed in December is next
 * January, "dec 1" typed on Dec 9 is this Dec 1, "nov 1" is next November,
 * and "feb 29" is the next one there is.
 */
export function comingDay(
  month: number,
  day: number,
  today: string,
): string | null {
  const year = Number(today.slice(0, 4));
  for (
    let candidate = year - 1;
    candidate <= year + yearsAhead;
    candidate += 1
  ) {
    const parts = { year: candidate, month, day };
    if (!isValidDateParts(parts)) continue;
    const date = formatDateOnly(parts);
    if (daysBetween(today, date) >= -pastDaysKept) return date;
  }
  return null;
}

/** A named weekday with no day: the next one, or today if today is that day. */
function nextWeekday(weekday: number, today: string): string {
  return addDays(today, (weekday - weekdayOf(today) + 7) % 7);
}

function dayOf(date: string | null): TypedDay {
  return date === null ? bad : { date, bad: false };
}

/** A day typed in numbers only: "12/10", "12/10/2026", "2026-12-10". */
function numericDay(numbers: string, context: TypedDayContext): TypedDay {
  const groups = numbers.match(/\d+/g) ?? [];
  if (groups.length === 2) {
    const [first, second] = context.pattern.order.filter(
      (part) => part !== 'year',
    );
    const parts = { [first!]: Number(groups[0]), [second!]: Number(groups[1]) };
    return dayOf(comingDay(parts.month!, parts.day!, context.today));
  }
  const date = parseDateEntry(numbers, context.pattern);
  return dayOf(date || null);
}

/** A day typed with its month as a word: "dec 10", "10 dic 2026", "10 de diciembre". */
function namedDay(month: number, numbers: string[], today: string): TypedDay {
  const dayText = numbers.find((group) => group.length <= 2);
  const yearText = numbers.find((group) => group.length === 4);
  if (dayText === undefined || numbers.length !== (yearText ? 2 : 1))
    return bad;
  if (yearText === undefined)
    return dayOf(comingDay(month, Number(dayText), today));
  const parts = { year: Number(yearText), month, day: Number(dayText) };
  return isValidDateParts(parts) ? dayOf(formatDateOnly(parts)) : bad;
}

/**
 * The day in folded words once the time is out: a month's name with a day
 * and maybe a year, numbers in the locale's order, or a weekday's name
 * alone (the next such day). A weekday beside a day says nothing; so does
 * a joining word of three letters or fewer ("de", "at", "las"). Any other
 * word, a second month or a second weekday is no day.
 */
export function takeDay(text: string, context: TypedDayContext): TypedDay {
  const months = monthWords(context.locale);
  const weekdays = weekdayWords(context.locale);
  // A word that names a month and a weekday (Spanish "mar", March and
  // Tuesday) is the month only beside a number and no other month's name.
  const named = new Set<number>();
  const alsoWeekday = new Set<number>();
  const weekdaysNamed = new Set<number>();
  const numbers: string[] = [];
  for (const word of text.split(/[\s,،·]+/)) {
    if (word === '') continue;
    if (/\d/.test(word)) {
      numbers.push(word);
      continue;
    }
    const letters = nameKey(word);
    if (letters === '') continue;
    const weekday = weekdays.get(letters);
    if (weekday !== undefined) weekdaysNamed.add(weekday);
    const month = monthOfWord(letters, months);
    if (month !== null)
      (weekday === undefined ? named : alsoWeekday).add(month);
    else if (weekday === undefined && letters.length > 3) return bad;
  }
  const monthsNamed =
    named.size > 0
      ? named
      : numbers.length > 0
        ? alsoWeekday
        : new Set<number>();
  if (monthsNamed.size > 1) return bad;
  const [month] = monthsNamed;
  if (month !== undefined)
    return namedDay(
      month,
      numbers.join(' ').match(/\d+/g) ?? [],
      context.today,
    );
  if (numbers.length > 0) return numericDay(numbers.join(' '), context);
  if (weekdaysNamed.size > 1) return bad;
  const [weekday] = weekdaysNamed;
  return weekday === undefined
    ? none
    : { date: nextWeekday(weekday, context.today), bad: false };
}
