import { describe, expect, it } from 'vitest';

import {
  assertDateTimeValue,
  formatInstant,
  parseDateTimeValue,
} from './date-time-value.js';

describe('DateTimeField value', () => {
  it('reads nothing, a day alone and an instant', () => {
    expect(parseDateTimeValue('')).toEqual({ kind: 'empty' });
    expect(parseDateTimeValue('2026-12-10')).toEqual({
      kind: 'day',
      date: '2026-12-10',
    });
    expect(parseDateTimeValue('2026-12-10T11:00:00Z')).toEqual({
      kind: 'instant',
      ms: Date.UTC(2026, 11, 10, 11),
    });
    expect(parseDateTimeValue('2026-12-10T06:00-05:00')).toEqual({
      kind: 'instant',
      ms: Date.UTC(2026, 11, 10, 11),
    });
    expect(parseDateTimeValue('2026-12-10T11:00:00.250Z')).toEqual({
      kind: 'instant',
      ms: Date.UTC(2026, 11, 10, 11, 0, 0, 250),
    });
  });

  it('refuses a time with no offset and fields out of range', () => {
    for (const bad of [
      '2026-12-10T11:00',
      '2026-02-30T11:00:00Z',
      '2026-12-10T24:00:00Z',
      '2026-12-10T11:60:00Z',
      '2026-12-10T11:00:00+15:00',
      'Dec 10',
      '2026-13-01',
    ])
      expect(parseDateTimeValue(bad), bad).toBeNull();
  });

  it('writes an instant in UTC to the second', () => {
    expect(formatInstant(Date.UTC(2026, 11, 10, 11, 0, 0, 250))).toBe(
      '2026-12-10T11:00:00Z',
    );
  });

  it('holds a day alone only where a first time stands for it', () => {
    expect(() => assertDateTimeValue('2026-12-10', false)).toThrow(RangeError);
    expect(assertDateTimeValue('2026-12-10', true)).toEqual({
      kind: 'day',
      date: '2026-12-10',
    });
    expect(() => assertDateTimeValue('soon', true)).toThrow(RangeError);
  });
});
