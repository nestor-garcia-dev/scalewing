import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Field } from './components/Field.js';
import { Select } from './components/Select.js';
import { cssFieldClasses } from './css/css-field.js';

afterEach(() => cleanup());

const units = [
  { value: 'nest', label: '/nest' },
  { value: 'egg', label: '/egg' },
];

function feed(onUnit = vi.fn()) {
  render(
    <Field
      label="Feed"
      numeric
      trailing={
        <Select
          label="Feed unit"
          labelVisuallyHidden
          onChange={onUnit}
          options={units}
          value="nest"
        />
      }
      variant="quiet"
    >
      <input defaultValue="34.25" inputMode="decimal" />
    </Field>,
  );
  return screen.getByRole('textbox', { name: 'Feed' });
}

describe('Field variant="quiet"', () => {
  it('is an ordinary field that can be typed in, marked and described', () => {
    render(
      <Field error="Say how many." label="Nests" suffix="nests" variant="quiet">
        <input defaultValue="40" />
      </Field>,
    );
    const input = screen.getByRole('textbox', {
      name: 'Nests nests',
      description: 'Say how many.',
    });
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.closest('.sw-field-quiet')).not.toBeNull();
  });

  it('is soft only at rest, and weighs less than a state that follows it', () => {
    const css = cssFieldClasses();
    const quiet = css.indexOf(
      '.sw-field-quiet:where(:not(.sw-field-changed, .sw-field-warning)) .sw-field-adorned:where(:not(:hover, :focus-within, :disabled))',
    );
    expect(quiet).toBeGreaterThan(-1);
    for (const state of [
      '[data-theme] .sw-field-invalid :is(input',
      '.sw-field-invalid .sw-field-adorned {',
      '[data-theme] .sw-field-changed >',
      '[data-theme] .sw-field-warning >',
    ])
      expect(css.indexOf(state)).toBeGreaterThan(quiet);
  });
});

describe('Field trailing', () => {
  it('holds a control that names itself and answers for itself', () => {
    const onUnit = vi.fn();
    const input = feed(onUnit);
    const unit = screen.getByRole('combobox', { name: 'Feed unit' });
    expect(unit.closest('.sw-field-adorned')).toBe(input.parentElement);
    // A press on the unit never moves the focus to the value...
    fireEvent.mouseDown(unit);
    expect(document.activeElement).not.toBe(input);
    fireEvent.click(unit);
    fireEvent.click(screen.getByRole('option', { name: '/egg' }));
    expect(onUnit).toHaveBeenCalledWith('egg');
    // ...and one on the frame's own padding does.
    fireEvent.mouseDown(input.parentElement!);
    expect(document.activeElement).toBe(input);
  });

  it('keeps an input that names itself, with nothing to describe it by', () => {
    render(
      <Field label="Feed" trailing={<button type="button">Unit</button>}>
        <input aria-label="Feed for the week" />
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Feed for the week' });
    expect(input.getAttribute('aria-describedby')).toBeNull();
  });

  it('refuses a field with no frame for it', () => {
    const unit = <button type="button">Unit</button>;
    expect(() =>
      render(
        <Field label="Feed" trailing={unit} variant="title">
          <input />
        </Field>,
      ),
    ).toThrow(TypeError);
    expect(() =>
      render(
        <Field label="Feed" trailing={unit}>
          <textarea />
        </Field>,
      ),
    ).toThrow(TypeError);
  });
});
