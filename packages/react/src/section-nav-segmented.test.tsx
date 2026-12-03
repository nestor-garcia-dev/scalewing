import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { SectionNav, type SectionNavItem } from './index.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const views: SectionNavItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    href: '?view=overview',
    current: 'page',
  },
  { id: 'species', label: 'Species', href: '?view=species' },
  { id: 'trends', label: 'Trends', href: '?view=trends' },
];

describe('SectionNav segmented', () => {
  it('is a labelled nav of links, the current one aria-current, on the segmented track', () => {
    render(
      <SectionNav appearance="segmented" aria-label="Views" items={views} />,
    );
    const nav = screen.getByRole('navigation', { name: 'Views' });
    expect(nav.className).toBe('sw-section-nav sw-section-nav-segmented');
    const overview = screen.getByRole('link', { name: 'Overview' });
    expect(overview.getAttribute('href')).toBe('?view=overview');
    expect(overview.getAttribute('aria-current')).toBe('page');
    expect(
      screen.getByRole('link', { name: 'Trends' }).getAttribute('aria-current'),
    ).toBeNull();
  });

  it('hands a plain press to a client router and keeps a modified press for the browser', () => {
    const onNavigate = vi.fn();
    render(
      <SectionNav
        appearance="segmented"
        aria-label="Views"
        items={views}
        onNavigate={onNavigate}
      />,
    );
    const trends = screen.getByRole('link', { name: 'Trends' });
    expect(fireEvent.click(trends)).toBe(false);
    expect(onNavigate).toHaveBeenCalledWith(views[2]);
    expect(fireEvent.click(trends, { metaKey: true })).toBe(true);
    expect(onNavigate).toHaveBeenCalledTimes(1);
  });

  it('reads a count pill in a view’s name', () => {
    render(
      <SectionNav
        appearance="segmented"
        aria-label="Views"
        items={[{ ...views[1]!, count: 4 }, views[0]!]}
      />,
    );
    const species = screen.getByRole('link', { name: 'Species 4' });
    expect(species.querySelector('.sw-section-nav-count')?.textContent).toBe(
      '4',
    );
  });

  it('is one row: it refuses verticalFrom', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(
        <SectionNav
          appearance="segmented"
          aria-label="Views"
          items={views}
          verticalFrom="md"
        />,
      ),
    ).toThrow('SectionNav segmented is one row; it takes no verticalFrom');
  });

  it('draws a grey track that scrolls inside itself, the current link raised', () => {
    const css = generateStylesheet();
    const nav = '.sw-section-nav.sw-section-nav-segmented';
    expect(css).toContain(
      `${nav} .sw-section-nav-list {\n  background: color-mix(in srgb, var(--sw-color-muted) 16%, transparent);`,
    );
    expect(css).toContain(
      '  flex-wrap: nowrap;\n  gap: 0;\n  max-width: 100%;\n  overflow-x: auto;',
    );
    expect(css).toContain(
      `[data-theme] ${nav} .sw-section-nav-link[aria-current]::before {\n  background: var(--sw-color-surface);`,
    );
    // A hovered view is tinted as a pill, and the current one's pill wins.
    const hover = `[data-theme] ${nav} .sw-section-nav-link:hover::before {\n  background: color-mix(in srgb, var(--sw-color-muted) 16%, transparent);`;
    expect(css).toContain(hover);
    expect(css.indexOf(hover)).toBeLessThan(
      css.indexOf(`[data-theme] ${nav} .sw-section-nav-link[aria-current]`),
    );
    expect(css).toContain(
      `[data-theme='dark'] ${nav} .sw-section-nav-link[aria-current]::before {\n  box-shadow: inset 0 0 0 1px var(--sw-color-muted);\n}`,
    );
    expect(css).toContain(
      `@media (forced-colors: active) {\n  ${nav} .sw-section-nav-list { border: 1px solid CanvasText; }\n  [data-theme] ${nav} .sw-section-nav-link[aria-current] { outline: 2px solid Highlight; outline-offset: -2px; }\n  [data-theme] ${nav} .sw-section-nav-link[aria-current]:focus-visible { outline: 3px solid CanvasText; outline-offset: -3px; }\n}`,
    );
    expect(utilityClassCatalog()).toContain('sw-section-nav-segmented');
  });
});
