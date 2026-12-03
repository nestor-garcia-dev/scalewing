import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SectionNav } from './index.js';

const observed = new Map<Element, () => void>();
let disconnected = 0;

beforeEach(() => {
  observed.clear();
  disconnected = 0;
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(private readonly callback: () => void) {}
      observe(node: Element) {
        const other = observed.get(node);
        observed.set(node, () => {
          other?.();
          this.callback();
        });
      }
      disconnect() {
        disconnected += 1;
      }
    },
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('a row that keeps its current link in view', () => {
  it('brings it in again when the row’s width changes, and only then', () => {
    let width = 200;
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(
      () => width,
    );
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
      function (this: Element) {
        return (
          this.hasAttribute('aria-current')
            ? { left: 120, right: 190 }
            : { left: 0, right: width }
        ) as DOMRect;
      },
    );
    const { unmount } = render(
      <SectionNav
        appearance="filled"
        aria-label="Pages"
        items={[
          { id: 'today', label: 'Today', href: '/today' },
          { id: 'herds', label: 'Herds', href: '/herds', current: 'page' },
        ]}
        overflow="scroll"
      />,
    );
    const row = screen.getByRole('list');
    expect(row.scrollLeft).toBe(0);
    act(() => observed.get(row)?.());
    expect(row.scrollLeft).toBe(0);
    // Its neighbour grew: the row is narrower and the link is out of it.
    width = 180;
    act(() => observed.get(row)?.());
    expect(row.scrollLeft).toBe(10);
    unmount();
    expect(disconnected).toBeGreaterThan(0);
  });
});
