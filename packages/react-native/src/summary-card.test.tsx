import { lightTheme, quietOpacity } from '@scalewing/tokens';
import { type ReactElement } from 'react';
import { View } from 'react-native';
import { act, create, type ReactTestInstance } from 'react-test-renderer';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import {
  SummaryCard,
  type SummaryCardProps,
} from './components/SummaryCard.js';
import { SummaryGrid } from './components/SummaryGrid.js';
import { ThemeProvider } from './theme/ThemeProvider.js';

const scale = vi.hoisted(() => ({ fontScale: 1 }));

vi.mock('react-native', () => ({
  Pressable: 'Pressable',
  Text: 'Text',
  useColorScheme: () => 'light',
  useWindowDimensions: () => ({ fontScale: scale.fontScale }),
  View: 'View',
}));

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
});

const base: SummaryCardProps = {
  detail: 'Two nests to check',
  label: 'Needs you',
  onPress: () => {},
  testID: 'card',
  tone: 'warning',
  value: '3',
};

function render(node: ReactElement) {
  let renderer!: ReturnType<typeof create>;
  act(() => {
    renderer = create(
      <ThemeProvider colorScheme="light">{node}</ThemeProvider>,
    );
  });
  return renderer.root;
}

function pressables(root: ReactTestInstance) {
  return root.findAll((node) => node.type === 'Pressable');
}

function card(root: ReactTestInstance, testID = 'card') {
  return root.find(
    (node) => node.type === 'Pressable' && node.props.testID === testID,
  );
}

function texts(root: ReactTestInstance): string[] {
  return root
    .findAll((node) => node.type === 'Text')
    .map((node) => String(node.props.children));
}

function styleOf(node: ReactTestInstance, pressed = false) {
  const style = node.props.style as
    | ((state: { pressed: boolean }) => Record<string, unknown>)
    | Record<string, unknown>;
  return typeof style === 'function' ? style({ pressed }) : style;
}

describe('SummaryCard', () => {
  it('is one button named by its label, value, and detail', () => {
    const root = render(<SummaryCard {...base} />);
    const button = card(root);
    expect(button.props.accessibilityRole).toBe('button');
    expect(button.props.accessibilityLabel).toBe(
      'Needs you, 3, Two nests to check',
    );
    expect(pressables(root)).toHaveLength(1);
  });

  it('takes a consumer name and hint', () => {
    const button = card(
      render(
        <SummaryCard
          {...base}
          accessibilityHint="Opens the list"
          accessibilityLabel="Needs you: 3"
        />,
      ),
    );
    expect(button.props.accessibilityLabel).toBe('Needs you: 3');
    expect(button.props.accessibilityHint).toBe('Opens the list');
  });

  it('draws the label in its tone and the value large', () => {
    const root = render(<SummaryCard {...base} />);
    const [label, value, detail] = root.findAll((node) => node.type === 'Text');
    expect(label?.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ color: lightTheme.colors.warning }),
      ]),
    );
    expect(value?.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          fontSize: lightTheme.typography.heading.fontSize,
        }),
      ]),
    );
    expect(detail?.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ color: lightTheme.colors.muted }),
      ]),
    );
  });

  it('defaults to the accent tone and hides the glyph', () => {
    const root = render(
      <SummaryCard
        icon={<View testID="glyph" />}
        label="Coming up"
        onPress={() => {}}
        value="4"
      />,
    );
    const label = root.findAll((node) => node.type === 'Text')[0];
    expect(label?.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ color: lightTheme.colors.accent }),
      ]),
    );
    const glyph = root.find((node) => node.props.testID === 'glyph');
    expect(glyph.parent?.props.accessibilityElementsHidden).toBe(true);
    const hidden = root.findAll(
      (node) =>
        node.type === 'View' && node.props.accessibilityElementsHidden === true,
    );
    // The glyph's wrapper and the chevron.
    expect(hidden).toHaveLength(2);
  });

  it('shows no value line for a card that only opens', () => {
    const root = render(
      <SummaryCard
        detail="Join a habitat"
        label="Enter a code"
        onPress={() => {}}
      />,
    );
    expect(texts(root)).toEqual(['Enter a code', 'Join a habitat']);
    expect(pressables(root)[0]?.props.accessibilityLabel).toBe(
      'Enter a code, Join a habitat',
    );
  });

  it('draws crests as hidden marks, the rest as one "+N" mark', () => {
    const root = render(
      <SummaryCard
        {...base}
        crests={[
          { name: 'Heron' },
          { initials: 'OT', name: 'Otter' },
          { name: 'Lynx Pack' },
          { name: 'Badger' },
          { name: 'Fox' },
        ]}
      />,
    );
    expect(texts(root)).toEqual([
      'Needs you',
      '3',
      'HE',
      'OT',
      'LP',
      '+2',
      'Two nests to check',
    ]);
    expect(card(root).props.accessibilityLabel).toBe(
      'Needs you, 3, Two nests to check',
    );
    const marks = root.findAll(
      (node) =>
        node.type === 'View' &&
        node.props.accessibilityElementsHidden === true &&
        node.findAll((child) => child.type === 'Text').length === 1,
    );
    // Four crest marks, each hidden; the chevron holds no text.
    expect(marks).toHaveLength(4);
  });

  it('quiets while pressed and calls onPress', () => {
    const onPress = vi.fn();
    const button = card(render(<SummaryCard {...base} onPress={onPress} />));
    expect(styleOf(button, true).opacity).toBe(quietOpacity);
    expect(styleOf(button).flexGrow).toBeUndefined();
    act(() => button.props.onPress());
    expect(onPress).toHaveBeenCalledOnce();
  });
});

function grid() {
  return render(
    <SummaryGrid accessibilityLabel="Summary" testID="grid">
      <SummaryCard {...base} testID="a" />
      <SummaryCard {...base} testID="b" />
      <SummaryCard {...base} testID="c" wide />
      <SummaryCard {...base} testID="d" />
    </SummaryGrid>,
  );
}

function rowsOf(root: ReactTestInstance) {
  const gridNode = root.find(
    (node) => node.type === 'View' && node.props.testID === 'grid',
  );
  return gridNode.children as ReactTestInstance[];
}

function idsIn(row: ReactTestInstance): string[] {
  return row
    .findAll((node) => node.type === 'Pressable')
    .map((node) => String(node.props.testID));
}

describe('SummaryGrid', () => {
  it('pairs cards, gives a wide one its row, and keeps a lone card at half', () => {
    scale.fontScale = 1;
    const root = grid();
    const rows = rowsOf(root);
    expect(rows.map(idsIn)).toEqual([['a', 'b'], ['c'], ['d']]);
    expect(rows[1]?.children).toHaveLength(1);
    expect(rows[2]?.children).toHaveLength(2);
    expect(
      (rows[2]?.children[1] as ReactTestInstance).props
        .accessibilityElementsHidden,
    ).toBe(true);
  });

  it('grows each card to its cell so a row ends level', () => {
    scale.fontScale = 1;
    expect(styleOf(card(grid(), 'a')).flexGrow).toBe(1);
  });

  it('stacks every card at accessibility text sizes', () => {
    scale.fontScale = 2;
    const rows = rowsOf(grid());
    expect(rows.map(idsIn)).toEqual([['a'], ['b'], ['c'], ['d']]);
    expect(rows.every((row) => row.children.length === 1)).toBe(true);
    scale.fontScale = 1;
  });
});
