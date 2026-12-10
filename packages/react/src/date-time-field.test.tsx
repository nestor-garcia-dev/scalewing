import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  DateTimeField,
  type DateTimeFieldProps,
  dateTimeFieldTimeSteps,
} from './index.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

beforeEach(() => {
  // Only Date is faked, so user-event timers still run. In New York it is
  // Wed, Dec 9 2026, 9:00 PM; in UTC it is already Dec 10.
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(Date.UTC(2026, 11, 10, 2)));
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function Controlled(
  props: Partial<DateTimeFieldProps> & {
    initial?: string;
    spy?: (value: string) => void;
  },
) {
  const { initial = '', spy, ...rest } = props;
  const [value, setValue] = useState(initial);
  return (
    <>
      <DateTimeField
        label="Starts"
        locale="en-US"
        timeZone="America/New_York"
        {...rest}
        onChange={(next) => {
          spy?.(next);
          setValue(next);
        }}
        value={value}
      />
      <output data-testid="value">{value || 'empty'}</output>
    </>
  );
}

const entry = () => screen.getByRole('textbox', { name: 'Starts' });
const shown = () => screen.getByTestId('value').textContent;
const openButton = () =>
  screen.getByRole('button', { name: 'Choose date and time' });
const dialog = () => screen.getByRole('dialog', { name: 'Starts' });
const times = () => within(dialog()).getByRole('listbox', { name: 'Time' });

describe('DateTimeField typed entry', () => {
  it('shows the value in the zone’s words and reads typing on Enter', async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled initial="2026-12-10T11:00:00Z" spy={spy} />);
    expect(entry()).toHaveProperty('value', 'Thu, Dec 10, 2026 · 6:00 AM');

    await user.clear(entry());
    await user.type(entry(), 'dec 11 7:30pm');
    expect(spy).not.toHaveBeenCalled();
    await user.keyboard('{Enter}');
    expect(spy).toHaveBeenLastCalledWith('2026-12-12T00:30:00Z');
    expect(entry()).toHaveProperty('value', 'Fri, Dec 11, 2026 · 7:30 PM');
  });

  it('takes its own words back unchanged, whatever was typed over them', async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(
      <Controlled initial="2026-11-01T06:30:00Z" locale="th-TH" spy={spy} />,
    );
    const words = (entry() as HTMLInputElement).value;
    expect(words).toContain('2026');
    await user.clear(entry());
    await user.type(entry(), words);
    await user.keyboard('{Enter}');
    expect(spy).not.toHaveBeenCalled();
    expect(entry().getAttribute('aria-invalid')).toBe('false');
  });

  it('reads on leaving the field, and keeps words that are no value, marked', async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled spy={spy} />);
    await user.type(entry(), 'someday');
    await user.tab();
    expect(spy).not.toHaveBeenCalled();
    expect(entry()).toHaveProperty('value', 'someday');
    expect(entry().getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByText('Enter a date and a time.')).toBeTruthy();
    expect((entry() as HTMLInputElement).validationMessage).toBe(
      'Enter a date and a time.',
    );
  });

  it('gives the day alone for a day typed with no time when the first time is named', async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled firstTimeLabel="Store opens" spy={spy} />);
    await user.type(entry(), 'dec 10');
    await user.keyboard('{Enter}');
    expect(spy).toHaveBeenLastCalledWith('2026-12-10');
    expect(entry()).toHaveProperty('value', 'Thu, Dec 10, 2026 · Store opens');
  });

  it('reads a time alone as today in the zone, not the device’s day', async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled spy={spy} />);
    await user.type(entry(), '8am');
    await user.keyboard('{Enter}');
    // Dec 9 in New York, though UTC is already on Dec 10.
    expect(spy).toHaveBeenLastCalledWith('2026-12-09T13:00:00Z');
  });

  it('empties the value when the words are cleared', async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled initial="2026-12-10T11:00:00Z" spy={spy} />);
    await user.clear(entry());
    await user.tab();
    expect(spy).toHaveBeenLastCalledWith('');
  });

  it('marks a day outside min and max', async () => {
    const user = userEvent.setup();
    render(<Controlled max="2026-12-31" min="2026-12-01" />);
    await user.type(entry(), 'jan 2 2027 9am');
    expect((entry() as HTMLInputElement).validationMessage).toBe(
      'Choose a date in the allowed range.',
    );
    await user.tab();
    expect(entry().getAttribute('aria-invalid')).toBe('true');
  });
});

