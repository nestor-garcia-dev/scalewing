import { categoricalColorFor, lightTheme } from '@scalewing/tokens';
import { act, create, type ReactTestInstance } from 'react-test-renderer';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import { ItemGrid, type ItemGridProps } from './components/ItemGrid.js';
import { ThemeProvider } from './theme/ThemeProvider.js';

const screen = vi.hoisted(() => ({ fontScale: 1 }));

vi.mock('react-native', () => ({
  Pressable: 'Pressable',
  Text: 'Text',
  useColorScheme: () => 'light',
  useWindowDimensions: () => ({ fontScale: screen.fontScale }),
  View: 'View',
}));

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
});

const items = [
  {
    id: 'tigres',
    label: 'Tigres',
    accessibilityLabel: 'Tigres, Division 1',
    mark: { initials: 'T', tone: 'rose' as const },
  },
  { id: 'pumas', label: 'Pumas' },
  { id: 'chivas', label: 'Chivas' },
];

function render(props: Partial<ItemGridProps> = {}) {
  const onPress = vi.fn();
  let renderer!: ReturnType<typeof create>;
  const tree = (next: Partial<ItemGridProps>) => (
    <ThemeProvider colorScheme="light">
      <ItemGrid items={items} onPress={onPress} testID="teams" {...next} />
    </ThemeProvider>
  );
  act(() => {
    renderer = create(tree(props));
  });
  const update = (next: Partial<ItemGridProps>) =>
    act(() => renderer.update(tree(next)));
  return { onPress, root: renderer.root, update };
}

const cells = (root: ReactTestInstance) =>
  root.findAll(
    (node) =>
      String(node.type) === 'Pressable' &&
      node.props.accessibilityRole === 'button',
  );

describe('ItemGrid', () => {
  it('lays cells two to a row, a short row keeping their width', () => {
    const { root } = render();
    const grid = root.find(
      (node) => String(node.type) === 'View' && node.props.testID === 'teams',
    );
    const rows = grid.children as ReactTestInstance[];
    expect(rows).toHaveLength(2);
    expect(rows[1]?.children).toHaveLength(2);
  });

  it('makes each cell a button named for what it opens', () => {
    const { onPress, root } = render();
    const [first, second] = cells(root);
    expect(first?.props.accessibilityLabel).toBe('Tigres, Division 1');
    expect(second?.props.accessibilityLabel).toBe('Pumas');
    expect(first?.props.testID).toBe('teams-tigres');
    act(() => first?.props.onPress());
    expect(onPress).toHaveBeenCalledWith('tigres');
  });

  it('draws the toned mark small and hidden from screen readers', () => {
    const { root } = render();
    const mark = root.find(
      (node) =>
        String(node.type) === 'View' &&
        node.props.importantForAccessibility === 'no-hide-descendants',
    );
    expect(mark.props.style).toMatchObject({
      backgroundColor: categoricalColorFor('rose', 'light'),
      height: lightTheme.space[5],
    });
  });

  it('offers the same choices as named accessibility actions', () => {
    const onAction = vi.fn();
    const { root } = render({
      actions: (id) =>
        id === 'tigres'
          ? [
              { name: 'move-1', label: 'Move to Division 2' },
              { name: 'remove', label: 'Remove' },
            ]
          : [],
      onAction,
    });
    const [first] = cells(root);
    expect(first?.props.accessibilityActions).toEqual([
      { name: 'move-1', label: 'Move to Division 2' },
      { name: 'remove', label: 'Remove' },
    ]);
    act(() =>
      first?.props.onAccessibilityAction({
        nativeEvent: { actionName: 'remove' },
      }),
    );
    expect(onAction).toHaveBeenCalledWith('tigres', 'remove');
  });

  it('goes to one column and uncaps names at an accessibility text size', () => {
    const label = (root: ReactTestInstance) =>
      root.find(
        (node) =>
          String(node.type) === 'Text' && node.props.children === 'Pumas',
      );
    expect(label(render().root).props.numberOfLines).toBe(2);
    screen.fontScale = 2;
    try {
      const { root } = render();
      const grid = root.find(
        (node) => String(node.type) === 'View' && node.props.testID === 'teams',
      );
      expect(grid.children).toHaveLength(3);
      expect(label(root).props.numberOfLines).toBeUndefined();
    } finally {
      screen.fontScale = 1;
    }
  });

  it('re-renders only the cell whose content changed, even from rebuilt items', () => {
    // Every cell calls `actions` once per render, so its calls count renders.
    const actions = vi.fn(() => [{ name: 'rename', label: 'Rename' }]);
    const onAction = vi.fn();
    const rebuilt = () => items.map((item) => ({ ...item }));
    const { update } = render({ actions, items: rebuilt(), onAction });
    expect(actions).toHaveBeenCalledTimes(3);

    actions.mockClear();
    update({ actions, items: rebuilt(), onAction });
    expect(actions).not.toHaveBeenCalled();

    const renamed = rebuilt();
    renamed[1] = { ...renamed[1]!, label: 'Pumas FC' };
    update({ actions, items: renamed, onAction });
    expect(actions.mock.calls).toEqual([['pumas']]);

    actions.mockClear();
    const retoned = renamed.map((item) => ({ ...item }));
    retoned[0] = {
      ...retoned[0]!,
      mark: { initials: 'T', tone: 'teal' as const },
    };
    update({ actions, items: retoned, onAction });
    expect(actions.mock.calls).toEqual([['tigres']]);
  });

  it('names no accessibility actions without `actions`', () => {
    for (const cell of cells(render().root)) {
      expect(cell.props.accessibilityActions).toBeUndefined();
      expect(cell.props.onAccessibilityAction).toBeUndefined();
    }
  });
});
