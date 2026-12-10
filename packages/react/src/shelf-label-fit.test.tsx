import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  type FitState,
  giveWaySteps,
  labelFit,
  nextFit,
  shelfLabelGiveWay,
  startFit,
} from './components/shelf-label/shelf-label-fit.js';
import { ShelfLabel, type ShelfLabelProps } from './index.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

/** A ResizeObserver stand-in whose callbacks the test calls, with an entry per observed element. */
function stubResizeObserver() {
  const observers: {
    callback: ResizeObserverCallback;
    targets: Set<Element>;
  }[] = [];
  vi.stubGlobal(
    'ResizeObserver',
    class {
      targets = new Set<Element>();
      constructor(callback: ResizeObserverCallback) {
        observers.push({ callback, targets: this.targets });
      }
      observe(target: Element) {
        this.targets.add(target);
      }
      unobserve(target: Element) {
        this.targets.delete(target);
      }
      disconnect() {
        this.targets.clear();
      }
    },
  );
  return () => {
    for (const { callback, targets } of observers) {
      const entries = [...targets].map((target) => ({ target }));
      callback(
        entries as unknown as ResizeObserverEntry[],
        {} as ResizeObserver,
      );
    }
  };
}

const full = {
  detail: '32 oz',
  box: 'Box of 12',
  lines: ['Reg. 15.49 · Save 2.50', 'Ends Wed, Dec 16'],
  department: 'Bird food',
  date: 'Dec 8',
};

describe('the give-way order', () => {
  it('gives way department and day first, then the size, the box and the small lines', () => {
    expect(shelfLabelGiveWay).toEqual([
      'meta-one-line',
      'meta-one',
      'meta-none',
      'detail',
      'box',
      'second-line',
      'first-line',
    ]);
    const fits = Array.from({ length: 8 }, (_, taken) => labelFit(full, taken));
    expect(fits[0]).toEqual({
      meta: ['Bird food', 'Dec 8'],
      metaJoined: false,
      detail: true,
      box: true,
      lines: full.lines,
    });
    expect(fits[1]).toMatchObject({
      meta: ['Bird food', 'Dec 8'],
      metaJoined: true,
    });
    // The day stays, not the department.
    expect(fits[2]).toMatchObject({ meta: ['Dec 8'], metaJoined: false });
    expect(fits[3]).toMatchObject({ meta: [], detail: true });
    expect(fits[4]).toMatchObject({ detail: false, box: true });
    expect(fits[5]).toMatchObject({ box: false, lines: full.lines });
    expect(fits[6]!.lines).toEqual([full.lines[0]]);
    expect(fits[7]!.lines).toEqual([]);
  });

  it('skips a step its fields have nothing for', () => {
    expect(
      giveWaySteps({ department: 'Bird food', lines: ['Each 6.49'] }),
    ).toEqual(['meta-none', 'first-line']);
    expect(labelFit({ department: 'Bird food' }, 1).meta).toEqual([]);
    // With no day, the department is the one that stays.
    expect(giveWaySteps({ department: 'Bird food', date: 'Dec 8' })).toEqual([
      'meta-one-line',
      'meta-one',
      'meta-none',
    ]);
    expect(giveWaySteps({})).toEqual([]);
  });
});

describe('finding a fit', () => {
  /** Runs the state machine against a fit test, as a label's layouts do. */
  function settle(steps: number, fits: (taken: readonly boolean[]) => boolean) {
    let state: FitState | null = startFit(steps);
    let last: FitState = state;
    let measures = 0;
    while (state !== null) {
      last = state;
      measures += 1;
      state = nextFit(state, !fits(state.taken));
    }
    return { taken: last.taken, measures };
  }

  it('takes steps in order until it fits, then gives back those that did not help', () => {
    // Only the fourth step (the size) frees room.
    const { taken } = settle(7, (taken) => taken[3]!);
    expect(taken).toEqual([false, false, false, true, false, false, false]);
  });

  it('keeps an earlier step that was needed with the one that made it fit', () => {
    // Needs both the first and the fourth.
    const { taken } = settle(7, (taken) => taken[0]! && taken[3]!);
    expect(taken).toEqual([true, false, false, true, false, false, false]);
  });

  it('takes nothing when it fits, and every step when nothing fits', () => {
    expect(settle(7, () => true).taken.every((step) => !step)).toBe(true);
    expect(settle(3, () => false).taken).toEqual([true, true, true]);
    expect(nextFit(startFit(0), true)).toBeNull();
  });
});

/**
 * A layout stand-in: a label is 6 rows tall, and each drawn part takes a
 * row (the name, the price's head and the foot take three between them).
 */
function stubLayout(
  shown: () => boolean = () => true,
  room: () => number = () => 60,
) {
  const rows = (label: Element) =>
    3 +
    label.querySelectorAll(
      '.sw-shelf-label-box, .sw-shelf-label-detail, .sw-shelf-label-lines > span',
    ).length +
    Math.max(
      0,
      label.querySelectorAll('.sw-shelf-label-meta > span').length -
        label.querySelectorAll('.sw-shelf-label-lines > span').length,
    );
  const isLabel = (element: Element) =>
    element.classList.contains('sw-shelf-label');
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(
    function (this: HTMLElement) {
      if (!shown()) return 0;
      return isLabel(this) ? room() : 10;
    },
  );
  vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockImplementation(
    function (this: HTMLElement) {
      if (!shown()) return 0;
      return isLabel(this) ? rows(this) * 10 : 10;
    },
  );
}

