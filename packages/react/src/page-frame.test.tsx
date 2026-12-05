import { cleanup, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { PageFrame, PageFrameFoot } from './components/PageFrame.js';
import { cssPageFrameClasses } from './css/css-page-frame.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const foot = () => document.querySelector('.sw-page-frame-foot')!;

describe('PageFrame', () => {
  it('is a header, the page in main and a foot after it', () => {
    render(
      <PageFrame
        foot={<button type="button">Save count</button>}
        header="Hide log"
      >
        <h1>Count the reed bed</h1>
      </PageFrame>,
    );
    const main = screen.getByRole('main');
    expect(main.className).toBe('sw-page-frame-main');
    expect(main.contains(screen.getByRole('heading'))).toBe(true);
    expect(main.previousElementSibling!.className).toBe('sw-page-frame-header');
    expect(main.nextElementSibling).toBe(foot());
    expect(foot().contains(screen.getByRole('button'))).toBe(true);
    // The actions follow the page in the document: its last stop.
    expect(main.contains(screen.getByRole('button'))).toBe(false);
  });

  it('draws a page’s own PageFrameFoot in the frame’s foot, from deep in the page', () => {
    function Page() {
      return (
        <section>
          <h1>Count the reed bed</h1>
          <PageFrameFoot>
            <button type="button">Save count</button>
          </PageFrameFoot>
        </section>
      );
    }
    render(
      <PageFrame>
        <Page />
      </PageFrame>,
    );
    const save = screen.getByRole('button', { name: 'Save count' });
    expect(foot().contains(save)).toBe(true);
    expect(screen.getByRole('main').contains(save)).toBe(false);
    expect(document.querySelector('.sw-page-frame-header')).toBeNull();
  });

  it('centres the page and the foot at the container width on request', () => {
    render(
      <PageFrame contentMaxWidth="container" foot="Saved">
        <p>Reed bed</p>
      </PageFrame>,
    );
    expect(screen.getByText('Reed bed').parentElement!.className).toBe(
      'sw-container',
    );
    expect(screen.getByText('Saved').className).toBe(
      'sw-page-frame-foot-inner sw-container',
    );
  });

  it('is at least the window tall, the page taking the room left and the foot stuck to the bottom', () => {
    const css = cssPageFrameClasses();
    expect(css).toContain(
      '.sw-page-frame {\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n  min-height: 100dvh;\n}',
    );
    expect(css).toMatch(/\.sw-page-frame-main \{[^}]*flex: 1 0 auto;/);
    expect(css).toMatch(
      /\.sw-page-frame-foot \{\n {2}bottom: 0;[^}]*position: sticky;\n {2}z-index: 3;\n\}/,
    );
    // The page and the foot share one inline gutter.
    expect(css).toMatch(
      /\.sw-page-frame-main,\n\.sw-page-frame-foot \{[^}]*padding-inline: var\(--sw-space-4\);/,
    );
    // An empty foot takes no room.
    expect(css).toContain(
      '.sw-page-frame-foot:has(> .sw-page-frame-foot-inner:empty) {\n  display: none;\n}',
    );
    expect(generateStylesheet()).toContain(css);
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining([
        'sw-page-frame',
        'sw-page-frame-header',
        'sw-page-frame-main',
        'sw-page-frame-foot',
        'sw-page-frame-foot-inner',
      ]),
    );
  });

  it('leaves an unused foot empty', () => {
    render(
      <PageFrame>
        <p>Reed bed</p>
      </PageFrame>,
    );
    expect(foot().firstElementChild!.childNodes).toHaveLength(0);
  });

  it('fails closed on an unknown width and on a foot outside a frame', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(
        // @ts-expect-error a width PageFrame does not have
        <PageFrame contentMaxWidth="reading">
          <p>Reed bed</p>
        </PageFrame>,
      ),
    ).toThrow(new RangeError('Unknown PageFrame contentMaxWidth: reading'));
    expect(() => render(<PageFrameFoot>Save</PageFrameFoot>)).toThrow(
      new RangeError('PageFrameFoot needs a PageFrame around it'),
    );
  });

  it('renders on the server, a page’s own foot arriving once mounted', () => {
    const html = renderToString(
      <PageFrame foot="Saved">
        <PageFrameFoot>Save count</PageFrameFoot>
      </PageFrame>,
    );
    expect(html).toContain('sw-page-frame-foot');
    expect(html).toContain('Saved');
    expect(html).not.toContain('Save count');
  });
});
