import { describe, expect, it } from 'vitest';

import { dateEntryPattern } from './date-entry.js';
import {
  type DateTimeEntryContext,
  parseDateTimeEntry,
} from './date-time-entry.js';
import { formatDateTimeText } from './date-time-text.js';
import { parseDateTimeValue } from './date-time-value.js';
import { timeSlots } from './time-slots.js';

const newYork = 'America/New_York';

function context(
  overrides: Partial<DateTimeEntryContext> & { value?: string } = {},
): DateTimeEntryContext {
  const { value = '', ...rest } = overrides;
  const locale = rest.locale ?? 'en-US';
  return {
    locale,
    timeZone: newYork,
    pattern: dateEntryPattern(locale),
    today: '2026-12-09',
    current: parseDateTimeValue(value)!,
    ...rest,
  };
}

const read = (text: string, overrides?: Parameters<typeof context>[0]) =>
  parseDateTimeEntry(text, context(overrides));

describe('parseDateTimeEntry: a day and a time', () => {
  it.each([
    ['dec 10 6am', '2026-12-10T11:00:00Z'],
    ['Dec 10 6 am', '2026-12-10T11:00:00Z'],
    ['december 10, 6:30 pm', '2026-12-10T23:30:00Z'],
    ['10 dec 6:30PM', '2026-12-10T23:30:00Z'],
    ['dec 10 6a', '2026-12-10T11:00:00Z'],
    ['dec 10 6 p.m.', '2026-12-10T23:00:00Z'],
    ['dec 10 18:00', '2026-12-10T23:00:00Z'],
    ['dec 10 12am', '2026-12-10T05:00:00Z'],
    ['dec 10 12pm', '2026-12-10T17:00:00Z'],
    ['12/10 6am', '2026-12-10T11:00:00Z'],
    ['12/10/2027 6am', '2027-12-10T11:00:00Z'],
    ['2026-12-10 06:00', '2026-12-10T11:00:00Z'],
    ['2026-12-10T06:00', '2026-12-10T11:00:00Z'],
    ['Thu, Dec 10, 2026 · 6:00 AM', '2026-12-10T11:00:00Z'],
    ['6am dec 10', '2026-12-10T11:00:00Z'],
    ['July 4 2026 9:00', '2026-07-04T13:00:00Z'],
  ])('%s', (text, value) => {
    expect(read(text)).toBe(value);
  });

  it('reads a day with no year as the coming one, or one in the last 30 days', () => {
    // Typed on Wed, Dec 9 2026.
    expect(read('jan 5 9am')).toBe('2027-01-05T14:00:00Z');
    expect(read('dec 1 9am')).toBe('2026-12-01T14:00:00Z');
    expect(read('nov 10 9am')).toBe('2026-11-10T14:00:00Z');
    // More than 30 days back: the coming one.
    expect(read('nov 1 9am')).toBe('2027-11-01T13:00:00Z');
    expect(read('dec 28 9am', { today: '2027-01-03' })).toBe(
      '2026-12-28T14:00:00Z',
    );
    // Feb 29 waits for a leap year.
    expect(read('feb 29 9am')).toBe('2028-02-29T14:00:00Z');
    expect(read('12/1 9am')).toBe('2026-12-01T14:00:00Z');
  });

  it('reads a weekday alone as the next such day, or today', () => {
    // Wed, Dec 9 2026.
    expect(read('sat 6pm')).toBe('2026-12-12T23:00:00Z');
    expect(read('Saturday 6pm')).toBe('2026-12-12T23:00:00Z');
    expect(read('wed 6pm')).toBe('2026-12-09T23:00:00Z');
    expect(read('tue 6pm')).toBe('2026-12-15T23:00:00Z');
    expect(read('lunes 9:00', { locale: 'es-ES' })).toBe(
      '2026-12-14T14:00:00Z',
    );
    // Spanish "mar" alone is Tuesday; beside a day it is March.
    expect(read('mar 9:00', { locale: 'es-ES' })).toBe('2026-12-15T14:00:00Z');
    expect(read('sat', { firstTimeLabel: 'Store opens' })).toBe('2026-12-12');
    expect(read('sat sun 6pm')).toBeNull();
  });

  it('reads a whole ISO instant as the value is written', () => {
    expect(read('2026-12-10T11:00:00Z')).toBe('2026-12-10T11:00:00Z');
    expect(read(' 2026-12-10T06:00:00-05:00 ')).toBe('2026-12-10T11:00:00Z');
  });

  it('reads Spanish words, accents and periods', () => {
    const es = { locale: 'es-ES' };
    expect(read('10 dic 6:00', es)).toBe('2026-12-10T11:00:00Z');
    expect(read('10 de diciembre de 2026 a las 18:30', es)).toBe(
      '2026-12-10T23:30:00Z',
    );
    expect(read('jue, 10 dic 2026 · 6:00 a. m.', es)).toBe(
      '2026-12-10T11:00:00Z',
    );
    expect(read('sáb 12 dic 7 p. m.', es)).toBe('2026-12-13T00:00:00Z');
    // "mar" is March and Tuesday's short name: the month wins.
    expect(read('mar, 10 mar 2026 9:00', es)).toBe('2026-03-10T13:00:00Z');
    expect(read('mar, 10 nov 2026 9:00', es)).toBe('2026-11-10T14:00:00Z');
    // English names work in any locale; numbers follow its order.
    expect(read('dec 10 6am', es)).toBe('2026-12-10T11:00:00Z');
    expect(read('10/12 6:00', es)).toBe('2026-12-10T11:00:00Z');
  });

  it('refuses words that are not a day and a time', () => {
    for (const text of [
      'banana 6am',
      'dec 32 6am',
      'feb 30 2026 6am',
      'dec 10 13pm',
      'dec 10 6:75',
      'dec 10 25:00',
      'dec jan 10 6am',
      'dec 10 11 12 6am',
      '13/45 6am',
    ])
      expect(read(text), text).toBeNull();
  });

  it('is blank for blank words', () => {
    expect(read('   ')).toBe('');
  });
});

