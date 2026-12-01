import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Toolbar } from './components/Toolbar.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => cleanup());

const css = generateStylesheet();

describe('Toolbar', () => {
  it('lays its start and end slots in one row, with no ARIA toolbar role', () => {
    render(
      <Toolbar aria-label="Filters" end={<button type="button">Period</button>}>
        <button type="button">Habitat</button>
      </Toolbar>,
    );
    const bar = screen.getByLabelText('Filters');
    expect(bar.getAttribute('role')).toBeNull();
    expect(bar.className).toBe('sw-toolbar');
    expect([...bar.children].map((child) => child.className)).toEqual([
      'sw-toolbar-start',
      'sw-toolbar-end',
    ]);
  });

  it('leaves out a slot that draws nothing', () => {
    render(<Toolbar data-testid="bar" end={<span>Period</span>} />);
    expect(
      [...screen.getByTestId('bar').children].map((child) => child.className),
    ).toEqual(['sw-toolbar-end']);
  });

  it('centres one line, ends at the end, and takes a row each below md', () => {
    expect(css).toMatch(/\.sw-toolbar \{\n {2}align-items: center;/);
    expect(css).toContain(
      '.sw-toolbar-end { flex: 0 1 auto; justify-content: flex-end; margin-inline-start: auto; }',
    );
    expect(css).toContain(
      '@media not all and (min-width: 48rem) {\n  .sw-toolbar { align-items: stretch; flex-direction: column; }',
    );
    // Below md the end's controls share its row's width.
    expect(css).toContain(
      '  .sw-toolbar-end { justify-content: flex-start; margin-inline-start: 0; }\n  .sw-toolbar-end > * { flex: 1 1 auto; }\n}',
    );
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining([
        'sw-toolbar',
        'sw-toolbar-start',
        'sw-toolbar-end',
      ]),
    );
  });
});
