import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Field, fieldSizes } from './components/Field.js';
import { Select } from './components/Select.js';
import { typedInputs } from './css/css-document.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const css = generateStylesheet();

function fieldOf(control: HTMLElement): HTMLElement {
  return control.closest('.sw-field') as HTMLElement;
}

describe('Field numeric', () => {
  it('marks a figure field, beside its width, and leaves the input alone', () => {
    render(
      <>
        <Field label="Count" labelVisuallyHidden numeric width="sm">
          <input defaultValue="12" inputMode="numeric" />
        </Field>
        <Field label="Weight" numeric suffix="g">
          <input defaultValue="410" />
        </Field>
        <Field label="Name">
          <input defaultValue="Heron" />
        </Field>
      </>,
    );
    const count = screen.getByRole('textbox', { name: 'Count' });
    expect(fieldOf(count).className).toContain(
      'sw-field sw-field-numeric sw-field-sized sw-field-width-sm',
    );
    expect(count.getAttribute('inputmode')).toBe('numeric');
    expect(count.getAttribute('type')).toBeNull();
    expect(
      fieldOf(screen.getByRole('textbox', { name: 'Weight g' })).classList,
    ).toContain('sw-field-numeric');
    expect(
      fieldOf(screen.getByRole('textbox', { name: 'Name' })).classList,
    ).not.toContain('sw-field-numeric');
  });

  it('draws the value in tabular figures at the control end, in an adorned frame too', () => {
    expect(css).toContain(
      `[data-theme] .sw-field-numeric :is(${typedInputs}) {\n  font-variant-numeric: tabular-nums;\n  text-align: end;\n}`,
    );
    expect(utilityClassCatalog()).toContain('sw-field-numeric');
  });

  it('ends a sized control where a numeric column ends', () => {
    expect(css).toContain(
      `.sw-table .sw-table-numeric .sw-field-sized > :is(${typedInputs}, select, .sw-field-adorned, .sw-field-search) {\n  align-self: flex-end;\n}`,
    );
    // After the rule that starts it at the column's start, which it overrides.
    expect(css.indexOf('align-self: flex-end;\n}')).toBeGreaterThan(
      css.indexOf('.sw-field-sized > :is('),
    );
  });

  it('needs one native input', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const message =
      'Field numeric and size="lg" require one native input child';
    expect(() =>
      render(
        <Field label="Habitat" numeric>
          <select>
            <option>Marsh</option>
          </select>
        </Field>,
      ),
    ).toThrow(new TypeError(message));
    expect(() =>
      render(
        <Field label="Count" numeric>
          <span>12</span>
        </Field>,
      ),
    ).toThrow(new TypeError(message));
  });
});

describe('Field size lg', () => {
  it('marks the field and keeps the label at its size', () => {
    render(
      <Field label="Tendered" numeric prefix="$" size="lg" width="xl">
        <input defaultValue="20.00" />
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Tendered $' });
    expect(fieldOf(input).className).toContain(
      'sw-field sw-field-lg sw-field-numeric sw-field-sized sw-field-width-xl',
    );
    expect(fieldOf(input).querySelector('label span')!.className).toContain(
      'sw-text-label',
    );
    expect(fieldSizes).toEqual(['xs', 'md', 'lg']);
  });

  it('is a step taller than md with its value in title type', () => {
    expect(css).toContain(
      `[data-theme] .sw-field-lg > :is(${typedInputs}),\n.sw-field-lg .sw-field-adorned {\n  font-size: 20px;\n  font-weight: 600;\n  letter-spacing: -0.3px;\n  line-height: 28px;\n  min-height: calc(var(--sw-control-md-min-height) + var(--sw-space-3));\n}`,
    );
    expect(css).toContain(
      '[data-theme] .sw-field-lg .sw-field-adorned > input {\n  font-weight: 600;\n}',
    );
    expect(utilityClassCatalog()).toContain('sw-field-lg');
  });

  it('fails closed on an unknown size, a select and a search box', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(
        <Field label="Count" size={'xl' as never}>
          <input />
        </Field>,
      ),
    ).toThrow(new RangeError('Unknown Field size: xl'));
    expect(() =>
      render(
        <Field label="Habitat" size="lg">
          <select>
            <option>Marsh</option>
          </select>
        </Field>,
      ),
    ).toThrow(TypeError);
    expect(() =>
      render(
        <Field
          clearLabel="Clear"
          label="Find"
          onClear={() => undefined}
          size="lg"
          variant="search"
        >
          <input onChange={() => undefined} value="" />
        </Field>,
      ),
    ).toThrow(new TypeError('A search Field takes no size="lg"'));
  });

  it('adds no lg to Select: its type refuses it and nothing draws an lg field', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    render(
      <Select
        label="Habitat"
        onChange={() => undefined}
        options={[{ value: 'marsh', label: 'Marsh' }]}
        // @ts-expect-error Select has no lg
        size="lg"
        value="marsh"
      />,
    );
    expect(screen.getByRole('combobox', { name: /Habitat/ })).toBeTruthy();
    expect(document.querySelector('.sw-field-lg')).toBeNull();
  });
});
