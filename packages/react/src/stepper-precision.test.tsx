import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Stepper } from './components/Stepper.js';
import { isStepperCount, readStepperEntry } from './stepper-count.js';

afterEach(() => cleanup());

function Trays({ initial = 1 }: { initial?: number | null }) {
  const [value, setValue] = useState<number | null>(initial);
  return (
    <>
      <Stepper
        decrementLabel="One less"
        incrementLabel="One more"
        label="Trays"
        onChange={setValue}
        precision={0.5}
        unit="trays"
        value={value}
      />
      <output>{String(value)}</output>
    </>
  );
}

const count = () => screen.getByRole('spinbutton', { name: 'Trays' });
const type = (value: string) =>
  fireEvent.change(count(), { target: { value } });
const held = () => screen.getByRole('status').textContent;

describe('Stepper precision', () => {
  it('takes a typed half, with a point or a comma, and shows what was typed', () => {
    render(<Trays />);
    expect(count().getAttribute('inputmode')).toBe('decimal');
    type('1.');
    expect(count()).toHaveProperty('value', '1.');
    expect(held()).toBe('1');
    type('1.5');
    expect(held()).toBe('1.5');
    expect(count().getAttribute('aria-valuenow')).toBe('1.5');
    expect(count().getAttribute('aria-valuetext')).toBe('1.5 trays');
    type('2,5');
    expect(held()).toBe('2.5');
    fireEvent.blur(count());
    expect(count()).toHaveProperty('value', '2.5');
  });

  it('refuses any other part, and keeps the last text', () => {
    render(<Trays initial={1.5} />);
    for (const refused of ['1.2', '1.55', '1.5.', 'a']) type(refused);
    expect(held()).toBe('1.5');
    expect(count()).toHaveProperty('value', '1.5');
  });

  it('still steps by one, stopping at min', () => {
    render(<Trays initial={1.5} />);
    fireEvent.click(screen.getByRole('button', { name: 'One more' }));
    expect(held()).toBe('2.5');
    const less = screen.getByRole('button', { name: 'One less' });
    for (let press = 0; press < 3; press += 1) fireEvent.click(less);
    expect(held()).toBe('0');
    expect(less).toHaveProperty('disabled', true);
  });

  it('reads a half only when asked', () => {
    expect(readStepperEntry('1.5', false)).toEqual({ kind: 'refused' });
    expect(readStepperEntry('.5', false, 0.5)).toEqual({
      kind: 'count',
      value: 0.5,
    });
    expect(readStepperEntry('.', false, 0.5)).toEqual({ kind: 'empty' });
    expect(readStepperEntry('-', true, 0.5)).toEqual({ kind: 'empty' });
    expect(readStepperEntry('-1.5', true, 0.5)).toEqual({
      kind: 'count',
      value: -1.5,
    });
    expect(isStepperCount(1.5, 1)).toBe(false);
    expect(isStepperCount(1.25, 0.5)).toBe(false);
  });

  it('refuses a value or a precision it cannot hold', () => {
    const draw = (value: number, precision?: 1 | 0.5) => () =>
      render(
        <Stepper
          decrementLabel="One less"
          incrementLabel="One more"
          label="Trays"
          onChange={() => undefined}
          precision={precision}
          value={value}
        />,
      );
    expect(draw(1.5)).toThrow(/whole number/);
    expect(draw(1.25, 0.5)).toThrow(/multiple of 0.5/);
    expect(draw(1, 0.25 as 0.5)).toThrow(RangeError);
  });
});
