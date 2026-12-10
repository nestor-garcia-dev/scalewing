import { formatZonedTime } from './date-time-text.js';
import { formatInstant } from './date-time-value.js';
import { instantsAt, wallTimeOf } from './zoned-time.js';

/** Minutes between the times a DateTimeField lists. */
export const dateTimeFieldTimeSteps = [5, 10, 15, 20, 30, 60] as const;
export type DateTimeFieldTimeStep = (typeof dateTimeFieldTimeSteps)[number];

export function assertTimeStep(step: number): void {
  if (!dateTimeFieldTimeSteps.includes(step as DateTimeFieldTimeStep))
    throw new RangeError(
      `DateTimeField timeStep must be one of ${dateTimeFieldTimeSteps.join(', ')}: ${String(step)}`,
    );
}

/** One time to pick: the value it gives and its words. */
export type TimeSlot = {
  /** The day alone (the first time) or an instant, as the field reports it. */
  value: string;
  label: string;
};

/**
 * The times a day offers in a zone, earliest first: the consumer's first
 * time (a day alone) when named, then every `step` minutes from midnight
 * on the zone's wall clock. A time the clocks skip (spring forward) is
 * left out; a time the clocks repeat (fall back) is listed twice, each
 * with the zone's name. `keep`, an instant on that day off the step (such
 * as 6:10), is listed in its place so the field's own value is always
 * there to see.
 */
export function timeSlots({
  date,
  timeZone,
  step,
  locale,
  firstTimeLabel,
  keep,
}: {
  date: string;
  timeZone: string;
  step: number;
  locale: string;
  firstTimeLabel?: string;
  keep?: number;
}): TimeSlot[] {
  const instants: number[] = [];
  for (let minutes = 0; minutes < 24 * 60; minutes += step)
    instants.push(...instantsAt(date, minutes, timeZone));
  // The value is reported to the second, so its milliseconds are no time of their own.
  const kept = keep === undefined ? undefined : Math.floor(keep / 1000) * 1000;
  if (
    kept !== undefined &&
    !instants.includes(kept) &&
    wallTimeOf(kept, timeZone).date === date
  )
    instants.push(kept);
  instants.sort((a, b) => a - b);
  const times = instants.map((ms) => ({
    value: formatInstant(ms),
    label: formatZonedTime(ms, locale, timeZone),
  }));
  return firstTimeLabel
    ? [{ value: date, label: firstTimeLabel }, ...times]
    : times;
}
