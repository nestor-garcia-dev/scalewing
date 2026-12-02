import { act, cleanup, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ListGroup } from './components/ListGroup.js';
import { ListRow } from './components/ListRow.js';
import { listFitHeight, listRowBottoms } from './list-fit.js';

const name = 'Waders on the mudflat';
/* 18 tiles three across: six rows of 58 px tiles, 12 px apart. */
const birds = Array.from({ length: 18 }, (_, index) => `Wader ${index + 1}`);
const regionTop = 100;
const regionBottom = regionTop + 5 * 70 + 58;
/* A line 16 px under the list, 50 px tall, then the page ends. */
const after = { top: regionBottom + 16, bottom: regionBottom + 66 };

function box(top: number, bottom: number): DOMRect {
  return {
    top,
    bottom,
    left: 0,
    right: 0,
    width: 0,
    height: bottom - top,
    x: 0,
    y: top,
    toJSON: () => ({}),
  };
}

function setWindowHeight(height: number) {
  Object.defineProperty(document.documentElement, 'clientHeight', {
    configurable: true,
    value: height,
  });
}

beforeEach(() => {
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: Element) {
      if (this.tagName === 'LI') {
        const index = Array.from(this.parentElement?.children ?? []).indexOf(
          this,
        );
        const top = regionTop + Math.floor(index / 3) * 70;
        return box(top, top + 58);
      }
      if (this.classList.contains('sw-list-group-scroll'))
        return box(regionTop, regionBottom);
      if (this.classList.contains('sw-list-group'))
        return box(regionTop, regionBottom);
      if (this.id === 'after') return box(after.top, after.bottom);
      if (this.tagName === 'H1') return box(40, 80);
      // The page and every box holding it end with the line.
      return box(0, after.bottom);
    },
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function renderPage() {
  render(
    <div>
      <h1>Low tide</h1>
      <ListGroup aria-label={name} maxHeight={{ rows: 'fit' }} variant="tiles">
        {birds.map((bird) => (
          <ListRow key={bird} onPress={() => undefined} title={bird} />
        ))}
      </ListGroup>
      <p id="after">Counted at dawn</p>
    </div>,
  );
  return screen.getByRole('group', { name });
}

describe('ListGroup maxHeight rows fit', () => {
  it('keeps the whole rows the window has room for, none cut', () => {
    // 500 px less the 100 px above and the 66 px below leave 334 px: four
    // rows of tiles end at 268 px, a fifth would end at 338 px.
    setWindowHeight(500);
    const region = renderPage();
    expect(region.style.getPropertyValue('--sw-list-fit-height')).toBe('268px');
    expect(region.style.getPropertyValue('--sw-list-max-rows')).toBe('');
  });

  it('shows every row without a bound when they all fit, and measures again on a resize', () => {
    setWindowHeight(1000);
    const region = renderPage();
    expect(region.style.getPropertyValue('--sw-list-fit-height')).toBe('');
    setWindowHeight(500);
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    expect(region.style.getPropertyValue('--sw-list-fit-height')).toBe('268px');
  });

  it('keeps one row in a window with no room for any', () => {
    setWindowHeight(150);
    expect(renderPage().style.getPropertyValue('--sw-list-fit-height')).toBe(
      '58px',
    );
  });

  /** A ResizeObserver stand-in that records what each instance observes. */
  function stubObservers() {
    const instances: {
      observed: Element[];
      disconnect: ReturnType<typeof vi.fn>;
    }[] = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        own = { observed: [] as Element[], disconnect: vi.fn() };
        constructor() {
          instances.push(this.own);
        }
        observe(element: Element) {
          this.own.observed.push(element);
        }
        unobserve() {}
        disconnect() {
          this.own.disconnect();
        }
      },
    );
    return instances;
  }

  it('watches the region, every box holding it and its list, and lets go on unmount', () => {
    setWindowHeight(500);
    const instances = stubObservers();
    const added = vi.spyOn(window, 'addEventListener');
    const removed = vi.spyOn(window, 'removeEventListener');
    try {
      const region = renderPage();
      // The fit's own observer is the one that watches the document.
      const fit = instances.filter((each) =>
        each.observed.includes(document.documentElement),
      );
      expect(fit).toHaveLength(1);
      const expected: Element[] = [];
      for (let box: Element | null = region; box; box = box.parentElement)
        expected.push(box);
      const list = region.querySelector('ul');
      expect(list).not.toBeNull();
      if (list) expected.push(list);
      expect(fit[0]?.observed).toEqual(expected);
      const onResize = added.mock.calls.find(([type]) => type === 'resize');
      expect(onResize).toBeDefined();
      cleanup();
      expect(fit[0]?.disconnect).toHaveBeenCalledTimes(1);
      expect(removed).toHaveBeenCalledWith('resize', onResize?.[1]);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('observes only inside the region for a list bounded to a row count', () => {
    const instances = stubObservers();
    const added = vi.spyOn(window, 'addEventListener');
    try {
      render(
        <ListGroup aria-label={name} maxHeight={{ rows: 4 }} variant="tiles">
          {birds.map((bird) => (
            <ListRow key={bird} onPress={() => undefined} title={bird} />
          ))}
        </ListGroup>,
      );
      // Only the scroll region's own edge marks observe it and its list.
      const region = screen.getByRole('group', { name });
      expect(instances.length).toBeGreaterThan(0);
      for (const each of instances)
        for (const element of each.observed)
          expect(region.contains(element)).toBe(true);
      expect(added.mock.calls.some(([type]) => type === 'resize')).toBe(false);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('renders on the server with every row and no fit height', () => {
    const html = renderToString(
      <ListGroup aria-label={name} maxHeight={{ rows: 'fit' }} variant="tiles">
        {birds.map((bird) => (
          <ListRow key={bird} onPress={() => undefined} title={bird} />
        ))}
      </ListGroup>,
    );
    expect(html).not.toContain('--sw-list-fit-height');
    expect(html).not.toContain('--sw-list-max-rows');
    expect(html.match(/<li/g)).toHaveLength(birds.length);
  });
});

describe('listFitHeight', () => {
  const tiles = [
    { top: 0, bottom: 58 },
    { top: 0.5, bottom: 60 },
    { top: 70, bottom: 128 },
    { top: 140, bottom: 198 },
  ];

  it('groups tiles that start together into one row, ending at the lowest', () => {
    expect(listRowBottoms(tiles)).toEqual([60, 128, 198]);
    expect(listRowBottoms([])).toEqual([]);
  });

  it('is the bottom of the last whole row that fits, or null when all fit', () => {
    expect(listFitHeight(tiles, 198)).toBeNull();
    expect(listFitHeight(tiles, 197.5)).toBe(128);
    expect(listFitHeight(tiles, 10)).toBe(60);
    expect(listFitHeight([], 0)).toBeNull();
  });

  it('never exceeds the room: the room is floored, the bottom never rounded up', () => {
    const fractional = [
      { top: 0, bottom: 58.4 },
      { top: 70.4, bottom: 128.6 },
      { top: 140.6, bottom: 198.8 },
    ];
    // 128.6 is past a room floored to 128: one row, at its measured bottom.
    expect(listFitHeight(fractional, 128.9)).toBe(58.4);
    expect(listFitHeight(fractional, 129.2)).toBe(128.6);
    expect(listFitHeight(fractional, 198.9)).toBe(128.6);
    expect(listFitHeight(fractional, 199)).toBeNull();
  });
});
