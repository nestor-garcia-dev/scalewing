import { contrastRatio } from '@scalewing/tokens';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { StrictMode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  type TableRowNoteTone,
  TableSelectCell,
  tableRowNoteTones,
} from './index.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import { forEveryTheme } from './every-theme.test-support.js';

afterEach(() => cleanup());

function Lines({
  note,
  noteTone,
  onChoose = () => {},
}: {
  note?: string;
  noteTone?: TableRowNoteTone;
  onChoose?: (id: string) => void;
}) {
  return (
    <Table aria-label="Sightings">
      <TableBody>
        <TableRow note={note} noteTone={noteTone} pressable>
          <TableCell onPress={() => onChoose('heron')}>Grey heron</TableCell>
          <TableCell numeric>12</TableCell>
        </TableRow>
        <TableRow current nested note="Ring 071 waiting" pressable>
          <TableCell onPress={() => onChoose('ring')}>Ring 071</TableCell>
          <TableCell numeric>−1</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

const rows = () => screen.getAllByRole('row');

describe('TableRow note', () => {
  it('draws one quiet line under the first cell, inside it, in its tone', () => {
    render(<Lines note="2 for 5.00 · saves 0.38" noteTone="success" />);
    const [first, second] = rows()[0]!.querySelectorAll('td');
    const note = first!.querySelector('.sw-table-row-note')!;
    expect(note.textContent).toBe('2 for 5.00 · saves 0.38');
    expect(note.className).toBe('sw-table-row-note sw-table-row-note-success');
    // Under the cell's own content, outside its action, so the button's
    // name stays the row's name.
    expect(note.previousElementSibling?.tagName).toBe('BUTTON');
    expect(screen.getByRole('button', { name: 'Grey heron' })).toBeTruthy();
    expect(second!.querySelector('.sw-table-row-note')).toBeNull();
    // Read with the cell, and the row is still one row.
    expect(first!.textContent).toBe('Grey heron2 for 5.00 · saves 0.38');
    expect(rows()).toHaveLength(2);
  });

  it('is muted by default and draws nothing without words', () => {
    const { rerender } = render(<Lines note="Never discount" />);
    expect(
      rows()[0]!
        .querySelector('.sw-table-row-note')!
        .classList.contains('sw-table-row-note-muted'),
    ).toBe(true);
    rerender(<Lines note="" />);
    expect(rows()[0]!.querySelector('.sw-table-row-note')).toBeNull();
  });

  it('keeps a press on the note the row’s press', () => {
    const onChoose = vi.fn();
    render(<Lines note="Waiting for its item" onChoose={onChoose} />);
    fireEvent.click(rows()[0]!.querySelector('.sw-table-row-note')!);
    expect(onChoose).toHaveBeenCalledWith('heron');
  });

  it('goes under the first cell after a select column, into fragments', () => {
    render(
      <Table aria-label="Price changes">
        <TableBody>
          <TableRow note="Box of 24 · 16.59">
            <TableSelectCell
              checked={false}
              label="Select Grey heron"
              onCheckedChange={() => {}}
            />
            <>
              <TableCell>Grey heron</TableCell>
              <TableCell numeric>1.09</TableCell>
            </>
          </TableRow>
        </TableBody>
      </Table>,
    );
    const cells = rows()[0]!.querySelectorAll('td');
    expect(cells[0]!.querySelector('.sw-table-row-note')).toBeNull();
    expect(cells[1]!.querySelector('.sw-table-row-note')?.textContent).toBe(
      'Box of 24 · 16.59',
    );
    expect(cells[2]!.querySelector('.sw-table-row-note')).toBeNull();
  });

  it('stops at its cell: a table inside the first cell has no note', () => {
    render(
      <Table aria-label="Outer">
        <TableBody>
          <TableRow note="Outer note">
            <TableCell>
              <Table aria-label="Inner">
                <TableBody>
                  <TableRow>
                    <TableCell>Inner cell</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    expect(document.querySelectorAll('.sw-table-row-note')).toHaveLength(1);
  });

  it('refuses a tone it cannot draw', () => {
    expect(() =>
      render(<Lines note="x" noteTone={'danger' as TableRowNoteTone} />),
    ).toThrow(RangeError);
  });
});

describe('TableRow note coming and going', () => {
  function Row({ note }: { note?: string }) {
    return (
      <Table aria-label="Lines">
        <TableBody>
          <TableRow nested={note !== undefined} note={note}>
            <TableCell>Grey heron</TableCell>
            <TableCell>
              <input aria-label="Count" defaultValue="12" />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
  }

  it('keeps every cell, and the focus in another, as a note or nesting comes and goes', () => {
    const { rerender } = render(<Row />);
    const cell = rows()[0]!.querySelector('td')!;
    const field = screen.getByRole('textbox', { name: 'Count' });
    field.focus();
    rerender(<Row note="Waiting for its bird" />);
    expect(rows()[0]!.querySelector('td')).toBe(cell);
    expect(screen.getByRole('textbox', { name: 'Count' })).toBe(field);
    expect(document.activeElement).toBe(field);
    expect(cell.querySelector('.sw-table-row-note')).not.toBeNull();
    rerender(<Row />);
    expect(rows()[0]!.querySelector('td')).toBe(cell);
    expect(document.activeElement).toBe(field);
    expect(cell.querySelector('.sw-table-row-note')).toBeNull();
  });

  it('draws the note once when a first child draws several cells, in React and in Strict Mode', () => {
    function TwoCells() {
      return (
        <>
          <TableCell>Grey heron</TableCell>
          <TableCell>Ring 071</TableCell>
        </>
      );
    }
    function Lines({ count }: { count: number }) {
      return (
        <Table aria-label="Lines">
          <TableBody>
            <TableRow nested note="Pair seen">
              <TwoCells />
              <TableCell numeric>{count}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
    }
    const { rerender } = render(
      <StrictMode>
        <Lines count={2} />
      </StrictMode>,
    );
    const check = () => {
      const cells = rows()[0]!.querySelectorAll('td');
      expect(document.querySelectorAll('.sw-table-row-note')).toHaveLength(1);
      expect(cells[0]!.querySelector('.sw-table-row-note')?.textContent).toBe(
        'Pair seen',
      );
      expect(cells[1]!.querySelector('.sw-table-row-note')).toBeNull();
      expect(cells[2]!.querySelector('.sw-table-row-note')).toBeNull();
      // Both cells the child draws are marked nested; the CSS indents the first.
      expect(cells[1]!.classList.contains('sw-table-cell-nested')).toBe(true);
    };
    check();
    rerender(
      <StrictMode>
        <Lines count={3} />
      </StrictMode>,
    );
    check();
  });
});

describe('TableRow nested', () => {
  it('indents its first cell and stays a row to choose and press', () => {
    const onChoose = vi.fn();
    render(<Lines onChoose={onChoose} />);
    const nested = rows()[1]!;
    const [first, second] = nested.querySelectorAll('td');
    expect(first!.classList.contains('sw-table-cell-nested')).toBe(true);
    expect(second!.classList.contains('sw-table-cell-nested')).toBe(false);
    expect(nested.getAttribute('aria-current')).toBe('true');
    expect(nested.classList.contains('sw-table-row-press')).toBe(true);
    fireEvent.click(second!);
    expect(onChoose).toHaveBeenCalledWith('ring');
    expect(first!.querySelector('.sw-table-row-note')?.textContent).toBe(
      'Ring 071 waiting',
    );
  });

  it('is for a default row only', () => {
    expect(() =>
      render(
        <Table aria-label="x">
          <TableBody>
            <TableRow nested variant="sub">
              <TableCell>x</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      ),
    ).toThrow(TypeError);
  });
});

describe('TableRow note CSS', () => {
  const css = generateStylesheet();

  it('lists its classes and tones', () => {
    expect(tableRowNoteTones).toEqual(['muted', 'success', 'warning']);
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining([
        'sw-table-row-note',
        'sw-table-row-note-muted',
        'sw-table-row-note-success',
        'sw-table-row-note-warning',
        'sw-table-cell-nested',
      ]),
    );
  });

  it('draws the note in the data type and its tone, and indents in every density', () => {
    expect(css).toContain('.sw-table-row-note {\n  display: block;');
    expect(css).toContain('font-size: 13px;');
    expect(css).toContain(
      '.sw-table-row-note-warning {\n  color: var(--sw-color-warning);\n}',
    );
    expect(css).toContain(
      '.sw-table .sw-table-cell-nested:not(.sw-table-cell-nested ~ .sw-table-cell-nested) {\n  padding-inline-start: calc(var(--sw-space-3) + var(--sw-space-5));',
    );
    expect(css).toContain(
      '.sw-table-compact .sw-table-cell-nested:not(.sw-table-cell-nested ~ .sw-table-cell-nested) {\n  padding-inline-start: calc(var(--sw-space-2) + var(--sw-space-5));',
    );
    expect(css).toContain(
      '.sw-table-flush .sw-table-cell-nested:not(.sw-table-cell-nested ~ .sw-table-cell-nested):first-child {\n  padding-inline-start: var(--sw-space-5);',
    );
  });

  it('reads a toned note as text on a pressed row’s quiet fill', () => {
    expect(css).toMatch(
      /\.sw-table \.sw-table-row-press:is\(:active, :has\(:focus-visible\)\) :is\(\.sw-table-row-note-success, \.sw-table-row-note-warning\) \{\n {2}color: var\(--sw-color-text\);/,
    );
  });

  it('keeps the success note at 4.5:1 on the surface; the warning gaps are named', () => {
    const low: string[] = [];
    forEveryTheme((colors, label) => {
      for (const tone of tableRowNoteTones)
        if (contrastRatio(colors[tone], colors.surface) < 4.5)
          low.push(`${label} ${tone}`);
    });
    // The palette's own warning, as a Text or a StatTile change in it.
    expect(low).toEqual(['harvest light warning']);
  });
});
