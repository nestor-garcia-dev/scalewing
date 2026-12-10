import { describe, expect, it } from 'vitest';

import {
  assertTimeZone,
  instantsAt,
  resolveWallTime,
  startOfDay,
  todayIn,
  wallTimeOf,
  zoneOffsetMinutes,
} from './zoned-time.js';

const iso = (ms: number) => new Date(ms).toISOString();
const at = (text: string) => Date.parse(text);

describe('zoned time', () => {
  it('reads an instant on a zone’s wall clock', () => {
    expect(wallTimeOf(at('2026-12-10T11:00:00Z'), 'America/New_York')).toEqual({
      date: '2026-12-10',
      minutes: 6 * 60,
    });
    // Late in the evening in New York is already the next day in UTC.
    expect(wallTimeOf(at('2026-12-11T03:30:00Z'), 'America/New_York')).toEqual({
      date: '2026-12-10',
      minutes: 22 * 60 + 30,
    });
    expect(wallTimeOf(at('2026-12-10T00:15:00Z'), 'Asia/Kathmandu')).toEqual({
      date: '2026-12-10',
      minutes: 6 * 60,
    });
  });

  it('knows the offset on each side of a change', () => {
    expect(
      zoneOffsetMinutes(at('2026-03-07T12:00:00Z'), 'America/New_York'),
    ).toBe(-300);
    expect(
      zoneOffsetMinutes(at('2026-03-09T12:00:00Z'), 'America/New_York'),
    ).toBe(-240);
    expect(zoneOffsetMinutes(at('2026-07-01T12:00:00Z'), 'Europe/Madrid')).toBe(
      120,
    );
    expect(
      zoneOffsetMinutes(at('2026-12-01T12:00:00Z'), 'Asia/Kathmandu'),
    ).toBe(345);
  });

  it('finds one instant on an ordinary day', () => {
    expect(instantsAt('2026-12-10', 360, 'America/New_York').map(iso)).toEqual([
      '2026-12-10T11:00:00.000Z',
    ]);
    expect(instantsAt('2026-07-10', 360, 'America/New_York').map(iso)).toEqual([
      '2026-07-10T10:00:00.000Z',
    ]);
  });

  it('finds none in the hour the clocks skip, and moves it forward', () => {
    // New York, Mar 8 2026: 2:00 jumps to 3:00.
    expect(instantsAt('2026-03-08', 150, 'America/New_York')).toEqual([]);
    expect(iso(resolveWallTime('2026-03-08', 150, 'America/New_York'))).toBe(
      '2026-03-08T07:30:00.000Z', // 3:30 EDT
    );
    // Lord Howe skips half an hour: 2:15 is 2:45.
    expect(instantsAt('2026-10-04', 135, 'Australia/Lord_Howe')).toEqual([]);
    expect(
      wallTimeOf(
        resolveWallTime('2026-10-04', 135, 'Australia/Lord_Howe'),
        'Australia/Lord_Howe',
      ),
    ).toEqual({ date: '2026-10-04', minutes: 165 });
  });

  it('finds two in the hour the clocks repeat, and takes the first', () => {
    // New York, Nov 1 2026: 2:00 falls back to 1:00.
    const twice = instantsAt('2026-11-01', 90, 'America/New_York');
    expect(twice.map(iso)).toEqual([
      '2026-11-01T05:30:00.000Z', // 1:30 EDT
      '2026-11-01T06:30:00.000Z', // 1:30 EST
    ]);
    expect(resolveWallTime('2026-11-01', 90, 'America/New_York')).toBe(
      twice[0],
    );
    expect(instantsAt('2026-10-25', 150, 'Europe/Madrid')).toHaveLength(2);
  });

  it('starts a day where its midnight is skipped at the first minute it has', () => {
    // Santiago, Sep 6 2026: midnight jumps to 1:00.
    expect(iso(startOfDay('2026-09-06', 'America/Santiago'))).toBe(
      '2026-09-06T04:00:00.000Z',
    );
    expect(
      wallTimeOf(
        startOfDay('2026-09-06', 'America/Santiago'),
        'America/Santiago',
      ),
    ).toEqual({
      date: '2026-09-06',
      minutes: 60,
    });
    expect(iso(startOfDay('2026-12-10', 'America/New_York'))).toBe(
      '2026-12-10T05:00:00.000Z',
    );
  });

  it('names today by the zone, not the device', () => {
    const now = at('2026-12-10T03:00:00Z');
    expect(todayIn('America/New_York', now)).toBe('2026-12-09');
    expect(todayIn('Asia/Tokyo', now)).toBe('2026-12-10');
  });

  it('refuses a zone Intl does not know', () => {
    expect(() => assertTimeZone('Mars/Olympus')).toThrow(RangeError);
    expect(() => assertTimeZone('')).toThrow(RangeError);
    expect(() => assertTimeZone('America/Chicago')).not.toThrow();
  });
});
