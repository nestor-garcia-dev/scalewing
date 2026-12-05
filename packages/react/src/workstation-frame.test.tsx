import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { WorkstationFrame, workstationMainAligns } from './index.js';
import { cssWorkstationFrameClasses } from './css/css-workstation-frame.js';
import { utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function frame(extra: Partial<Parameters<typeof WorkstationFrame>[0]> = {}) {
  return (
    <WorkstationFrame
      header={<header>Hide 2</header>}
      mainFoot={<button type="button">Find</button>}
      side={<p>Last bird</p>}
      sideFoot={<button type="button">Finish</button>}
      sideLabel="Total"
      {...extra}
    >
      <p>Birds</p>
    </WorkstationFrame>
  );
}

describe('WorkstationFrame', () => {
  it('is a banner, a main and a named aside, each column ending in its foot', () => {
    render(frame());
    expect(screen.getByRole('banner').textContent).toBe('Hide 2');
    const main = screen.getByRole('main');
    expect(main.lastElementChild!.className).toBe('sw-workstation-main-foot');
    expect(main.firstElementChild!.textContent).toBe('Birds');
    const side = screen.getByRole('complementary', { name: 'Total' });
    expect(side.firstElementChild!.textContent).toBe('Last bird');
    expect(side.lastElementChild!.className).toBe('sw-workstation-side-foot');
  });

  it('leaves out what it is not given', () => {
    render(
      frame({ mainFoot: undefined, side: undefined, sideFoot: undefined }),
    );
    expect(screen.queryByRole('complementary')).toBeNull();
    expect(screen.getByRole('main').children).toHaveLength(1);
  });

  it('needs a name for its side', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(frame({ sideLabel: ' ' }))).toThrow(
      new RangeError('WorkstationFrame side needs a nonempty sideLabel'),
    );
  });

  it('makes a column a keyboard stop only while it scrolls', () => {
    render(frame());
    const body = screen.getByRole('complementary')
      .firstElementChild as HTMLElement;
    expect(body.hasAttribute('tabindex')).toBe(false);
    for (const [key, value] of Object.entries({
      scrollTop: 0,
      scrollHeight: 400,
      clientHeight: 200,
    }))
      Object.defineProperty(body, key, { configurable: true, value });
    fireEvent.scroll(body);
    expect(body.tabIndex).toBe(0);
    expect(body.className).toBe(
      'sw-workstation-side-body sw-scroll-more-bottom',
    );
  });

  it('measures content swapped in later, and names the side while it is a stop', async () => {
    const { rerender } = render(frame({ side: <p>Short</p> }));
    const body = screen.getByRole('complementary')
      .firstElementChild as HTMLElement;
    Object.defineProperty(body, 'clientHeight', { value: 200 });
    Object.defineProperty(body, 'scrollHeight', {
      get: () => (body.textContent === 'Short' ? 100 : 400),
    });
    rerender(frame({ side: <section key="long">Long</section> }));
    const stop = await screen.findByRole('group', { name: 'Total' });
    expect(stop).toBe(body);
    expect(stop.tabIndex).toBe(0);
    rerender(frame({ side: <p>Short</p> }));
    await waitFor(() => expect(body.hasAttribute('tabindex')).toBe(false));
    expect(body.hasAttribute('role')).toBe(false);
  });

  it('fills the main column by default and centres a gate on request', () => {
    const { rerender } = render(frame());
    expect(screen.getByRole('main').className).toBe('sw-workstation-main');
    rerender(frame({ mainAlign: 'center' }));
    expect(screen.getByRole('main').className).toBe(
      'sw-workstation-main sw-workstation-main-center',
    );
    rerender(frame({ mainAlign: 'top' }));
    expect(screen.getByRole('main').className).toBe(
      'sw-workstation-main sw-workstation-main-top',
    );
    expect(workstationMainAligns).toEqual(['fill', 'center', 'top']);
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(frame({ mainAlign: 'end' as never }))).toThrow(
      new RangeError('Unknown WorkstationFrame mainAlign: end'),
    );
  });

  it('centres a gate at 35rem on both axes with auto margins, so tall content scrolls from its top', () => {
    const css = cssWorkstationFrameClasses();
    const body = '.sw-workstation-main-center > .sw-workstation-main-body';
    expect(css).toContain(
      `${body} > *,\n.sw-workstation-main-top > .sw-workstation-main-body > * {\n  align-self: center;\n  box-sizing: border-box;\n  flex: none;\n  max-width: 35rem;\n  width: 100%;\n}`,
    );
    expect(css).toContain(
      `${body} > :first-child {\n  margin-block-start: auto;\n}`,
    );
    expect(css).toContain(
      `${body} > :last-child {\n  margin-block-end: auto;\n}`,
    );
    expect(css).not.toContain('justify-content: center');
    expect(utilityClassCatalog()).toContain('sw-workstation-main-center');
  });

  it("anchors a top column at the body's top, level with the side's first line", () => {
    const css = cssWorkstationFrameClasses();
    // The same padding the side's body starts with.
    expect(css).toContain(
      '.sw-workstation-main-top > .sw-workstation-main-body {\n  padding-block-start: var(--sw-space-5);\n}',
    );
    expect(css).toMatch(
      /\.sw-workstation-side-body \{\n {2}padding: var\(--sw-space-5\);/,
    );
    // No auto margins: it starts at the top, never centred down the column.
    expect(css).not.toMatch(/sw-workstation-main-top[^{]*\{[^}]*margin-block/);
    expect(utilityClassCatalog()).toContain('sw-workstation-main-top');
  });

  it('renders on the server', () => {
    expect(renderToString(frame())).toContain('sw-workstation-side');
  });

  it('takes exactly the window where it fits, and stacks elsewhere', () => {
    const css = cssWorkstationFrameClasses();
    expect(css).toContain(
      '@media screen and (min-width: 48rem) and (min-height: 30rem) {\n  .sw-workstation {\n    height: 100vh;\n    height: 100dvh;',
    );
    expect(css).toContain('width: min(25rem, 44%);');
    expect(css).toContain('border-inline-start: 1px solid');
    expect(css).not.toMatch(/(left|right):/);
    expect(utilityClassCatalog()).toContain('sw-workstation');
  });
});