describe('DateTimeField calendar and times', () => {
  it('opens the calendar on the value’s day beside its times, the chosen one selected', async () => {
    const user = userEvent.setup();
    render(
      <Controlled
        firstTimeLabel="Store opens"
        initial="2026-12-10T11:00:00Z"
      />,
    );
    await user.click(openButton());
    expect(openButton().getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement?.getAttribute('data-date')).toBe(
      '2026-12-10',
    );
    const options = within(times()).getAllByRole('option');
    expect(options[0]!.textContent).toBe('Store opens');
    expect(options[1]!.textContent).toBe('12:00 AM');
    const selected = within(times()).getByRole('option', { selected: true });
    expect(selected.textContent).toBe('6:00 AM');
    expect(times().getAttribute('aria-activedescendant')).toBe(selected.id);
    expect(times().tabIndex).toBe(0);
  });

  it('keeps the time on a day chosen, moves the focus to the times, and closes on a time', async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled initial="2026-12-10T11:00:00Z" spy={spy} />);
    await user.click(openButton());
    await user.keyboard('{ArrowRight}{Enter}');
    expect(spy).toHaveBeenLastCalledWith('2026-12-11T11:00:00Z');
    expect(document.activeElement).toBe(times());
    await user.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    expect(spy).toHaveBeenLastCalledWith('2026-12-11T12:00:00Z');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(openButton());
    expect(entry()).toHaveProperty('value', 'Fri, Dec 11, 2026 · 7:00 AM');
  });

  it('gives the day alone for a day chosen while empty, when the first time is named', async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled firstTimeLabel="Store closes" spy={spy} />);
    await user.click(openButton());
    // Opens on the zone's today, Dec 9.
    expect(document.activeElement?.getAttribute('data-date')).toBe(
      '2026-12-09',
    );
    await user.keyboard('{ArrowRight}{Enter}');
    expect(spy).toHaveBeenLastCalledWith('2026-12-10');
    expect(
      within(times()).getByRole('option', { selected: true }).textContent,
    ).toBe('Store closes');
    await user.keyboard('{Escape}');
    expect(entry()).toHaveProperty('value', 'Thu, Dec 10, 2026 · Store closes');
  });

  it('waits for a time when a day is chosen with no time to keep', async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled spy={spy} />);
    await user.click(openButton());
    await user.keyboard('{Enter}');
    expect(spy).not.toHaveBeenCalled();
    await user.click(within(times()).getByRole('option', { name: '9:30 AM' }));
    expect(spy).toHaveBeenLastCalledWith('2026-12-09T14:30:00Z');
  });

  it('changes nothing when the value’s own day is chosen again', async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    // 1:30 AM EST, the second 1:30 of Nov 1 2026.
    render(<Controlled initial="2026-11-01T06:30:00Z" spy={spy} />);
    await user.click(openButton());
    await user.keyboard('{Enter}');
    expect(spy).not.toHaveBeenCalled();
    expect(shown()).toBe('2026-11-01T06:30:00Z');
    expect(
      within(times()).getByRole('option', { selected: true }).textContent,
    ).toBe('1:30 AM EST');
  });

  it('selects no day while the field is empty, until one is chosen', async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    await user.click(openButton());
    const grid = within(dialog()).getByRole('grid');
    expect(
      within(grid).queryAllByRole('gridcell', { selected: true }),
    ).toHaveLength(0);
    await user.keyboard('{ArrowRight}{Enter}');
    expect(
      within(grid)
        .getByRole('gridcell', { selected: true })
        .getAttribute('data-date'),
    ).toBe('2026-12-10');
  });

  it('keeps a value with milliseconds selected in its list', async () => {
    const user = userEvent.setup();
    render(<Controlled initial="2026-12-10T11:00:00.250Z" />);
    await user.click(openButton());
    expect(
      within(times()).getByRole('option', { selected: true }).textContent,
    ).toBe('6:00 AM');
  });

  it('lists a day of the clocks’ change as the zone has it', async () => {
    const user = userEvent.setup();
    render(<Controlled initial="2026-11-01T05:30:00Z" />);
    await user.click(openButton());
    const labels = within(times())
      .getAllByRole('option')
      .map((option) => option.textContent);
    expect(labels.slice(2, 6)).toEqual([
      '1:00 AM EDT',
      '1:30 AM EDT',
      '1:00 AM EST',
      '1:30 AM EST',
    ]);
    expect(
      within(times()).getByRole('option', { selected: true }).textContent,
    ).toBe('1:30 AM EDT');
  });

  it('clears an optional value and picks today, from the footer', async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(
      <Controlled
        firstTimeLabel="Store opens"
        initial="2026-12-20"
        spy={spy}
      />,
    );
    await user.click(openButton());
    await user.click(within(dialog()).getByRole('button', { name: 'Today' }));
    expect(spy).toHaveBeenLastCalledWith('2026-12-09');
    await user.click(within(dialog()).getByRole('button', { name: 'Clear' }));
    expect(spy).toHaveBeenLastCalledWith('');
    expect(shown()).toBe('empty');
  });

  it('keeps Tab inside the popover, through the footer and the times', async () => {
    const user = userEvent.setup();
    render(<Controlled initial="2026-12-10T11:00:00Z" required />);
    await user.click(openButton());
    await user.tab();
    expect(document.activeElement).toBe(
      within(dialog()).getByRole('button', { name: 'Today' }),
    );
    await user.tab();
    expect(document.activeElement).toBe(times());
    await user.tab();
    expect(document.activeElement).toBe(
      within(dialog()).getByRole('button', { name: 'Previous month' }),
    );
  });

  it('moves the active time with Home, End and the page keys', () => {
    render(<Controlled initial="2026-12-10T11:00:00Z" />);
    fireEvent.click(openButton());
    const list = times();
    const active = () =>
      document.getElementById(list.getAttribute('aria-activedescendant')!)!
        .textContent;
    fireEvent.keyDown(list, { key: 'End' });
    expect(active()).toBe('11:30 PM');
    fireEvent.keyDown(list, { key: 'PageUp' });
    expect(active()).toBe('8:30 PM');
    fireEvent.keyDown(list, { key: 'Home' });
    expect(active()).toBe('12:00 AM');
    fireEvent.keyDown(list, { key: 'ArrowUp' });
    expect(active()).toBe('12:00 AM');
  });
});

