import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { RadioGroup } from './components/RadioGroup.js';
import { cssRadioGroupGridClasses } from './css/css-radio-group-grid.js';
import { utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => cleanup());

const days = [
  { value: 'sat', label: 'Saturday' },
  { value: 'sun', label: 'Sunday' },
];

describe('RadioGroup variant grid', () => {
  it('keeps the native radios, named group and change', () => {
    const onChange = vi.fn();
    render(
      <RadioGroup
        legend="Day"
        onChange={onChange}
        options={days}
        value=""
        variant="grid"
      />,
    );
    const group = screen.getByRole('group', { name: 'Day' });
    expect(group.className).toContain('sw-radio-group-grid-3');
    fireEvent.click(screen.getByRole('radio', { name: 'Sunday' }));
    expect(onChange).toHaveBeenCalledExactlyOnceWith('sun');
  });

  it('names a tile by its label and describes it by its second line', () => {
    render(
      <RadioGroup
        columns={2}
        legend="How long is the season?"
        onChange={() => undefined}
        options={[
          { value: 'once', label: '3 weeks', description: 'Once each' },
          { value: 'twice', label: '6 weeks', disabled: true },
        ]}
        value="once"
        variant="grid"
      />,
    );
    const tile = screen.getByRole('radio', { name: '3 weeks' });
    const described = tile.getAttribute('aria-describedby') ?? '';
    expect(document.getElementById(described)?.textContent).toBe('Once each');
    expect(
      screen.getByRole<HTMLInputElement>('radio', { name: '6 weeks' }).disabled,
    ).toBe(true);
  });

  it('drops columns in a narrow group and rings the focused cell', () => {
    const css = cssRadioGroupGridClasses();
    expect(css).toContain('container-type: inline-size;');
    expect(css).toMatch(
      /@container \(width < 30rem\) \{[^@]*grid-7 [^}]*repeat\(4,/,
    );
    expect(css).toMatch(
      /@container \(width < 20rem\) \{[^@]*grid-3 [^}]*repeat\(2,/,
    );
    expect(css).not.toMatch(/@container[^@]*grid-5 /);
    expect(css).toContain('forced-color-adjust: none;');
    expect(utilityClassCatalog()).toContain('sw-radio-group-grid-7');
  });

  it('refuses what a grid, or a list of rows, cannot draw', () => {
    const base = {
      legend: 'Day',
      onChange: () => undefined,
      options: days,
      value: '',
    };
    expect(() => render(<RadioGroup {...base} columns={3} />)).toThrow(
      TypeError,
    );
    expect(() =>
      render(<RadioGroup {...base} density="compact" variant="grid" />),
    ).toThrow(TypeError);
    expect(() =>
      // @ts-expect-error a column count the grid does not have
      render(<RadioGroup {...base} columns={9} variant="grid" />),
    ).toThrow(RangeError);
  });
});
