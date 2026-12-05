import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Select } from './components/Select.js';

afterEach(() => cleanup());

const habitats = [
  { value: 'forest', label: 'Forest' },
  { value: 'ocean', label: 'Ocean' },
];

function select(props: Partial<React.ComponentProps<typeof Select>> = {}) {
  return (
    <Select
      label="Habitat"
      onChange={() => undefined}
      options={habitats}
      value=""
      {...props}
    />
  );
}

const trigger = () => screen.getByRole('combobox', { name: 'Habitat' });

describe('Select invalid', () => {
  it('marks the control invalid with no message of its own, so its row does not grow', () => {
    const { container } = render(select({ invalid: true }));
    expect(trigger().getAttribute('aria-invalid')).toBe('true');
    expect(container.querySelector('.sw-select')!.className).toContain(
      'sw-select-invalid',
    );
    // The error region is there for a later message, and empty.
    expect(container.querySelector('.sw-field-error')!.textContent).toBe('');
    expect(trigger().getAttribute('aria-describedby')).toBeNull();
  });

  it('is described by the message said elsewhere, then by its own error', () => {
    const { rerender } = render(
      <>
        {select({ invalid: true, 'aria-describedby': 'row-error' })}
        <p id="row-error">Choose a habitat for every hide.</p>
      </>,
    );
    expect(trigger().getAttribute('aria-describedby')).toBe('row-error');
    rerender(
      <>
        {select({ error: 'Choose one.', 'aria-describedby': 'row-error' })}
        <p id="row-error">Choose a habitat for every hide.</p>
      </>,
    );
    const ids = trigger().getAttribute('aria-describedby')!.split(' ');
    expect(ids[0]).toBe('row-error');
    expect(document.getElementById(ids[1]!)!.textContent).toBe('Choose one.');
    expect(trigger().getAttribute('aria-invalid')).toBe('true');
  });

  it('is not invalid by default or with invalid false', () => {
    const { container, rerender } = render(select());
    expect(trigger().getAttribute('aria-invalid')).toBeNull();
    rerender(select({ invalid: false }));
    expect(trigger().getAttribute('aria-invalid')).toBeNull();
    expect(container.querySelector('.sw-select')!.className).not.toContain(
      'sw-select-invalid',
    );
  });
});
