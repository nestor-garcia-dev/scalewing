import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { LevelGrid } from './components/LevelGrid.js';
import { generateStylesheet } from './css/stylesheet.js';

afterEach(() => cleanup());

const levels = ['Quiet', 'Some', 'Busy', 'Busiest'];

describe('LevelGrid compactValue', () => {
  it('shows the value from md and the compact value below it, one read at a time', () => {
    render(
      <LevelGrid
        columns={['Dawn', 'Dusk']}
        label="Sightings by hour"
        levels={levels}
        rows={[
          {
            label: 'Mon',
            cells: [
              { level: 2, value: '1,440', compactValue: '1.4K' },
              { level: 0, value: '12' },
            ],
          },
        ]}
      />,
    );
    const full = screen.getByText('1,440');
    const compact = screen.getByText('1.4K');
    expect(full.className).toBe('sw-level-grid-value sw-hide-below-md');
    expect(compact.className).toBe('sw-level-grid-value sw-hide-from-md');
    expect(screen.getByText('12').className).toBe('sw-level-grid-value');
  });

  it('refuses a compact value without a value, or a blank one', () => {
    const grid = (cell: { level: 0; value?: string; compactValue?: string }) =>
      render(
        <LevelGrid
          columns={['Dawn']}
          label="Sightings"
          levels={levels}
          rows={[{ label: 'Mon', cells: [cell] }]}
        />,
      );
    expect(() => grid({ level: 0, compactValue: '1K' })).toThrow(
      'LevelGrid cell compactValue needs a value',
    );
    expect(() => grid({ level: 0, value: '1,000', compactValue: ' ' })).toThrow(
      RangeError,
    );
  });

  it('keeps a value on one line', () => {
    const css = generateStylesheet();
    const value = /\.sw-level-grid-value \{([^}]*)\}/.exec(css)?.[1] ?? '';
    expect(value).toContain('white-space: nowrap;');
    expect(value).not.toContain('overflow-wrap');
  });
});
