import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { cssFieldClasses } from './css/css-field.js';
import {
  Field,
  type FieldTrailingWidth,
  fieldTrailingWidths,
  Select,
} from './index.js';

afterEach(() => cleanup());

function feed(trailingWidth?: FieldTrailingWidth) {
  render(
    <Field
      label="Feed"
      numeric
      trailing={
        <Select
          label="Feed unit"
          labelVisuallyHidden
          onChange={() => undefined}
          options={[{ value: 'nest', label: '/nest' }]}
          value="nest"
        />
      }
      trailingWidth={trailingWidth}
    >
      <input defaultValue="34.25" />
    </Field>,
  );
  return screen
    .getByRole('combobox', { name: 'Feed unit' })
    .closest('.sw-field-trailing')!;
}

describe('Field trailingWidth', () => {
  it('keeps a short unit’s room unless told to follow its content', () => {
    expect(fieldTrailingWidths).toEqual(['unit', 'content']);
    expect(feed().className).toBe('sw-field-trailing');
    cleanup();
    expect(feed('unit').className).toBe('sw-field-trailing');
    cleanup();
    expect(feed('content').className).toBe(
      'sw-field-trailing sw-field-trailing-content',
    );
  });

  it('is a least width, so a longer unit is never cut', () => {
    const css = cssFieldClasses();
    // Half a sized field at most, so a narrow one keeps room for its figure.
    const least =
      'min-inline-size: min(5.75rem, var(--sw-field-width, 11.5rem) / 2);';
    expect(css).toContain(least);
    const reset =
      '.sw-field-trailing-content .sw-select-trigger { min-inline-size: 0; }';
    expect(css.indexOf(reset)).toBeGreaterThan(css.indexOf(least));
  });

  it('refuses a width it does not know', () => {
    expect(() => feed('wide' as FieldTrailingWidth)).toThrow(RangeError);
  });
});
