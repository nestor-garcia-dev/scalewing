import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { ListGroup } from './components/ListGroup.js';
import { ListRow } from './components/ListRow.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import { listColumnCounts } from './list-line.js';

afterEach(() => cleanup());

const css = generateStylesheet();
const facts = [
  { label: 'Seen', value: '1,240' },
  { label: 'vs last year', value: '+5.1%', tone: 'success' },
  { label: 'Nests', value: '26' },
] as const;
const weeks = [
  { label: 'Avg' },
  { label: 'Sep 1' },
  { label: 'Sep 8' },
  { label: 'Site', align: 'start' },
] as const;

describe('ListRow facts', () => {
  it('draws up to three labelled facts on a line under the title, toned', () => {
    render(
      <ListGroup aria-label="Species">
        <ListRow facts={facts} title="Grey heron" value="$3,120" />
      </ListGroup>,
    );
    const line = screen.getByText('Seen').parentElement!.parentElement!;
    expect(line.className).toBe('sw-list-row-facts');
    expect(line.closest('.sw-list-row')!.className).toContain(
      'sw-list-row-lined',
    );
    expect(screen.getByText('+5.1%').className).toBe(
      'sw-list-row-fact-value sw-list-row-value-success',
    );
  });

  it('describes a pressable row by its facts, label before value', () => {
    render(
      <ListGroup aria-label="Species">
        <ListRow
          facts={facts}
          onPress={() => undefined}
          title="Grey heron"
          value="$3,120"
        />
      </ListGroup>,
    );
    const row = screen.getByRole('button', { name: 'Grey heron $3,120' });
    const ids = row.getAttribute('aria-describedby')!.split(' ');
    const line = document.getElementById(ids.at(-1)!)!;
    expect(line.textContent).toBe('Seen 1,240vs last year +5.1%Nests 26');
  });

  it('refuses more than three facts, blank words, an unknown tone, and facts with cells', () => {
    const row = (props: Partial<Parameters<typeof ListRow>[0]>) =>
      render(<ListRow title="Heron" {...props} />);
    expect(() =>
      row({ facts: [...facts, { label: 'Four', value: '4' }] }),
    ).toThrow('ListRow facts must number 1 to 3; received 4');
    expect(() => row({ facts: [{ label: ' ', value: '1' }] })).toThrow(
      RangeError,
    );
    expect(() =>
      row({ facts: [{ label: 'A', value: '1', tone: 'loud' as never }] }),
    ).toThrow('Unknown ListRow fact tone: loud');
    expect(() => row({ facts, cells: [{ value: '1' }] })).toThrow(
      'A ListRow shows facts or cells, not both',
    );
  });
});

