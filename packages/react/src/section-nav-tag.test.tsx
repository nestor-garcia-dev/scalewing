import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Badge, SectionNav, type SectionNavItem } from './index.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const sections: SectionNavItem[] = [
  { id: 'counts', label: 'Counts', href: '#counts', current: 'page' },
  {
    id: 'hides',
    label: 'Hides',
    href: '#hides',
    tag: <Badge tone="warning">Closed</Badge>,
  },
];

describe('SectionNav item tag', () => {
  it('is drawn inside the link after the label and read in its name', () => {
    render(<SectionNav aria-label="Reserve" items={sections} />);
    const hides = screen.getByRole('link', { name: 'Hides Closed' });
    const tag = hides.querySelector('.sw-section-nav-tag');
    expect(tag?.textContent).toBe('Closed');
    expect(hides.lastElementChild).toBe(tag);
    expect(hides.textContent).toBe('Hides Closed');
    expect(screen.getByRole('link', { name: 'Counts' })).toBeDefined();
  });

  it('follows the count pill, after the count’s words', () => {
    render(
      <SectionNav
        appearance="filled"
        aria-label="Reserve"
        items={[
          {
            ...sections[1]!,
            count: 2,
            countLabel: '2 to check',
          },
        ]}
      />,
    );
    // jsdom drops the hidden words' leading space; browsers keep it.
    const hides = screen.getByRole('link', {
      name: /^Hides ?2 to check Closed$/,
    });
    const parts = [...hides.children].map((node) => node.className);
    expect(parts).toEqual([
      'sw-section-nav-label',
      'sw-sr-only',
      'sw-section-nav-count',
      'sw-section-nav-tag',
    ]);
  });

  it('draws nothing for an empty tag', () => {
    render(
      <SectionNav
        aria-label="Reserve"
        items={[
          { ...sections[1]!, tag: '' },
          { id: 'b', label: 'Boardwalk', href: '#b', tag: false },
        ]}
      />,
    );
    expect(screen.getByRole('link', { name: 'Hides' })).toBeDefined();
    expect(document.querySelector('.sw-section-nav-tag')).toBeNull();
  });

  it('is refused by the segmented row of views', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(
        <SectionNav
          appearance="segmented"
          aria-label="Views"
          items={sections}
        />,
      ),
    ).toThrow('SectionNav segmented is a row of views; its items take no tag');
  });

  it('generates the tag’s rules (whole, at a side list’s end) and its catalog entry', () => {
    const css = generateStylesheet();
    expect(css).toContain(
      '.sw-section-nav-tag {\n  display: inline-flex;\n  flex: none;\n  white-space: nowrap;\n}',
    );
    expect(css).toContain(
      '  .sw-section-nav-vertical-from-md .sw-section-nav-tag { margin-inline-start: auto; }',
    );
    expect(utilityClassCatalog()).toContain('sw-section-nav-tag');
  });
});
