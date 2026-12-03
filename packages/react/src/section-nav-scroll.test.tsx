import { cleanup, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  SectionNav,
  sectionNavOverflows,
  type SectionNavItem,
} from './index.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const items: SectionNavItem[] = [
  { id: 'today', label: 'Today', href: '/today' },
  { id: 'herds', label: 'Herds', href: '/herds', current: 'page' },
];

describe('SectionNav overflow="scroll"', () => {
  it('wraps by default', () => {
    render(<SectionNav appearance="filled" aria-label="Pages" items={items} />);
    expect(screen.getByRole('navigation').className).toBe(
      'sw-section-nav sw-section-nav-filled',
    );
    expect(sectionNavOverflows).toEqual(['wrap', 'scroll']);
  });

  it('keeps a filled row on one line that scrolls, an edge with more marked', () => {
    vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(500);
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(200);
    render(
      <SectionNav
        appearance="filled"
        aria-label="Pages"
        items={items}
        overflow="scroll"
      />,
    );
    const nav = screen.getByRole('navigation', { name: 'Pages' });
    expect(nav.className).toContain('sw-section-nav-scroll');
    const list = screen.getByRole('list');
    expect(list.className).toContain('sw-section-nav-list');
    expect(list.className).toContain('sw-scroll-more-end');
    expect(screen.getByRole('link', { name: 'Herds' })).toBeTruthy();
  });

  it('is for a filled row alone', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const refused = 'SectionNav overflow="scroll" is for a filled row';
    expect(() =>
      render(<SectionNav aria-label="Pages" items={items} overflow="scroll" />),
    ).toThrow(refused);
    expect(() =>
      render(
        <SectionNav
          appearance="filled"
          aria-label="Pages"
          items={items}
          overflow="scroll"
          verticalFrom="md"
        />,
      ),
    ).toThrow(refused);
    expect(() =>
      render(
        <SectionNav
          aria-label="Pages"
          items={items}
          // @ts-expect-error an unknown overflow
          overflow="clip"
        />,
      ),
    ).toThrow('SectionNav overflow must be one of wrap, scroll');
  });

  it('brings the current link in past the faded edge', () => {
    const real = window.getComputedStyle;
    vi.spyOn(window, 'getComputedStyle').mockImplementation((node, pseudo) =>
      Object.assign(real(node, pseudo), {
        scrollPaddingLeft: '24px',
        scrollPaddingRight: '24px',
      }),
    );
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(200);
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
      function (this: Element) {
        return (
          this.hasAttribute('aria-current')
            ? { left: 300, right: 360 }
            : { left: 0, right: 200 }
        ) as DOMRect;
      },
    );
    render(
      <SectionNav
        appearance="filled"
        aria-label="Pages"
        items={items}
        overflow="scroll"
      />,
    );
    expect(screen.getByRole('list').scrollLeft).toBe(360 - (200 - 24));
  });

  it('renders on the server as the plain row', () => {
    const html = renderToString(
      <SectionNav
        appearance="filled"
        aria-label="Pages"
        items={items}
        overflow="scroll"
      />,
    );
    expect(html).toContain('<ul class="sw-section-nav-list">');
  });

  it('drops every fade in forced colours, each way of reading', () => {
    const css = generateStylesheet();
    const faded = [
      ...css.matchAll(/^(\S.*sw-section-nav-scroll.*) \{ mask-image: linear/gm),
    ].map((match) => match[1]);
    expect(faded).toHaveLength(5);
    const after = css.slice(css.indexOf(faded.at(-1) + ' {'));
    const reset = after.slice(
      after.indexOf('@media (forced-colors: active)'),
      after.indexOf('mask-image: none'),
    );
    const dropped = reset.split(/[,{]/).map((part) => part.trim());
    for (const selector of faded) expect(dropped).toContain(selector);
  });

  it('generates the scrolling row, its fades and forced colours', () => {
    const css = generateStylesheet();
    expect(utilityClassCatalog()).toContain('sw-section-nav-scroll');
    const list = '.sw-section-nav.sw-section-nav-scroll .sw-section-nav-list';
    expect(css).toContain(
      `${list} {\n  flex-wrap: nowrap;\n  overflow-x: auto;`,
    );
    expect(css).toContain(
      `${list}.sw-scroll-more-end { mask-image: linear-gradient(to left, transparent, #000 var(--sw-space-5)); }`,
    );
  });
});
