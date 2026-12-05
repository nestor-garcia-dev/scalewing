import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DataTable } from './components/DataTable.js';
import { cssCommandPaletteClasses } from './css/css-command-palette.js';
import { cssPickListClasses } from './css/css-pick-list.js';
import { currentTint } from './css/current-tint.js';
import { quietFill } from './css/quiet-fill.js';
import {
  base,
  labels,
  pages,
  sightings,
  stubWidth,
} from './data-table.test-support.js';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('PickList active row', () => {
  it('is the current tint, a Table current row’s, with its words in the text colour', () => {
    const css = cssPickListClasses();
    expect(css).toContain(
      `.sw-pick-list-item[aria-selected='true'] {\n  background: ${currentTint};\n}`,
    );
    expect(css).not.toContain(quietFill);
    expect(css).toContain(
      ".sw-pick-list-item[aria-selected='true'] .sw-pick-list-detail {\n  color: var(--sw-color-text);\n}",
    );
    // Forced colours still draw it in Highlight.
    expect(css).toContain(
      "  .sw-pick-list-item[aria-selected='true'] { background: Highlight; color: HighlightText; forced-color-adjust: none; }",
    );
  });

  it('leaves the command palette’s active row on the quiet fill', () => {
    expect(cssCommandPaletteClasses()).toContain(
      `.sw-command-palette-item[aria-selected='true'] {\n  background: ${quietFill};\n}`,
    );
  });
});

describe('DataTable currentRowKey', () => {
  beforeEach(() => stubWidth(false));

  const row = (name: string) =>
    screen.getByRole('rowheader', { name }).closest('tr')!;

  it('draws the row with that key as TableRow current, and no other', () => {
    render(<DataTable {...base} currentRowKey="Avocet" rows={sightings} />);
    expect(row('Avocet').className).toContain('sw-table-row-current');
    expect(row('Avocet').getAttribute('aria-current')).toBe('true');
    expect(row('Grey heron').className).not.toContain('sw-table-row-current');
    expect(row('Grey heron').getAttribute('aria-current')).toBeNull();
  });

  it('marks none without a key or with a key no row has', () => {
    const { container, rerender } = render(
      <DataTable {...base} rows={sightings} />,
    );
    expect(container.querySelector('[aria-current]')).toBeNull();
    rerender(<DataTable {...base} currentRowKey="Wren" rows={sightings} />);
    expect(container.querySelector('[aria-current]')).toBeNull();
  });

  it('marks a paged table’s row too', () => {
    render(
      <DataTable
        {...base}
        currentRowKey="Grey heron"
        error={null}
        labels={labels}
        loading={null}
        pages={pages()}
        rangeLabel={(first, last, total) => `${first}–${last} of ${total}`}
      />,
    );
    expect(row('Grey heron').getAttribute('aria-current')).toBe('true');
  });

  it('draws no current row in a phone’s list', () => {
    stubWidth(true);
    const { container } = render(
      <DataTable {...base} currentRowKey="Avocet" rows={sightings} />,
    );
    expect(screen.queryByRole('table')).toBeNull();
    expect(container.querySelector('[aria-current]')).toBeNull();
  });
});
