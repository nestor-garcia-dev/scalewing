import { describe, expect, it } from 'vitest';

import { formatDateTimeText } from './date-time-text.js';
import { parseDateTimeValue } from './date-time-value.js';
import { assertTimeStep, timeSlots } from './time-slots.js';

const newYork = 'America/New_York';
const slots = (
  date: string,
  extra: Partial<Parameters<typeof timeSlots>[0]> = {},
) =>
  timeSlots({ date, timeZone: newYork, step: 30, locale: 'en-US', ...extra });

describe('timeSlots', () => {
  it('lists every half hour of an ordinary day, the first time first', () => {
    const day = slots('2026-12-10', { firstTimeLabel: 'Store opens' });
    expect(day).toHaveLength(49);
    expect(day[0]).toEqual({ value: '2026-12-10', label: 'Store opens' });
    expect(day[1]).toEqual({
      value: '2026-12-10T05:00:00Z',
      label: '12:00 AM',
    });
    expect(day[13]).toEqual({
      value: '2026-12-10T11:00:00Z',
      label: '6:00 AM',
    });
    expect(day.at(-1)!.label).toBe('11:30 PM');
  });

  it('leaves out the hour the clocks skip', () => {
    const day = slots('2026-03-08').map((slot) => slot.label);
    expect(day).toHaveLength(46);
    expect(day.slice(3, 6)).toEqual(['1:30 AM', '3:00 AM', '3:30 AM']);
  });

  it('lists the hour the clocks repeat twice, each with the zone’s name', () => {
    const day = slots('2026-11-01').map((slot) => slot.label);
    expect(day).toHaveLength(50);
    expect(day.slice(2, 7)).toEqual([
      '1:00 AM EDT',
      '1:30 AM EDT',
      '1:00 AM EST',
      '1:30 AM EST',
      '2:00 AM',
    ]);
  });

  it('keeps a value off the step in its place', () => {
    const keep = Date.parse('2026-12-10T11:10:00Z');
    const day = slots('2026-12-10', { keep }).map((slot) => slot.label);
    expect(day.slice(12, 15)).toEqual(['6:00 AM', '6:10 AM', '6:30 AM']);
    // A value with milliseconds is the time it is to the second.
    const withMs = Date.parse('2026-12-10T11:00:00.250Z');
    const listed = slots('2026-12-10', { keep: withMs }).map((s) => s.label);
    expect(listed).toHaveLength(48);
    expect(listed.filter((label) => label === '6:00 AM')).toHaveLength(1);
    // An instant on another day is not this day's.
    expect(slots('2026-12-11', { keep })).toHaveLength(48);
  });

  it('steps by the minutes asked, in the locale’s words', () => {
    expect(slots('2026-12-10', { step: 60 })).toHaveLength(24);
    expect(
      slots('2026-12-10', { step: 60, locale: 'es-ES' })
        .slice(18, 19)
        .map((slot) => slot.label),
    ).toEqual(['18:00']);
    expect(() => assertTimeStep(45)).toThrow(RangeError);
    expect(() => assertTimeStep(15)).not.toThrow();
  });
});

describe('formatDateTimeText', () => {
  const text = (value: string, first?: string, locale = 'en-US') =>
    formatDateTimeText(parseDateTimeValue(value)!, locale, newYork, first);

  it('writes the day and the time on the zone’s clock', () => {
    expect(text('2026-12-10T11:00:00Z')).toBe('Thu, Dec 10, 2026 · 6:00 AM');
    expect(text('2026-12-17T04:59:00Z')).toBe('Wed, Dec 16, 2026 · 11:59 PM');
    expect(text('2026-11-01T06:30:00Z')).toBe('Sun, Nov 1, 2026 · 1:30 AM EST');
  });

  it('writes a day alone with the first time’s words', () => {
    expect(text('2026-12-16', 'Store closes')).toBe(
      'Wed, Dec 16, 2026 · Store closes',
    );
    expect(text('')).toBe('');
  });

  it('writes the locale’s words', () => {
    expect(text('2026-12-10T11:00:00Z', undefined, 'es-ES')).toMatch(
      /^jue, 10 dic 2026 · 6:00$/,
    );
  });
});
