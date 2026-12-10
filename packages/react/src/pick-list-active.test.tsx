import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Profiler, useLayoutEffect, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { PickList, type PickListItem } from './index.js';

const birds: PickListItem[] = [
  { id: 'heron', label: 'Grey heron' },
  { id: 'egret', label: 'Little egret' },
  { id: 'avocet', label: 'Pied avocet' },
];

/** The id of the row the list draws active, read from the DOM. */
function drawnActive(): string | undefined {
  const row = document.querySelector('[role="option"][aria-selected="true"]');
  return birds.find((bird) => bird.label === row?.textContent)?.id;
}

/**
 * A consumer whose footer reads the active row from its own state, as a
 * Dialog's Add button does.
 */
function Consumer({ items }: { items: readonly PickListItem[] }) {
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string>();
  return (
    <>
      <PickList
        emptyText="No bird matches"
        items={items.filter((item) =>
          item.label.toLowerCase().includes(query.toLowerCase()),
        )}
        label="Bird"
        onActiveChange={setActiveId}
        onPick={() => {}}
        onQueryChange={setQuery}
        query={query}
      />
      <output>{activeId ?? 'none'}</output>
    </>
  );
}

/** Records what `onActiveChange` last said at each commit's layout phase. */
function Probe({
  heard,
  seen,
}: {
  heard: { mock: { lastCall?: unknown[] } };
  seen: { drawn: string | undefined; reported: unknown }[];
}) {
  useLayoutEffect(() => {
    seen.push({ drawn: drawnActive(), reported: heard.mock.lastCall?.[0] });
  });
  return null;
}

const field = () => screen.getByRole('combobox', { name: 'Bird' });

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('PickList onActiveChange, never a commit late', () => {
  it('moves a consumer’s footer in the same commit as a key or pointer move', () => {
    const commits: { drawn: string | undefined; footer: string | null }[] = [];
    // A Profiler hears every commit of the tree in its layout phase, the
    // PickList's own included, so a footer one commit late would show here.
    render(
      <Profiler
        id="find"
        onRender={() =>
          commits.push({
            drawn: drawnActive(),
            footer: document.querySelector('output')!.textContent,
          })
        }
      >
        <Consumer items={birds} />
      </Profiler>,
    );
    commits.length = 0;

    fireEvent.keyDown(field(), { key: 'ArrowDown' });
    fireEvent.keyDown(field(), { key: 'ArrowDown' });
    fireEvent.keyDown(field(), { key: 'ArrowUp' });
    fireEvent.pointerMove(screen.getByRole('option', { name: 'Grey heron' }), {
      clientX: 4,
      clientY: 4,
    });

    expect(commits.length).toBe(4);
    for (const commit of commits) expect(commit.footer).toBe(commit.drawn);
    expect(commits.at(-1)).toEqual({ drawn: 'heron', footer: 'heron' });
  });

  it('reports new rows and new words in the commit that draws them, before paint', () => {
    const heard = vi.fn();
    const seen: { drawn: string | undefined; reported: unknown }[] = [];
    function Harness({
      items,
      query,
    }: {
      items: readonly PickListItem[];
      query: string;
    }) {
      return (
        <>
          <PickList
            emptyText="No bird matches"
            items={items}
            label="Bird"
            onActiveChange={heard}
            onPick={() => {}}
            onQueryChange={() => {}}
            query={query}
          />
          <Probe heard={heard} seen={seen} />
        </>
      );
    }
    const { rerender } = render(<Harness items={birds} query="" />);
    fireEvent.keyDown(field(), { key: 'ArrowDown' });
    // The rows change under the active one: it leaves them.
    rerender(
      <Harness items={birds.filter((b) => b.id !== 'egret')} query="" />,
    );
    // New words start at the first row.
    rerender(<Harness items={[birds[2]!, birds[0]!]} query="pi" />);
    // No rows at all.
    rerender(<Harness items={[]} query="zz" />);

    // At the layout phase of every commit, the last word heard is the row
    // drawn (a passive effect would still say the one before).
    for (const commit of seen) expect(commit.reported).toBe(commit.drawn);
    expect(heard.mock.calls.map(([id]) => id)).toEqual([
      'heron',
      'egret',
      'heron',
      'avocet',
      undefined,
    ]);
  });

  it('says each change once, whichever function is passed', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = render(
      <PickList
        emptyText="No bird matches"
        items={birds}
        label="Bird"
        onActiveChange={first}
        onPick={() => {}}
        onQueryChange={() => {}}
        query=""
      />,
    );
    rerender(
      <PickList
        emptyText="No bird matches"
        items={birds}
        label="Bird"
        onActiveChange={second}
        onPick={() => {}}
        onQueryChange={() => {}}
        query=""
      />,
    );
    fireEvent.keyDown(field(), { key: 'ArrowDown' });
    expect(first.mock.calls).toEqual([['heron']]);
    expect(second.mock.calls).toEqual([['egret']]);
  });
});
