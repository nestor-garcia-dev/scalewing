import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { contrastRatio } from '@scalewing/tokens';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { forEveryTheme, tintOver } from './every-theme.test-support.js';
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  type TableMaxHeight,
  TableRow,
} from './index.js';
import {
  currentRowAccentShare,
  currentRowMutedShare,
  currentRowTones,
  currentRowToneShare,
} from './css/css-table-current.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import { blockShiftIntoView } from './scroll-into-track.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const birds = ['Heron', 'Harrier', 'Avocet'];

function Birds({
  current,
  maxHeight = 'fill',
}: {
  current?: string;
  maxHeight?: TableMaxHeight | 'fill';
}) {
  return (
    <Table aria-label="Birds" maxHeight={maxHeight}>
      <TableHeader>
        <TableRow>
          <TableCell as="th" labelVisuallyHidden>
            Bird
          </TableCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {birds.map((bird) => (
          <TableRow current={bird === current} key={bird}>
            <TableCell>{bird}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/** The row's place on the screen, inside a region 100 px tall from 0. */
function stubLayout(tops: Record<string, number>) {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function rect(this: HTMLElement) {
      const bird = birds.find((name) => this.textContent === name);
      const region = this.classList.contains('sw-table-bounded');
      const top =
        this.tagName === 'TR' && bird
          ? tops[bird]! - (this.closest('.sw-table-bounded')?.scrollTop ?? 0)
          : 0;
      const height = this.tagName === 'TR' ? 40 : region ? 100 : 20;
      return { top, bottom: top + height, height } as DOMRect;
    },
  );
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(100);
}

describe('Table maxHeight fill', () => {
  it('is bounded with no row count', () => {
    render(<Birds />);
    const region = screen.getByRole('group', { name: 'Birds' });
    expect(region.className).toBe(
      'sw-table-wrap sw-table-bounded sw-table-fill',
    );
    expect(region.style.getPropertyValue('--sw-table-max-rows')).toBe('');
  });

  it('refuses another word', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<Birds maxHeight={'tall' as 'fill'} />)).toThrow(
      RangeError,
    );
  });

  it('takes the room its column has left, through a Card too', () => {
    const css = generateStylesheet();
    expect(css).toContain(
      '.sw-table-fill,\n.sw-card:has(> .sw-table-fill) {\n  flex: 1 1 0%;\n  min-height: 0;\n}',
    );
    expect(utilityClassCatalog()).toContain('sw-table-fill');
  });
});

describe('TableRow current', () => {
  it('marks the one row', () => {
    render(<Birds current="Harrier" />);
    const row = screen.getByRole('row', { current: true });
    expect(row.textContent).toBe('Harrier');
    expect(row.className).toBe('sw-table-row-current');
    expect(row.getAttribute('aria-current')).toBe('true');
  });

  it('still hands its ref the row', () => {
    const ref = createRef<HTMLTableRowElement>();
    render(
      <table>
        <tbody>
          <TableRow ref={ref} />
        </tbody>
      </table>,
    );
    expect(ref.current!.tagName).toBe('TR');
  });

  it('comes into view clear of the pinned header when it becomes current', () => {
    stubLayout({ Heron: 20, Harrier: 60, Avocet: 100 });
    const { rerender } = render(<Birds current="Heron" />);
    const region = screen.getByRole('group', { name: 'Birds' });
    expect(region.scrollTop).toBe(0);
    rerender(<Birds current="Avocet" />);
    expect(region.scrollTop).toBe(40);
    rerender(<Birds current="Heron" />);
    expect(region.scrollTop).toBe(0);
  });

  it('stays in view through a resize, and leaves a person who scrolled away', () => {
    let resized = () => undefined as void;
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          // The row's own observer is the first to be made.
          resized = resizes++ === 0 ? callback : resized;
        }
        observe() {}
        disconnect() {}
      },
    );
    let resizes = 0;
    stubLayout({ Heron: 20, Harrier: 60, Avocet: 100 });
    render(<Birds current="Avocet" />);
    const region = screen.getByRole('group', { name: 'Birds' });
    expect(region.scrollTop).toBe(40);
    const shorten = (height: number) =>
      vi
        .spyOn(HTMLElement.prototype, 'clientHeight', 'get')
        .mockReturnValue(height);
    shorten(80);
    resized();
    expect(region.scrollTop).toBe(60);
    region.scrollTop = 0;
    fireEvent.scroll(region);
    shorten(70);
    resized();
    expect(region.scrollTop).toBe(0);
    vi.unstubAllGlobals();
  });

  it('leaves a table that scrolls with the page alone', () => {
    stubLayout({ Heron: 20, Harrier: 60, Avocet: 100 });
    render(
      <Table aria-label="Birds">
        <TableBody>
          <TableRow current>
            <TableCell>Avocet</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    expect(screen.getByRole('group').scrollTop).toBe(0);
  });

  it('shifts one axis by the nearer edge', () => {
    const view = { top: 20, bottom: 100 };
    expect(blockShiftIntoView({ top: 20, bottom: 60 }, view)).toBe(0);
    expect(blockShiftIntoView({ top: 90, bottom: 130 }, view)).toBe(30);
    expect(blockShiftIntoView({ top: 5, bottom: 45 }, view)).toBe(-15);
  });

  it('reads muted, struck and toned cells as text on the quiet fill', () => {
    const css = generateStylesheet();
    for (const state of [':hover', ':is(:active, :has(:focus-visible))']) {
      const row = `.sw-table .sw-table-row-current.sw-table-row-press${state}`;
      expect(css).toContain(
        `${row} > :is(td, th) * {\n  --sw-color-muted: var(--sw-color-text);\n}`,
      );
      expect(css).toContain(
        `${row} > [class*='sw-table-tone-'],\n${row}.sw-table-row-struck > :is(td, th) {\n  color: var(--sw-color-text);\n}`,
      );
    }
  });

  it('keeps its words and its muted words at 4.5:1 on the tint in every theme', () => {
    forEveryTheme((colors, label) => {
      const tint = tintOver(
        colors.accent,
        currentRowAccentShare,
        colors.surface,
      );
      const muted = tintOver(colors.muted, currentRowMutedShare, colors.text);
      expect(tint, label).not.toBe(colors.surface.toLowerCase());
      expect(contrastRatio(colors.text, tint), label).toBeGreaterThan(4.5);
      expect(contrastRatio(muted, tint), label).toBeGreaterThan(4.5);
      // Pressable and hovered, held or focused: every word reads as text.
      const filled = tintOver(colors.muted, 0.16, tint);
      expect(contrastRatio(colors.text, filled), label).toBeGreaterThan(4.5);
      for (const tone of currentRowTones) {
        const ink = tintOver(colors[tone], currentRowToneShare, colors.text);
        // A palette whose tone falls short on its own surface (the ledger's
        // named gaps) reads no worse on the tint.
        expect(
          contrastRatio(ink, tint),
          `${label} ${tone}`,
        ).toBeGreaterThanOrEqual(
          Math.min(4.5, contrastRatio(colors[tone], colors.surface)),
        );
      }
    });
  });
});

describe('TableCell labelVisuallyHidden', () => {
  it('keeps the heading for assistive technology only', () => {
    render(<Birds />);
    const heading = screen.getByRole('columnheader', { name: 'Bird' });
    expect(heading.className).toBe('sw-table-heading-hidden');
    expect(heading.firstElementChild!.className).toBe('sw-sr-only');
  });

  it('takes no room when the whole row is hidden', () => {
    expect(generateStylesheet()).toContain(
      '.sw-table > thead > tr:not(:has(> :not(.sw-table-heading-hidden))) > th {\n  border-bottom: 0;\n  padding-block: 0;\n}',
    );
  });

  it('is for a plain header cell', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const cell = (props: object) => () =>
      render(
        <table>
          <tbody>
            <tr>
              <TableCell labelVisuallyHidden {...(props as { as: 'th' })}>
                Bird
              </TableCell>
            </tr>
          </tbody>
        </table>,
      );
    expect(cell({})).toThrow(TypeError);
    expect(cell({ as: 'th', sort: 'none', onSort: () => undefined })).toThrow(
      TypeError,
    );
    expect(cell({ as: 'th', onPress: () => undefined })).toThrow(TypeError);
  });
});