describe('DateTimeField refuses what it cannot hold', () => {
  const base = {
    label: 'Starts',
    onChange: () => {},
    timeZone: 'America/New_York',
  };
  it.each<[string, Partial<DateTimeFieldProps>]>([
    ['an unknown zone', { timeZone: 'Moon/Base', value: '' }],
    ['a day alone with no first time', { value: '2026-12-10' }],
    ['a time with no offset', { value: '2026-12-10T06:00' }],
    ['an unlisted step', { value: '', timeStep: 45 as never }],
    ['a blank first time', { value: '', firstTimeLabel: ' ' }],
    ['min after max', { value: '', min: '2026-12-10', max: '2026-12-01' }],
    ['a blank label word', { value: '', labels: { time: '' } }],
  ])('%s', (_, props) => {
    expect(() =>
      render(<DateTimeField {...base} value="" {...props} />),
    ).toThrow(RangeError);
  });

  it('lists the steps it takes', () => {
    expect(dateTimeFieldTimeSteps).toEqual([5, 10, 15, 20, 30, 60]);
  });
});

describe('DateTimeField CSS', () => {
  const css = generateStylesheet();

  it('lists its classes', () => {
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining([
        'sw-date-time-field',
        'sw-date-time-field-calendar',
        'sw-date-time-field-times',
        'sw-date-time-field-list',
        'sw-date-time-field-time',
      ]),
    );
  });

  it('sets the times beside the calendar at its height, and under it below md', () => {
    expect(css).toContain(
      '.sw-date-field-calendar.sw-date-time-field-calendar {\n  align-items: stretch;\n  flex-direction: row;',
    );
    expect(css).toMatch(/\.sw-date-time-field-times \{[^}]*contain: size;/);
    expect(css).toMatch(
      /@media not all and \(min-width: [^)]+\) \{\n {2}\.sw-date-field-calendar\.sw-date-time-field-calendar \{\n {4}flex-direction: column;/,
    );
  });

  it('draws a chosen time in the accent and keeps a 44 px row on touch', () => {
    expect(css).toContain(
      '@media (hover: hover) {\n  .sw-date-time-field-time:hover { background:',
    );
    expect(css).toContain(
      ".sw-date-time-field-time[aria-selected='true'],\n.sw-date-time-field-time[aria-selected='true']:hover {\n  background: var(--sw-color-accent);",
    );
    expect(css).toContain(
      '@media (pointer: coarse) {\n  .sw-date-time-field-time { min-height: var(--sw-control-md-min-height); }',
    );
  });
});
