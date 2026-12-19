import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { StrictMode, useCallback, useRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { GlyphTile } from './components/GlyphTile.js';
import { ItemGrid, type ItemGridItem } from './components/ItemGrid.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const hides: ItemGridItem[] = ['North', 'Reed', 'Marsh'].map((label) => ({
  id: label.toLowerCase(),
  label,
  accessibilityLabel: `${label}, Group 1`,
  mark: { initials: label.charAt(0), tone: 'teal' },
}));

const commands = [
  { name: 'rename', label: 'Rename' },
  { name: 'remove', label: 'Remove', destructive: true },
];

function Editable({ onRender }: { onRender?: (id: string) => void }) {
  const [items, setItems] = useState(hides);
  const add = useRef<HTMLButtonElement>(null);
  const actions = useCallback(
    (id: string) => {
      onRender?.(id);
      return commands;
    },
    [onRender],
  );
  const onAction = useCallback((id: string, action: string) => {
    setItems((current) =>
      action === 'remove'
        ? current.filter((item) => item.id !== id)
        : current.map((item) =>
            item.id === id
              ? { ...item, label: `${item.label} 2` }
              : { ...item },
          ),
    );
  }, []);
  return (
    <>
      <ItemGrid
        actions={actions}
        items={items}
        label="Group 1 hides"
        onAction={onAction}
        onEmptied={() => add.current?.focus()}
      />
      <button ref={add} type="button">
        Add a hide
      </button>
    </>
  );
}

function choose(cell: string, command: string) {
  const button = screen.getByRole('button', { name: cell });
  button.focus();
  fireEvent.click(button);
  fireEvent.click(screen.getByRole('menuitem', { name: command }));
}