describe('ShelfLabel gives way by whole lines', () => {
  const tag: ShelfLabelProps = {
    name: 'Meadow Wild Bird Seed Mix',
    price: { currency: '$', amount: '71.99' },
    ...full,
    lines: ['Each 6.49'],
  };

  it('joins the department and the day, then drops the size, never the price or the name', () => {
    stubLayout();
    // 3 + box + detail + one line + one extra meta row = 7 rows: one over.
    render(<ShelfLabel {...tag} />);
    const label = screen.getByRole('article');
    expect(
      [...label.querySelectorAll('.sw-shelf-label-meta > span')].map(
        (span) => span.textContent,
      ),
    ).toEqual(['Bird food · Dec 8']);
    expect(label.querySelector('.sw-shelf-label-detail')).not.toBeNull();
    expect(label.querySelector('.sw-shelf-label-name')!.textContent).toBe(
      'Meadow Wild Bird Seed Mix',
    );
    expect(label.querySelector('.sw-shelf-label-price')).not.toBeNull();
  });

  it('gives way until it fits, then gives back what did not help', () => {
    stubLayout();
    render(
      <ShelfLabel {...tag} lines={['Reg. 15.49 · Save 2.50', 'Limit 4']} />,
    );
    // 3 + box + detail + two lines = 7 rows, the meta beside the lines:
    // the meta gives way first but frees no row, so it comes back whole
    // once the size has given way.
    const label = screen.getByRole('article');
    expect(
      [...label.querySelectorAll('.sw-shelf-label-meta > span')].map(
        (span) => span.textContent,
      ),
    ).toEqual(['Bird food', 'Dec 8']);
    expect(label.querySelector('.sw-shelf-label-detail')).toBeNull();
    expect(label.querySelector('.sw-shelf-label-box')).not.toBeNull();
    expect(label.querySelectorAll('.sw-shelf-label-lines > span')).toHaveLength(
      2,
    );
  });

  it('draws every part where nothing is laid out', () => {
    render(<ShelfLabel {...tag} />);
    const label = screen.getByRole('article');
    expect(label.querySelectorAll('.sw-shelf-label-meta > span')).toHaveLength(
      2,
    );
    expect(label.querySelector('.sw-shelf-label-detail')).not.toBeNull();
  });

  it('fits itself once it gets a size, after mounting with none (a closed Dialog)', () => {
    let shown = false;
    stubLayout(() => shown);
    const resize = stubResizeObserver();
    render(<ShelfLabel {...tag} />);
    const label = screen.getByRole('article');
    // No size: every part, nothing measured.
    expect(label.querySelectorAll('.sw-shelf-label-meta > span')).toHaveLength(
      2,
    );
    shown = true;
    act(() => resize());
    expect(
      [...label.querySelectorAll('.sw-shelf-label-meta > span')].map(
        (span) => span.textContent,
      ),
    ).toEqual(['Bird food · Dec 8']);
  });

  it('shares one observer, so labels shown together fit in one flush', () => {
    let shown = false;
    stubLayout(() => shown);
    const resize = stubResizeObserver();
    const made = vi.fn();
    const Stub = globalThis.ResizeObserver;
    vi.stubGlobal(
      'ResizeObserver',
      class extends Stub {
        constructor(callback: ResizeObserverCallback) {
          super(callback);
          made();
        }
      },
    );
    render(
      <>
        <ShelfLabel {...tag} />
        <ShelfLabel {...tag} />
        <ShelfLabel {...tag} />
      </>,
    );
    expect(made).toHaveBeenCalledTimes(1);
    shown = true;
    act(() => resize());
    for (const label of screen.getAllByRole('article')) {
      expect(
        [...label.querySelectorAll('.sw-shelf-label-meta > span')].map(
          (span) => span.textContent,
        ),
      ).toEqual(['Bird food · Dec 8']);
    }
  });

  it('fits itself again when the document’s fonts finish loading', () => {
    let room = 60;
    stubLayout(
      () => true,
      () => room,
    );
    const fonts = new EventTarget();
    Object.defineProperty(document, 'fonts', {
      configurable: true,
      value: fonts,
    });
    try {
      render(<ShelfLabel {...tag} />);
      const label = screen.getByRole('article');
      expect(
        label.querySelectorAll('.sw-shelf-label-meta > span'),
      ).toHaveLength(1);
      // A narrower face loads: the tag has room again for both lines.
      room = 70;
      act(() => {
        fonts.dispatchEvent(new Event('loadingdone'));
      });
      expect(
        label.querySelectorAll('.sw-shelf-label-meta > span'),
      ).toHaveLength(2);
    } finally {
      Reflect.deleteProperty(document, 'fonts');
    }
  });
});
