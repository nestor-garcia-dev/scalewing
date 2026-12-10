import { formatDateOnly, parseDateOnly } from './date-only.js';

/** A wall clock reading in a time zone: its calendar day and minutes past midnight. */
export type WallTime = {
  /** `YYYY-MM-DD`. */
  date: string;
  /** 0 to 1439. */
  minutes: number;
};

const minute = 60_000;
const day = 24 * 60 * minute;

const zoneFormatters = new Map<string, Intl.DateTimeFormat>();

/**
 * One numeric formatter per zone, reading every field of an instant on the
 * zone's wall clock in a 24-hour cycle. Building one is slow and a time
 * list reads dozens of instants.
 */
function zoneFormatter(timeZone: string): Intl.DateTimeFormat {
  let formatter = zoneFormatters.get(timeZone);
  if (formatter === undefined) {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
    zoneFormatters.set(timeZone, formatter);
  }
  return formatter;
}

/** Throws a RangeError for a name that is not an IANA time zone `Intl` knows. */
export function assertTimeZone(timeZone: string): void {
  if (typeof timeZone !== 'string' || timeZone.trim() === '')
    throw new RangeError('timeZone must be an IANA time zone name');
  try {
    zoneFormatter(timeZone);
  } catch {
    throw new RangeError(`Unknown time zone: ${timeZone}`);
  }
}

/** The zone's wall clock fields of an instant, in whole numbers. */
function wallFields(ms: number, timeZone: string) {
  const fields = { year: 0, month: 0, day: 0, hour: 0, minute: 0, second: 0 };
  for (const part of zoneFormatter(timeZone).formatToParts(ms))
    if (part.type in fields)
      fields[part.type as keyof typeof fields] = Number(part.value);
  return fields;
}

/** The wall clock day and minute an instant reads in a zone. */
export function wallTimeOf(ms: number, timeZone: string): WallTime {
  const {
    year,
    month,
    day: dayOfMonth,
    hour,
    minute: mm,
  } = wallFields(ms, timeZone);
  return {
    date: formatDateOnly({ year, month, day: dayOfMonth }),
    minutes: hour * 60 + mm,
  };
}

/** The zone's offset from UTC at an instant, in whole minutes (east positive). */
export function zoneOffsetMinutes(ms: number, timeZone: string): number {
  const f = wallFields(ms, timeZone);
  const asUtc = Date.UTC(f.year, f.month - 1, f.day, f.hour, f.minute);
  return Math.round((asUtc - Math.floor(ms / minute) * minute) / minute);
}

/** A wall reading as if it were UTC, the start of the arithmetic below. */
function wallAsUtc(date: string, minutes: number): number {
  const parts = parseDateOnly(date);
  if (parts === null) throw new RangeError(`Not a YYYY-MM-DD date: ${date}`);
  const at = new Date(0);
  at.setUTCFullYear(parts.year, parts.month - 1, parts.day);
  return at.getTime() + minutes * minute;
}

/**
 * Every instant whose wall clock reads `minutes` past midnight on `date`
 * in the zone, earliest first: one on most days, none in a gap where the
 * clocks jump forward (spring), two in an overlap where they fall back
 * (autumn). Tries the offsets in force a day either side, which covers
 * every transition the IANA database holds.
 */
export function instantsAt(
  date: string,
  minutes: number,
  timeZone: string,
): number[] {
  const wall = wallAsUtc(date, minutes);
  const offsets = new Set([
    zoneOffsetMinutes(wall - day, timeZone),
    zoneOffsetMinutes(wall + day, timeZone),
  ]);
  const found = new Set<number>();
  for (const offset of offsets) {
    const ms = wall - offset * minute;
    const read = wallTimeOf(ms, timeZone);
    if (read.date === date && read.minutes === minutes) found.add(ms);
  }
  return [...found].sort((a, b) => a - b);
}

/**
 * The one instant a wall reading names, as most calendars resolve it: in
 * an overlap the earlier one (the first time the clock reads it); in a gap
 * the reading moved forward by the gap's length, so 2:30 on a day the
 * clocks jump from 2:00 to 3:00 is 3:30.
 */
export function resolveWallTime(
  date: string,
  minutes: number,
  timeZone: string,
): number {
  const found = instantsAt(date, minutes, timeZone);
  if (found[0] !== undefined) return found[0];
  const wall = wallAsUtc(date, minutes);
  // In a gap: read it with the offset in force before the jump.
  return wall - zoneOffsetMinutes(wall - day, timeZone) * minute;
}

/** The first instant of a day in a zone (its midnight, or later where midnight is skipped). */
export function startOfDay(date: string, timeZone: string): number {
  return resolveWallTime(date, 0, timeZone);
}

/** The zone's calendar day now. */
export function todayIn(timeZone: string, now: number = Date.now()): string {
  return wallTimeOf(now, timeZone).date;
}