describe('ListGroup columns and ListRow cells', () => {
  it('pins a hidden header of column labels and reads each cell after its label', () => {
    render(
      <ListGroup aria-label="Waders" columns={weeks} variant="plain">
        <ListRow
          cells={[
            { value: '4.3' },
            { value: '4' },
            { value: '6', tone: 'success' },
            { value: 'Scrape' },
          ]}
          title="Grey heron"
        />
      </ListGroup>,
    );
    const head = document.querySelector('.sw-list-columns-head')!;
    expect(head.getAttribute('aria-hidden')).toBe('true');
    expect(head.className).toBe('sw-list-columns-head sw-list-columns-4');
    expect(head.nextElementSibling!.tagName).toBe('UL');
    const cells = document.querySelector('.sw-list-row-cells')!;
    expect(cells.className).toBe('sw-list-row-cells sw-list-columns-4');
    expect(cells.textContent).toBe('Avg 4.3Sep 1 4Sep 8 6Site Scrape');
    expect(screen.getByText('Scrape').className).toContain(
      'sw-list-cell-start',
    );
  });

  it('refuses cells outside columns or not one per column, and bad columns', () => {
    expect(() =>
      render(<ListRow cells={[{ value: '1' }]} title="Heron" />),
    ).toThrow('ListRow cells need a ListGroup with columns');
    expect(() =>
      render(
        <ListGroup aria-label="Waders" columns={weeks}>
          <ListRow cells={[{ value: '1' }]} title="Heron" />
        </ListGroup>,
      ),
    ).toThrow('ListRow cells must be one per column (4); received 1');
    expect(() =>
      render(
        <ListGroup aria-label="Waders" columns={weeks.slice(0, 2)}>
          <ListRow
            cells={[{ value: '1' }, { value: 2 as never }]}
            title="Heron"
          />
        </ListGroup>,
      ),
    ).toThrow('ListRow cell value must be text');
    expect(() =>
      render(
        <ListGroup aria-label="Waders" columns={[{ label: 'Only' }]}>
          <ListRow title="Heron" />
        </ListGroup>,
      ),
    ).toThrow('ListGroup columns must number 2 to 8; received 1');
    expect(() =>
      render(
        <ListGroup aria-label="Waders" columns={weeks} variant="tiles">
          <ListRow title="Heron" />
        </ListGroup>,
      ),
    ).toThrow('ListGroup columns are not for tiles');
  });

  it('generates equal columns, a pinned header and the wrapped line', () => {
    for (const count of listColumnCounts)
      expect(css).toContain(
        `.sw-list-columns-${count} { grid-template-columns: repeat(${count}, minmax(0, 1fr)); }`,
      );
    expect(css).toMatch(
      /\.sw-list-columns-head \{[^}]*position: sticky;\n {2}top: 0;\n {2}z-index: 1;/,
    );
    expect(css).toContain(
      '.sw-list-row-lined { flex-wrap: wrap; row-gap: var(--sw-space-1); }',
    );
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining(['sw-list-row-facts', 'sw-list-columns-head']),
    );
  });
});

describe('ListRow note', () => {
  it('draws a line across a statement row, after its facts, read in place', () => {
    render(
      <ListGroup aria-label="Species">
        <ListRow
          facts={[{ label: 'Seen', value: '4' }]}
          note="Count again before dusk."
          title="Avocet"
        />
      </ListGroup>,
    );
    const note = screen.getByText('Count again before dusk.');
    expect(note.className).toBe('sw-list-row-note');
    expect(note.previousElementSibling!.className).toBe('sw-list-row-facts');
    expect(note.closest('.sw-list-row')!.className).toContain(
      'sw-list-row-lined',
    );
  });

  it('describes a pressable row by its note and draws nothing for an empty one', () => {
    const { rerender } = render(
      <ListRow
        note="Count again before dusk."
        onPress={() => undefined}
        title="Avocet"
      />,
    );
    const row = screen.getByRole('button', { name: 'Avocet' });
    expect(
      document.getElementById(row.getAttribute('aria-describedby')!)!
        .textContent,
    ).toBe('Count again before dusk.');
    rerender(<ListRow note={false} onPress={() => undefined} title="Avocet" />);
    expect(document.querySelector('.sw-list-row-note')).toBeNull();
    expect(row.hasAttribute('aria-describedby')).toBe(false);
    expect(row.className).not.toContain('sw-list-row-lined');
  });
});

describe('ListRow note on a statement row', () => {
  it('describes it by the note alone, and leaves a row without one undescribed', () => {
    const { rerender } = render(
      <ListRow
        detail="Reed bed"
        facts={[{ label: 'Seen', value: '4' }]}
        note="Count again before dusk."
        tag={<span>New</span>}
        title="Avocet"
      />,
    );
    const note = screen.getByText('Count again before dusk.');
    const row = note.closest('.sw-list-row')!;
    expect(row.getAttribute('aria-describedby')).toBe(note.id);
    rerender(
      <ListRow
        detail="Reed bed"
        facts={[{ label: 'Seen', value: '4' }]}
        tag={<span>New</span>}
        title="Avocet"
      />,
    );
    expect(
      document.querySelector('.sw-list-row')!.hasAttribute('aria-describedby'),
    ).toBe(false);
  });
});
