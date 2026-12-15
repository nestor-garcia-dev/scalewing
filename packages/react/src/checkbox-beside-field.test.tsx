import { cleanup, render, screen } from '@testing-library/react';
import { typographyVariants } from '@scalewing/tokens';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Checkbox } from './components/Checkbox.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => cleanup());

const row = () =>
  screen.getByRole('checkbox', { name: 'Ringed' }).closest('.sw-checkbox');

describe('Checkbox besideField', () => {
  it('carries the class only when asked, with a compact row too', () => {
    const { rerender } = render(
      <Checkbox checked={false} label="Ringed" onCheckedChange={vi.fn()} />,
    );
    expect(row()?.className).toBe('sw-checkbox');
    rerender(
      <Checkbox
        besideField
        checked={false}
        label="Ringed"
        onCheckedChange={vi.fn()}
      />,
    );
    expect(row()?.className).toBe('sw-checkbox sw-checkbox-beside-field');
    rerender(
      <Checkbox
        besideField
        checked={false}
        density="compact"
        label="Ringed"
        onCheckedChange={vi.fn()}
      />,
    );
    expect(row()?.className).toBe(
      'sw-checkbox sw-checkbox-compact sw-checkbox-beside-field',
    );
    // The box keeps its name and state: the room is drawn, never said.
    expect(screen.getByRole('checkbox', { name: 'Ringed' })).toHaveProperty(
      'checked',
      false,
    );
  });

  it('refuses a tile, or a box with hidden words, beside a field', () => {
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);
    try {
      expect(() =>
        render(
          <Checkbox
            appearance="tile"
            besideField
            checked={false}
            label="Ringed"
            onCheckedChange={vi.fn()}
          />,
        ),
      ).toThrow('A tile Checkbox does not sit beside a field');
      expect(() =>
        render(
          <Checkbox
            besideField
            checked={false}
            label="Ringed"
            labelVisuallyHidden
            onCheckedChange={vi.fn()}
          />,
        ),
      ).toThrow('A Checkbox beside a field draws its label');
    } finally {
      consoleError.mockRestore();
    }
  });

  it('leaves a field label and its gap over the row, a shorter row centred on the md control', () => {
    const css = generateStylesheet();
    expect(css).toContain(
      `.sw-checkbox-beside-field {\n  padding-block-start: calc(${typographyVariants.body.lineHeight}px + var(--sw-space-1) + (var(--sw-control-md-min-height) - var(--sw-choice-row-min-height, var(--sw-control-md-min-height))) / 2);\n}`,
    );
    expect(utilityClassCatalog()).toContain('sw-checkbox-beside-field');
  });
});
