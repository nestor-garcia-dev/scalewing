import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Badge } from './components/Badge.js';
import {
  PersonPicker,
  type PersonPickerPerson,
} from './components/PersonPicker.js';
import { comparableName, peopleStartingWith } from './person-names.js';

afterEach(() => cleanup());

const labels = {
  list: 'Rangers on duty',
  find: 'Find your name',
  noMatch: 'No ranger’s name starts with that.',
};

const firstNames = [
  'Ana',
  'Ángel',
  'Bea',
  'Carla',
  'Diego',
  'Elena',
  'Félix',
  'Gabi',
  'Hugo',
  'Inés',
  'Juan',
  'Lucía',
  'Marta',
  'Nico',
];

function rangers(count: number): PersonPickerPerson[] {
  return firstNames.slice(0, count).map((name, index) => ({
    id: `r-${index}`,
    name: `${name} R.`,
    ...(name === 'Carla'
      ? {
          'aria-label': 'Carla R., off duty',
          tag: (
            <Badge size="sm" tone="warning">
              Off duty
            </Badge>
          ),
        }
      : {}),
  }));
}

function renderPicker(
  people: PersonPickerPerson[],
  props: {
    searchFrom?: number;
    autoFocus?: boolean;
    scrollRows?: number | 'fit';
    tileColumns?: 2 | 3 | 4;
  } = {},
) {
  const onChoose = vi.fn();
  render(
    <PersonPicker
      labels={labels}
      onChoose={onChoose}
      people={people}
      {...props}
    />,
  );
  return onChoose;
}

