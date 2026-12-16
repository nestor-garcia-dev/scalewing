import { lightTheme } from '@scalewing/tokens';
import { act, create, type ReactTestInstance } from 'react-test-renderer';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import { SingleSelect } from './components/SingleSelect.js';
import { ThemeProvider } from './theme/ThemeProvider.js';

const screen = vi.hoisted(() => ({ fontScale: 1 }));

vi.mock('react-native', () => ({
  Pressable: 'Pressable',
  Text: 'Text',
  TextInput: 'TextInput',
  useColorScheme: () => 'light',
  useWindowDimensions: () => ({ fontScale: screen.fontScale }),
  View: 'View',
}));

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
});

const items = [
  { id: 'gw1', label: 'Gameweek 1' },
  { id: 'gw2', label: 'Gameweek 2' },
  { id: 'gw3', label: 'Gameweek 3' },
];

function renderSingleSelect(
  props: Partial<React.ComponentProps<typeof SingleSelect>> = {},
) {
  const onChange = vi.fn();
  let renderer!: ReturnType<typeof create>;
  act(() => {
    renderer = create(
      <ThemeProvider colorScheme="light">
        <SingleSelect
          items={items}
          label="Gameweek"
          onChange={onChange}
          value="gw2"
          {...props}
        />
      </ThemeProvider>,
    );
  });
  return { onChange, renderer };
}

function radio(root: ReactTestInstance, label: string) {
  return root
    .findAllByType('Pressable')
    .find((node) => node.props.accessibilityLabel === label);
}

