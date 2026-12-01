import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  PeriodPicker,
  type PeriodPickerOption,
  type PeriodPickerProps,
} from './components/PeriodPicker.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => cleanup());

const seasons: PeriodPickerOption[] = [
  { value: 'spring', label: 'Spring 2026', span: 'Mar 20–Jun 20' },
  {
    value: 'summer',
    label: 'Summer 2026',
    span: 'Jun 21–Sep 22',
    marker: 'Next',
  },
  { value: 'autumn', label: 'Autumn 2026', span: 'Sep 23–Dec 20' },
];

function Harness(
  props: Partial<PeriodPickerProps> & { onPick?: (value: string) => void },
) {
  const [value, setValue] = useState(props.value ?? 'spring');
  const index = seasons.findIndex((season) => season.value === value);
  const step = (by: number) => () => setValue(seasons[index + by]!.value);
  return (
    <PeriodPicker
      label="Survey season"
      next={{
        label: 'Next season',
        onPress: step(1),
        disabled: index === seasons.length - 1,
      }}
      options={seasons}
      previous={{
        label: 'Previous season',
        onPress: step(-1),
        disabled: index === 0,
      }}
      {...props}
      onChange={(next) => {
        props.onPick?.(next);
        setValue(next);
      }}
      value={value}
    />
  );
}

describe('PeriodPicker', () => {
  it('is one field named by its label and what it shows, with steps either side', () => {
    render(<Harness />);
    const field = screen.getByRole('combobox', {
      name: 'Survey season Spring 2026 Mar 20–Jun 20',
    });
    expect(field.getAttribute('aria-expanded')).toBe('false');
    expect(field.parentElement!.className).toBe('sw-period-picker-frame');
    expect(field.parentElement!.parentElement!.className).toBe(
      'sw-period-picker sw-period-picker-md',
    );
    expect(
      screen.getByRole('button', { name: 'Previous season' }),
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Next season' })).toBeTruthy();
  });

  it('keeps a step at its end a Tab stop that does nothing', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const previous = screen.getByRole('button', { name: 'Previous season' });
    expect(previous.getAttribute('aria-disabled')).toBe('true');
    expect(previous.hasAttribute('disabled')).toBe(false);
    expect(previous.tabIndex).toBe(0);
    await user.click(previous);
    expect(screen.getByRole('combobox').textContent).toBe(
      'Spring 2026 Mar 20–Jun 20',
    );
    await user.click(screen.getByRole('button', { name: 'Next season' }));
    expect(screen.getByRole('combobox').textContent).toBe(
      'Summer 2026 Jun 21–Sep 22',
    );
    expect(
      screen
        .getByRole('button', { name: 'Previous season' })
        .getAttribute('aria-disabled'),
    ).toBeNull();
  });

  it('opens a menu of periods with spans and markers, and chooses one by keys', async () => {
    const user = userEvent.setup();
    const onPick = vi.fn();
    render(<Harness onPick={onPick} />);
    screen.getByRole('combobox').focus();
    await user.keyboard('{ArrowDown}');
    const list = screen.getByRole('listbox', { name: 'Survey season' });
    expect(list).toBeTruthy();
    expect(
      screen.getByRole('option', { name: 'Summer 2026 Jun 21–Sep 22 Next' }),
    ).toBeTruthy();
    await user.keyboard('{ArrowDown}{Enter}');
    expect(onPick).toHaveBeenCalledWith('summer');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('ends its menu with a custom entry that opens the range calendar', async () => {
    const user = userEvent.setup();
    const onRange = vi.fn();
    render(
      <Harness
        custom={{
          label: 'Custom dates…',
          value: { start: '2026-04-01', end: '2026-04-10' },
          onChange: onRange,
          max: '2026-10-13',
          today: '2026-10-13',
        }}
        display={{ label: 'Custom', span: 'Apr 1–10' }}
        value="custom"
      />,
    );
    expect(screen.getByRole('combobox').textContent).toBe('Custom Apr 1–10');
    await user.click(screen.getByRole('combobox'));
    await user.click(screen.getByRole('option', { name: 'Custom dates…' }));
    expect(screen.getByRole('dialog', { name: 'Custom dates…' })).toBeTruthy();
  });

  it('refuses what it cannot draw', () => {
    const base = {
      label: 'Season',
      onChange: () => undefined,
      options: seasons,
    };
    expect(() => render(<PeriodPicker {...base} value="winter" />)).toThrow(
      'A PeriodPicker value that is no option needs display',
    );
    expect(() =>
      render(
        <PeriodPicker
          {...base}
          options={[...seasons, seasons[0]!]}
          value="spring"
        />,
      ),
    ).toThrow(RangeError);
    expect(() =>
      render(<PeriodPicker {...base} size={'lg' as never} value="spring" />),
    ).toThrow('Unknown PeriodPicker size: lg');
    expect(() =>
      render(
        <PeriodPicker
          {...base}
          previous={{ label: ' ', onPress: () => undefined }}
          value="spring"
        />,
      ),
    ).toThrow('PeriodPicker previous needs a label and onPress');
  });

  it('draws one field in the control corner, its steps 44 px on touch', () => {
    const css = generateStylesheet();
    expect(css).toMatch(
      /\.sw-period-picker-frame \{[^}]*border-radius: var\(--sw-control-radius\);/,
    );
    expect(css).toContain(
      '  .sw-period-picker-step { width: var(--sw-control-md-min-height); }',
    );
    // Given a wider row, the frame and the trigger fill it, the chevron at the end.
    expect(css).toMatch(/\.sw-period-picker-frame \{[^}]*flex: 1 1 auto;/);
    expect(css).toMatch(
      /\.sw-period-picker-trigger \{[^}]*justify-content: space-between;/,
    );
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining(['sw-period-picker', 'sw-period-picker-step']),
    );
  });
});
