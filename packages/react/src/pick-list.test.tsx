import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PickList, type PickListItem, type PickListProps } from './index.js';
import { cssPickListClasses } from './css/css-pick-list.js';
import { utilityClassCatalog } from './css/stylesheet.js';

const items: PickListItem[] = [
  { id: 'heron', label: 'Grey heron', description: 'Ring 071', end: '12' },
  { id: 'egret', label: 'Little egret', end: '7' },
  { id: 'avocet', label: 'Pied avocet' },
];

const onPick = vi.fn();
const onActiveChange = vi.fn();

function Harness(props: Partial<PickListProps>) {
  const [query, setQuery] = useState('');
  return (
    <PickList
      countText={(count) => `${count} birds`}
      emptyText="No bird matches"
      items={items.filter((item) =>
        item.label.toLowerCase().includes(query.toLowerCase()),
      )}
      label="Bird"
      onActiveChange={onActiveChange}
      onPick={onPick}
      onQueryChange={setQuery}
      query={query}
      {...props}
    />
  );
}

const field = () => screen.getByRole('combobox', { name: 'Bird' });
const active = () => screen.getByRole('option', { selected: true });
const key = (name: string) => fireEvent.keyDown(field(), { key: name });

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('PickList', () => {
  it('is a combobox over an open listbox, each row its words and its end value', () => {
    render(<Harness />);
    const list = screen.getByRole('listbox', { name: 'Bird' });
    expect(field().getAttribute('aria-controls')).toBe(list.id);
    expect(field().getAttribute('aria-expanded')).toBe('true');
    expect(
      screen.getAllByRole('option').map((option) => option.textContent),
    ).toEqual(['Grey heron Ring 071 12', 'Little egret 7', 'Pied avocet']);
    expect(list.tabIndex).toBe(-1);
  });

  it('starts at the first row and moves with the arrows, wrapping, the focus in the field', () => {
    render(<Harness autoFocus />);
    expect(document.activeElement).toBe(field());
    expect(active().textContent).toContain('Grey heron');
    key('ArrowDown');
    expect(active().textContent).toContain('Little egret');
    expect(field().getAttribute('aria-activedescendant')).toBe(active().id);
    key('ArrowUp');
    key('ArrowUp');
    expect(active().textContent).toContain('Pied avocet');
    key('ArrowDown');
    expect(active().textContent).toContain('Grey heron');
    expect(document.activeElement).toBe(field());
  });

  it('picks with Enter or a press, never a key of an input method', () => {
    render(<Harness />);
    key('ArrowDown');
    fireEvent.keyDown(field(), { key: 'Enter', isComposing: true });
    expect(onPick).not.toHaveBeenCalled();
    fireEvent.keyDown(field(), { key: 'Enter', repeat: true });
    expect(onPick).not.toHaveBeenCalled();
    key('Enter');
    expect(onPick).toHaveBeenLastCalledWith('egret');
    const avocet = screen.getByRole('option', { name: 'Pied avocet' });
    expect(fireEvent.mouseDown(avocet)).toBe(false);
    fireEvent.click(avocet);
    expect(onPick).toHaveBeenLastCalledWith('avocet');
  });

  it('starts over at the first match as the words change, and says which is active', () => {
    render(<Harness />);
    expect(onActiveChange).toHaveBeenLastCalledWith('heron');
    key('ArrowDown');
    expect(onActiveChange).toHaveBeenLastCalledWith('egret');
    fireEvent.change(field(), { target: { value: 'e' } });
    expect(onActiveChange).toHaveBeenLastCalledWith('heron');
    fireEvent.change(field(), { target: { value: 'zzz' } });
    expect(onActiveChange).toHaveBeenLastCalledWith(undefined);
    expect(field().getAttribute('aria-expanded')).toBe('false');
    expect(field().hasAttribute('aria-activedescendant')).toBe(false);
    key('Enter');
    expect(onPick).not.toHaveBeenCalled();
  });

  it('starts over when the consumer changes the words, and never returns its value', () => {
    const { rerender } = render(
      <Harness items={items} onActiveChange={() => 'x' as never} query="e" />,
    );
    key('ArrowDown');
    expect(active().textContent).toContain('Little egret');
    rerender(<Harness items={items} query="" />);
    expect(active().textContent).toContain('Grey heron');
  });

  it('announces the count and the empty words, drawn once', () => {
    render(<Harness />);
    const status = screen.getByRole('status');
    expect(status.textContent).toBe('');
    act(() => void vi.runAllTimers());
    expect(status.textContent).toBe('3 birds');
    fireEvent.change(field(), { target: { value: 'zzz' } });
    expect(status.textContent).toBe('No bird matches');
    expect(
      fireEvent.mouseDown(document.querySelector('.sw-pick-list-empty')!),
    ).toBe(false);
    expect(
      document
        .querySelector('.sw-pick-list-empty')!
        .getAttribute('aria-hidden'),
    ).toBe('true');
  });

  it('follows a pointer that moved, not a list scrolled under it', () => {
    render(<Harness />);
    const avocet = () => screen.getByRole('option', { name: 'Pied avocet' });
    fireEvent.pointerMove(avocet(), { clientX: 5, clientY: 5 });
    expect(active()).toBe(avocet());
    key('ArrowUp');
    fireEvent.pointerMove(avocet(), { clientX: 5, clientY: 5 });
    expect(active().textContent).toContain('Little egret');
  });

  it('keeps one height of whole rows', () => {
    const { container } = render(<Harness rows={4} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue('--sw-pick-list-rows')).toBe('4');
    expect(cssPickListClasses()).toContain(
      'height: min(var(--sw-pick-list-rows) * var(--sw-control-md-min-height), 40dvh);',
    );
    expect(utilityClassCatalog()).toContain('sw-pick-list-item');
  });

  it.each([
    [{ label: ' ' }],
    [{ emptyText: '' }],
    [{ placeholder: ' ' }],
    [{ rows: 0 }],
    [{ rows: 13 }],
    [{ items: [{ id: 'a', label: '' }] }],
    [{ items: [{ id: 'a', label: 'A', description: ' ' }] }],
    [{ items: [items[0]!, items[0]!] }],
  ] as [Partial<PickListProps>][])('refuses %j', (props) => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<Harness {...props} />)).toThrow(RangeError);
  });
});