describe('SingleSelect', () => {
  it('renders one radio per item inside a labeled radiogroup', () => {
    const { renderer } = renderSingleSelect();

    const group = renderer.root
      .findAllByType('View')
      .find((node) => node.props.accessibilityRole === 'radiogroup');
    expect(group?.props.accessibilityLabel).toBe('Gameweek');
    expect(radio(renderer.root, 'Gameweek 1')?.props.accessibilityRole).toBe(
      'radio',
    );
    expect(
      radio(renderer.root, 'Gameweek 1')?.props.accessibilityState,
    ).toEqual({ disabled: false, selected: false });
    expect(
      radio(renderer.root, 'Gameweek 2')?.props.accessibilityState,
    ).toEqual({ disabled: false, selected: true });
  });

  it('reports a new id and ignores a press on the selected chip', () => {
    const { onChange, renderer } = renderSingleSelect();

    act(() => radio(renderer.root, 'Gameweek 3')?.props.onPress());
    expect(onChange).toHaveBeenLastCalledWith('gw3');
    act(() => radio(renderer.root, 'Gameweek 2')?.props.onPress());
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('renders no selection for the empty value', () => {
    const { renderer } = renderSingleSelect({ value: '' });

    const selected = renderer.root
      .findAllByType('Pressable')
      .filter((node) => node.props.accessibilityState?.selected === true);
    expect(selected).toHaveLength(0);
  });

  it('disables every chip together and shows the error caption', () => {
    const { renderer } = renderSingleSelect({
      disabled: true,
      error: 'Pick a gameweek',
    });

    expect(radio(renderer.root, 'Gameweek 1')?.props.disabled).toBe(true);
    const captions = renderer.root
      .findAllByType('Text')
      .filter((node) => node.props.accessibilityLiveRegion === 'polite');
    expect(captions).toHaveLength(1);
    expect(captions[0]?.props.children).toBe('Pick a gameweek');
  });
});

describe('SingleSelect list variant', () => {
  const terms = [
    { id: 'fall', label: 'Fall' },
    { id: 'annual', label: 'Annual', detail: 'The whole year' },
  ];

  it('stacks radio rows in a labeled radiogroup with a mark on the chosen one', () => {
    const { renderer } = renderSingleSelect({
      items: terms,
      label: 'Season',
      value: 'annual',
      variant: 'list',
    });

    const group = renderer.root
      .findAllByType('View')
      .find((node) => node.props.accessibilityRole === 'radiogroup');
    expect(group?.props.accessibilityLabel).toBe('Season');
    expect(radio(renderer.root, 'Fall')?.props).toMatchObject({
      accessibilityRole: 'radio',
      accessibilityState: { disabled: false, selected: false },
    });
    expect(
      radio(renderer.root, 'Annual, The whole year')?.props.accessibilityState,
    ).toEqual({ disabled: false, selected: true });
    const marks = renderer.root
      .findAllByType('Text')
      .filter((node) => node.props.children === '✓');
    expect(marks).toHaveLength(1);
    expect(marks[0]?.props.importantForAccessibility).toBe('no');
  });

  it('shows a detail as a muted line under its label', () => {
    const { renderer } = renderSingleSelect({
      items: terms,
      value: '',
      variant: 'list',
    });

    const detail = renderer.root
      .findAllByType('Text')
      .find((node) => node.props.children === 'The whole year');
    expect(detail).toBeDefined();
    const marks = renderer.root
      .findAllByType('Text')
      .filter((node) => node.props.children === '✓');
    expect(marks).toHaveLength(0);
  });

  it('reports a new id, ignores the chosen row, and disables every row', () => {
    const { onChange, renderer } = renderSingleSelect({
      items: terms,
      value: 'fall',
      variant: 'list',
    });

    act(() => radio(renderer.root, 'Fall')?.props.onPress());
    expect(onChange).not.toHaveBeenCalled();
    act(() => radio(renderer.root, 'Annual, The whole year')?.props.onPress());
    expect(onChange).toHaveBeenLastCalledWith('annual');

    const disabled = renderSingleSelect({
      disabled: true,
      items: terms,
      variant: 'list',
    });
    expect(radio(disabled.renderer.root, 'Fall')?.props.disabled).toBe(true);
  });

  it('lays a grid in equal rows under an eyebrow, filling the chosen pill', () => {
    const days = [
      { id: 'mon', label: 'Monday' },
      { id: 'tue', label: 'Tuesday' },
      { id: 'wed', label: 'Wednesday' },
      { id: 'sun', label: 'Sunday' },
    ];
    const { onChange, renderer } = renderSingleSelect({
      items: days,
      label: 'Day',
      testID: 'day',
      value: 'sun',
      variant: 'grid',
    });
    const group = renderer.root.find(
      (node) =>
        String(node.type) === 'View' &&
        node.props.accessibilityRole === 'radiogroup',
    );
    expect(group.props.accessibilityLabel).toBe('Day');
    const rows = group.children as ReactTestInstance[];
    expect(rows).toHaveLength(2);
    // The short last row keeps three cells: one pill and two spacers.
    expect(rows[1]?.children).toHaveLength(3);
    const eyebrow = renderer.root.findAll(
      (node) =>
        node.props.children === 'Day' && node.props.variant !== undefined,
    )[0];
    expect(eyebrow?.props.variant).toBe('eyebrow');
    const sunday = radio(renderer.root, 'Sunday');
    expect(sunday?.props.accessibilityState).toEqual({
      disabled: false,
      selected: true,
    });
    expect(sunday?.props.testID).toBe('day-sun');
    expect(sunday?.props.style({ pressed: false }).backgroundColor).toBe(
      lightTheme.colors.primary,
    );
    act(() => sunday?.props.onPress());
    expect(onChange).not.toHaveBeenCalled();
    act(() => radio(renderer.root, 'Monday')?.props.onPress());
    expect(onChange).toHaveBeenLastCalledWith('mon');
  });

  it('draws two-line tiles named by both lines', () => {
    const { renderer } = renderSingleSelect({
      columns: 2,
      items: [
        { detail: 'Ends Mar 14', id: 'twice', label: '10 weeks' },
        { detail: 'Ends Feb 7', id: 'once', label: '5 weeks' },
      ],
      value: 'twice',
      variant: 'grid',
    });
    const tile = radio(renderer.root, '10 weeks, Ends Mar 14');
    expect(tile?.props.style({ pressed: false }).alignItems).toBe('flex-start');
  });

  it('dims one option that can’t be chosen, in every variant, keeping its detail', () => {
    const options = [
      { detail: 'Ends Mar 14', id: 'twice', label: '10 weeks' },
      {
        detail: 'Not enough game times',
        disabled: true,
        id: 'once',
        label: '5 weeks',
      },
    ];
    for (const variant of ['grid', 'list', 'chips'] as const) {
      const { renderer } = renderSingleSelect({
        columns: 2,
        items: options,
        value: 'twice',
        variant,
      });
      const off = renderer.root
        .findAllByType('Pressable')
        .find((node) =>
          String(node.props.accessibilityLabel).startsWith('5 weeks'),
        );
      const on = renderer.root
        .findAllByType('Pressable')
        .find((node) =>
          String(node.props.accessibilityLabel).startsWith('10 weeks'),
        );
      expect(off?.props.disabled).toBe(true);
      expect(off?.props.accessibilityState.disabled).toBe(true);
      expect(on?.props.disabled).toBe(false);
      // Dimmed the way a disabled control is.
      const style =
        typeof off?.props.style === 'function'
          ? off.props.style({ pressed: false })
          : off?.props.style;
      expect(style.opacity).toBe(lightTheme.disabledOpacity);
    }
    const list = renderSingleSelect({
      items: options,
      value: 'twice',
      variant: 'list',
    });
    // The list row still reads its reason.
    expect(
      list.renderer.root.findAll(
        (node) =>
          String(node.type) === 'Text' &&
          node.props.children === 'Not enough game times',
      ).length,
    ).toBeGreaterThan(0);
    const grid = renderSingleSelect({
      columns: 2,
      items: options,
      value: 'twice',
      variant: 'grid',
    });
    expect(
      radio(grid.renderer.root, '5 weeks, Not enough game times'),
    ).toBeDefined();
  });

  it('lets a pill label wrap without a cap at an accessibility text size', () => {
    const labelOf = (renderer: ReturnType<typeof create>) =>
      radio(renderer.root, 'Two visits each')?.findAll(
        (node) =>
          String(node.type) === 'Text' &&
          node.props.children === 'Two visits each',
      )[0];
    const items = [{ id: 'two', label: 'Two visits each' }];
    const standard = renderSingleSelect({
      items,
      value: 'two',
      variant: 'grid',
    });
    expect(labelOf(standard.renderer)?.props.numberOfLines).toBe(2);
    screen.fontScale = 2.4;
    try {
      const large = renderSingleSelect({
        items,
        value: 'two',
        variant: 'grid',
      });
      expect(labelOf(large.renderer)?.props.numberOfLines).toBeUndefined();
    } finally {
      screen.fontScale = 1;
    }
  });

  it('drops to one column at a large text size once a long word would break', () => {
    const days = [
      { id: 'mon', label: 'Monday' },
      { id: 'wed', label: 'Wednesday' },
      { id: 'sun', label: 'Sunday' },
    ];
    const rowsOf = (renderer: ReturnType<typeof create>) => {
      const group = renderer.root.find(
        (node) =>
          String(node.type) === 'View' &&
          node.props.accessibilityRole === 'radiogroup',
      );
      return (group.children as ReactTestInstance[]).length;
    };
    screen.fontScale = 3.1;
    try {
      const { renderer } = renderSingleSelect({
        columns: 3,
        items: days,
        value: undefined,
        variant: 'grid',
      });
      // Before it is measured: half the columns, two rows.
      expect(rowsOf(renderer)).toBe(2);
      const group = renderer.root.find(
        (node) =>
          String(node.type) === 'View' &&
          node.props.accessibilityRole === 'radiogroup',
      );
      act(() =>
        group.props.onLayout({ nativeEvent: { layout: { width: 342 } } }),
      );
      expect(rowsOf(renderer)).toBe(3);
    } finally {
      screen.fontScale = 1;
    }
  });
});