describe('ItemGrid', () => {
  it('is a named list of buttons that open their menus', () => {
    const onAction = vi.fn();
    render(
      <ItemGrid
        actions={() => commands}
        items={hides}
        label="Group 1 hides"
        onAction={onAction}
      />,
    );
    const list = screen.getByRole('list', { name: 'Group 1 hides' });
    expect(list.querySelectorAll('li')).toHaveLength(3);
    const reed = screen.getByRole('button', { name: 'Reed, Group 1' });
    expect(reed.getAttribute('aria-haspopup')).toBe('menu');
    fireEvent.keyDown(reed, { key: 'ArrowDown' });
    expect(document.activeElement?.textContent).toBe('Rename');
    expect(
      screen.getByRole('menuitem', { name: 'Remove' }).className,
    ).toContain('sw-action-menu-item-danger');
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(document.activeElement).toBe(reed);
    choose('Reed, Group 1', 'Rename');
    expect(onAction).toHaveBeenCalledExactlyOnceWith('reed', 'rename');
  });

  it('keeps the focus in the list as cells leave, then hands it back', () => {
    render(<Editable />);
    const focus = () => document.activeElement?.getAttribute('aria-label');
    choose('Reed, Group 1', 'Remove');
    expect(focus()).toBe('Marsh, Group 1');
    choose('Marsh, Group 1', 'Remove');
    expect(focus()).toBe('North, Group 1');
    choose('North, Group 1', 'Remove');
    expect(document.activeElement?.textContent).toBe('Add a hide');
  });

  it('never takes the focus from something else', () => {
    const props = {
      actions: () => commands,
      label: 'Group 1 hides',
      onAction: () => undefined,
    };
    const { rerender } = render(
      <>
        <ItemGrid {...props} items={hides} />
        <input />
      </>,
    );
    screen.getByRole('button', { name: 'Reed, Group 1' }).focus();
    screen.getByRole('textbox').focus();
    rerender(
      <>
        <ItemGrid {...props} items={hides.slice(0, 1)} />
        <input />
      </>,
    );
    expect(document.activeElement).toBe(screen.getByRole('textbox'));
  });

  const still = {
    actions: () => commands,
    label: 'Group 1 hides',
    onAction: () => undefined,
  };
  const focusOn = (name: string) =>
    screen.getByRole('button', { name: `${name}, Group 1` }).focus();
  const focusName = () => document.activeElement?.getAttribute('aria-label');
  const [north, reed, marsh] = hides as [
    ItemGridItem,
    ItemGridItem,
    ItemGridItem,
  ];

  it('goes by the place the cell has now, not the one it was focused in', () => {
    const { rerender } = render(
      <StrictMode>
        <ItemGrid {...still} items={hides} />
      </StrictMode>,
    );
    const show = (items: ItemGridItem[]) =>
      rerender(
        <StrictMode>
          <ItemGrid {...still} items={items} />
        </StrictMode>,
      );
    // Sorted to the end while focused, then gone: its neighbour is last.
    focusOn('North');
    show([reed, marsh, north]);
    show([reed, marsh]);
    expect(focusName()).toBe('Marsh, Group 1');
    // An earlier cell leaves, then this one.
    show([north, reed, marsh, { id: 'dune', label: 'Dune' }]);
    focusOn('Reed');
    show([reed, marsh, { id: 'dune', label: 'Dune' }]);
    show([marsh, { id: 'dune', label: 'Dune' }]);
    expect(focusName()).toBe('Marsh, Group 1');
  });

  it('stays out of it once the person has left the list', () => {
    const { rerender } = render(<ItemGrid {...still} items={hides} />);
    vi.spyOn(document, 'hasFocus').mockReturnValue(true);
    focusOn('Reed');
    (document.activeElement as HTMLElement).blur();
    rerender(<ItemGrid {...still} items={[north, marsh]} />);
    expect(document.activeElement).toBe(document.body);
  });

  it('waits for every dialog over it, one after the other', () => {
    const { container, rerender } = render(
      <ItemGrid {...still} items={hides} />,
    );
    const [first, second] = ['first', 'second'].map((name) => {
      const dialog = document.createElement('dialog');
      dialog.innerHTML = `<button>${name}</button>`;
      dialog.setAttribute('open', '');
      container.append(dialog);
      return dialog;
    }) as [HTMLDialogElement, HTMLDialogElement];
    const close = (dialog: HTMLDialogElement, next: HTMLElement | null) => {
      dialog.removeAttribute('open');
      if (next) next.focus();
      else (document.activeElement as HTMLElement).blur();
      dialog.dispatchEvent(new Event('close'));
    };
    focusOn('Reed');
    second.querySelector('button')?.focus();
    rerender(<ItemGrid {...still} items={[north, marsh]} />);
    close(second, first.querySelector('button'));
    expect(document.activeElement?.textContent).toBe('first');
    close(first, null);
    expect(focusName()).toBe('Marsh, Group 1');
  });

  it('does not take the dialog it is in for one a cell opened', () => {
    const inDialog = (items: ItemGridItem[]) => (
      <dialog open>
        <ItemGrid {...still} items={items} />
        <button type="button">Done</button>
      </dialog>
    );
    const { rerender } = render(inDialog(hides));
    // Left for another control there: the place is forgotten.
    focusOn('Reed');
    const done = screen.getByRole('button', { name: 'Done' });
    done.focus();
    rerender(inDialog([north, marsh]));
    expect(document.activeElement).toBe(done);
    done.blur();
    rerender(inDialog([north]));
    expect(document.activeElement).toBe(document.body);
    // Still on the cell: its neighbour takes the focus at once.
    focusOn('North');
    rerender(inDialog([marsh]));
    expect(focusName()).toBe('Marsh, Group 1');
  });

  it('shows the whole name in the menu, and reads it once', () => {
    render(<ItemGrid {...still} items={hides} />);
    fireEvent.click(screen.getByRole('button', { name: 'Reed, Group 1' }));
    const menu = screen.getByRole('menu', { name: 'Reed, Group 1' });
    const header = document.getElementById(
      menu.getAttribute('aria-describedby') ?? '',
    );
    expect(header?.textContent).toBe('Reed');
    expect(header?.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it('draws again only the cell that changed', () => {
    const drawn: string[] = [];
    const onRender = (id: string) => {
      drawn.push(id);
    };
    render(<Editable onRender={onRender} />);
    drawn.length = 0;
    choose('North, Group 1', 'Rename');
    expect(new Set(drawn)).toEqual(new Set(['north']));
  });

  it('refuses a blank name and a cell with nothing to do', () => {
    const base = { actions: () => commands, items: hides, label: 'Hides' };
    const onAction = () => undefined;
    expect(() =>
      render(<ItemGrid {...base} label=" " onAction={onAction} />),
    ).toThrow(RangeError);
    expect(() =>
      render(<ItemGrid {...base} actions={() => []} onAction={onAction} />),
    ).toThrow(RangeError);
  });

  it('is in the stylesheet, after the trigger it redraws', () => {
    const css = generateStylesheet();
    expect(
      css.indexOf('.sw-action-menu-trigger.sw-item-grid-cell {'),
    ).toBeGreaterThan(css.indexOf('.sw-action-menu-trigger {'));
    expect(utilityClassCatalog()).toContain('sw-item-grid');
  });
});

describe('GlyphTile shape round', () => {
  it('is a circle on request and a square by default', () => {
    const { container } = render(
      <>
        <GlyphTile hue="teal">T</GlyphTile>
        <GlyphTile hue="teal" shape="round">
          T
        </GlyphTile>
      </>,
    );
    const [square, round] = [...container.querySelectorAll('.sw-glyph-tile')];
    expect(square?.className).not.toContain('sw-glyph-tile-round');
    expect(round?.className).toContain('sw-glyph-tile-round');
    expect(() =>
      render(
        // @ts-expect-error a shape GlyphTile does not have
        <GlyphTile hue="teal" shape="star">
          T
        </GlyphTile>,
      ),
    ).toThrow(new RangeError('Unknown GlyphTile shape: star'));
  });
});