describe('PersonPicker', () => {
  it('keeps the given order, focuses the first name, and chooses by id', () => {
    const onChoose = renderPicker(rangers(4));
    const list = screen.getByRole('list', { name: labels.list });
    const names = within(list).getAllByRole('button');
    expect(names.map((button) => button.textContent)).toEqual([
      'Ana R.',
      'Ángel R.',
      'Bea R.',
      expect.stringContaining('Carla R.'),
    ]);
    expect(document.activeElement).toBe(names[0]);
    fireEvent.click(names[1]);
    expect(onChoose).toHaveBeenCalledWith('r-1');
    // Under searchFrom: no search, and the tiles do not scroll.
    expect(screen.queryByLabelText(labels.find)).toBeNull();
    expect(screen.queryByRole('group', { name: labels.list })).toBeNull();
  });

  it('draws the names as large tiles, three across, with no chevron', () => {
    renderPicker(rangers(12));
    const group = screen
      .getByRole('list', { name: labels.list })
      .closest('.sw-list-group');
    expect([...group!.classList]).toEqual(
      expect.arrayContaining([
        'sw-list-group-tiles',
        'sw-list-group-lg',
        'sw-list-group-tiles-3',
      ]),
    );
    expect(group!.querySelector('.sw-list-row-chevron')).toBeNull();
    expect(screen.queryByRole('group', { name: labels.list })).toBeNull();
  });

  it('draws the tiles two across on request, and fails closed on a count it does not have', () => {
    renderPicker(rangers(4), { tileColumns: 2 });
    const group = screen
      .getByRole('list', { name: labels.list })
      .closest('.sw-list-group')!;
    expect([...group.classList]).toContain('sw-list-group-tiles-2');
    expect([...group.classList]).not.toContain('sw-list-group-tiles-3');
    cleanup();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => renderPicker(rangers(4), { tileColumns: 5 as never })).toThrow(
      new RangeError('Unknown PersonPicker tileColumns: 5'),
    );
    vi.restoreAllMocks();
  });

  it('from searchFrom people, the tiles scroll inside their own named region', () => {
    renderPicker(rangers(13));
    const region = screen.getByRole('group', { name: labels.list });
    const list = within(region).getByRole('list', { name: labels.list });
    expect(within(list).getAllByRole('button')).toHaveLength(13);
    expect([...list.closest('.sw-list-group')!.classList]).toEqual(
      expect.arrayContaining(['sw-list-group-tiles', 'sw-list-group-lg']),
    );
    expect(screen.getByLabelText(labels.find).getAttribute('type')).toBe(
      'search',
    );
    // The first name still has the focus, not the search field.
    expect(document.activeElement).toBe(within(list).getAllByRole('button')[0]);
    // Four rows at a time by default.
    expect(region.style.getPropertyValue('--sw-list-max-rows')).toBe('4');
  });

  it('takes its scrolling row count, or fits the window', () => {
    renderPicker(rangers(13), { scrollRows: 2 });
    expect(
      screen
        .getByRole('group', { name: labels.list })
        .style.getPropertyValue('--sw-list-max-rows'),
    ).toBe('2');
    cleanup();
    // jsdom lays nothing out, so every tile fits: no bound at all.
    renderPicker(rangers(13), { scrollRows: 'fit' });
    const region = screen.getByRole('group', { name: labels.list });
    expect(region.style.getPropertyValue('--sw-list-max-rows')).toBe('');
    expect(region.style.getPropertyValue('--sw-list-fit-height')).toBe('');
  });

  it('names a tile by its aria-label and shows its tag', () => {
    renderPicker(rangers(4));
    const offDuty = screen.getByRole('button', { name: 'Carla R., off duty' });
    expect(within(offDuty).getByText('Off duty')).toBeTruthy();
  });

  it('narrows to names starting with what was typed, without capitals or accents', () => {
    renderPicker(rangers(13));
    const find = screen.getByLabelText(labels.find);
    // The status is there, empty, before anything is typed.
    const none = screen.getByRole('status');
    expect(none.textContent).toBe('');
    fireEvent.change(find, { target: { value: 'an' } });
    expect(
      screen.getAllByRole('button').map((button) => button.textContent),
    ).toEqual(['Ana R.', 'Ángel R.']);
    expect(none.textContent).toBe('');
    fireEvent.change(find, { target: { value: 'R.' } });
    expect(screen.getByRole('status')).toBe(none);
    expect(none.textContent).toBe(labels.noMatch);
    expect(none.tagName).toBe('P');
    expect(none.style.color).toBe('var(--sw-color-muted)');
    expect(screen.queryByRole('list')).toBeNull();
    fireEvent.change(find, { target: { value: '  ' } });
    expect(screen.getAllByRole('button')).toHaveLength(13);
    expect(none.textContent).toBe('');
  });

  it('has no status under searchFrom, and says noMatch for nobody at all', () => {
    renderPicker(rangers(4));
    expect(screen.queryByRole('status')).toBeNull();
    cleanup();
    renderPicker([]);
    expect(screen.getByRole('status').textContent).toBe(labels.noMatch);
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('takes its own threshold, and can leave focus where it is', () => {
    renderPicker(rangers(3), { searchFrom: 3, autoFocus: false });
    expect(screen.getByLabelText(labels.find)).toBeTruthy();
    expect(screen.getByRole('group', { name: labels.list })).toBeTruthy();
    expect(document.activeElement).toBe(document.body);
  });

  it('fails closed on blank words, a bad threshold and blank or repeated people', () => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() =>
      render(
        <PersonPicker
          labels={{ ...labels, find: ' ' }}
          onChoose={() => {}}
          people={rangers(2)}
        />,
      ),
    ).toThrow('labels.find');
    expect(() => renderPicker(rangers(2), { searchFrom: 0 })).toThrow(
      'searchFrom',
    );
    for (const scrollRows of [0, 1.5, 'all'])
      expect(() =>
        renderPicker(rangers(2), { scrollRows: scrollRows as never }),
      ).toThrow('scrollRows');
    expect(() => renderPicker([{ id: 'a', name: '  ' }])).toThrow('names');
    expect(() =>
      renderPicker([
        { id: 'a', name: 'Ana' },
        { id: 'a', name: 'Bea' },
      ]),
    ).toThrow('unique');
    quiet.mockRestore();
  });
});

describe('peopleStartingWith', () => {
  it('compares names without capitals or accents', () => {
    expect(comparableName('Óscar Ñ.')).toBe('oscar n.');
    const people = rangers(3);
    expect(peopleStartingWith(people, 'ÁN')).toEqual([people[0], people[1]]);
    expect(peopleStartingWith(people, ' ')).toEqual(people);
    expect(peopleStartingWith(people, 'zz')).toEqual([]);
  });
});