describe('parseDateTimeEntry: a day alone, a time alone, the first time', () => {
  const opens = { firstTimeLabel: 'Store opens' };

  it('makes a day alone the first time where the field names one', () => {
    expect(read('dec 10', opens)).toBe('2026-12-10');
    expect(read('Thu, Dec 10, 2026 · Store opens', opens)).toBe('2026-12-10');
    expect(read('dec 10 store opens', opens)).toBe('2026-12-10');
    // The first time's words alone: the current day, or today.
    expect(
      read('store opens', { ...opens, value: '2026-12-14T15:00:00Z' }),
    ).toBe('2026-12-14');
    expect(read('store opens', opens)).toBe('2026-12-09');
    // A time and the first time's words together are two times.
    expect(read('dec 10 store opens 6am', opens)).toBeNull();
  });

  it('keeps the current time for a day alone with no first time, and refuses one with no time to keep', () => {
    expect(read('dec 11', { value: '2026-12-10T11:00:00Z' })).toBe(
      '2026-12-11T11:00:00Z',
    );
    expect(read('dec 11')).toBeNull();
  });

  it('keeps the wall time across a change of offset', () => {
    // 6:00 AM EST to a day in July is 6:00 AM EDT, an hour earlier in UTC.
    expect(read('jul 1 2027', { value: '2026-12-10T11:00:00Z' })).toBe(
      '2027-07-01T10:00:00Z',
    );
  });

  it('puts a time alone on the current day, or today', () => {
    expect(read('7pm', { value: '2026-12-14T15:00:00Z' })).toBe(
      '2026-12-15T00:00:00Z',
    );
    expect(read('7pm', { ...opens, value: '2026-12-14' })).toBe(
      '2026-12-15T00:00:00Z',
    );
    expect(read('7pm')).toBe('2026-12-10T00:00:00Z');
  });
});

describe('parseDateTimeEntry across a change of the clocks', () => {
  it('moves a time the clocks skip forward', () => {
    // Mar 8 2027 is not a change day; Mar 14 2027 is (2:00 to 3:00).
    expect(read('mar 14 2027 2:30am')).toBe('2027-03-14T07:30:00Z');
    expect(read('mar 8 2026 2:30am')).toBe('2026-03-08T07:30:00Z');
  });

  it('takes the first of a repeated time, unless a zone name says which', () => {
    expect(read('nov 1 2026 1:30am')).toBe('2026-11-01T05:30:00Z');
    expect(read('nov 1 2026 1:30 am EDT')).toBe('2026-11-01T05:30:00Z');
    expect(read('Sun, Nov 1, 2026 · 1:30 AM EST')).toBe('2026-11-01T06:30:00Z');
    // A zone name with no time says nothing.
    expect(read('nov 1 2026 est')).toBeNull();
  });

  it('refuses a zone name that is not in force at that time', () => {
    expect(read('dec 10 2026 6am est')).toBe('2026-12-10T11:00:00Z');
    expect(read('jul 10 2026 6am est')).toBeNull();
    expect(read('dec 10 2026 6am edt')).toBeNull();
    // No zone name holds in a skipped hour.
    expect(read('mar 8 2026 2:30am est')).toBeNull();
  });

  it('reads Madrid’s clocks in Madrid', () => {
    const madrid = { timeZone: 'Europe/Madrid', locale: 'es-ES' };
    expect(read('10 dic 2026 6:00', madrid)).toBe('2026-12-10T05:00:00Z');
    expect(read('29 mar 2026 2:30', madrid)).toBe('2026-03-29T01:30:00Z');
  });
});

describe('parseDateTimeEntry reads back what the field writes', () => {
  it('writes the Gregorian year in Latin digits in every locale', () => {
    const value = parseDateTimeValue('2026-12-10T11:00:00Z')!;
    const thai = formatDateTimeText(
      value,
      'th-TH',
      'America/New_York',
      undefined,
    );
    const arabic = formatDateTimeText(
      value,
      'ar-EG',
      'America/New_York',
      undefined,
    );
    expect(thai).toContain('2026');
    expect(thai).not.toContain('2569');
    expect(arabic).toContain('2026');
    expect(arabic).toMatch(/6:00/);
    expect(arabic).not.toMatch(/[\u0660-\u0669]/u);
  });

  const zones = ['America/New_York', 'Europe/Madrid', 'Asia/Kathmandu'];
  const locales = ['en-US', 'es-ES', 'en-GB', 'de-DE', 'th-TH', 'ar-EG'];
  it.each(zones.flatMap((zone) => locales.map((locale) => [zone, locale])))(
    'every half hour of a year’s change days in %s, %s',
    (timeZone, locale) => {
      const days = [
        '2026-03-08',
        '2026-03-29',
        '2026-10-25',
        '2026-11-01',
        '2026-12-10',
      ];
      for (const date of days) {
        for (const slot of timeSlots({
          date,
          timeZone,
          step: 30,
          locale,
          firstTimeLabel: 'Store opens',
        })) {
          const shown = formatDateTimeText(
            parseDateTimeValue(slot.value)!,
            locale,
            timeZone,
            'Store opens',
          );
          const back = parseDateTimeEntry(
            shown,
            context({
              locale,
              timeZone,
              pattern: dateEntryPattern(locale),
              firstTimeLabel: 'Store opens',
            }),
          );
          expect(back, `${shown} in ${timeZone}`).toBe(slot.value);
        }
      }
    },
  );
});
