import { darkTheme, lightTheme } from '@scalewing/tokens';
import { act, create, type ReactTestInstance } from 'react-test-renderer';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import {
  ActionSheet,
  type ActionSheetProps,
} from './components/ActionSheet.js';
import { ThemeProvider } from './theme/ThemeProvider.js';

const motion = vi.hoisted(() => ({ reduced: false }));

vi.mock('react-native', () => ({
  AccessibilityInfo: {
    addEventListener: () => ({ remove: () => undefined }),
    isReduceMotionEnabled: async () => motion.reduced,
  },
  Modal: 'Modal',
  Pressable: 'Pressable',
  ScrollView: 'ScrollView',
  Text: 'Text',
  useColorScheme: () => 'light',
  View: 'View',
}));

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
});

async function render(
  props: Partial<ActionSheetProps> = {},
  colorScheme: 'light' | 'dark' = 'light',
) {
  const onSelect = vi.fn();
  const onCancel = vi.fn();
  let renderer!: ReturnType<typeof create>;
  await act(async () => {
    renderer = create(
      <ThemeProvider colorScheme={colorScheme}>
        <ActionSheet
          cancelLabel="Cancel"
          onCancel={onCancel}
          onSelect={onSelect}
          options={[
            { label: 'Move to Division 2' },
            { label: 'Rename' },
            { label: 'Remove', destructive: true },
          ]}
          testID="team-actions"
          title="Tigres"
          visible
          {...props}
        />
      </ThemeProvider>,
    );
  });
  return { onCancel, onSelect, root: renderer.root };
}

const hostTypes = new Set(['Pressable', 'ScrollView', 'View']);
const flat = (style: unknown) =>
  Object.assign({}, ...[style].flat(Infinity).filter(Boolean));
const byTestId = (root: ReactTestInstance, testID: string) =>
  root.find(
    (node) => node.props.testID === testID && hostTypes.has(String(node.type)),
  );

describe('ActionSheet', () => {
  it("lists every choice, past an alert's three buttons, as buttons", async () => {
    const { onSelect, root } = await render({
      options: [
        { label: 'Move to Division 2' },
        { label: 'Move to Division 3' },
        { label: 'Move to Division 4' },
        { label: 'Move to Division 5' },
        { label: 'Rename' },
        { label: 'Remove', destructive: true },
      ],
    });
    for (let index = 0; index < 6; index += 1)
      expect(
        byTestId(root, `team-actions-${index}`).props.accessibilityRole,
      ).toBe('button');
    act(() => byTestId(root, 'team-actions-5').props.onPress());
    expect(onSelect).toHaveBeenCalledWith(5);
  });

  it('draws a destructive choice red', async () => {
    const { root } = await render();
    const remove = root.find(
      (node) =>
        String(node.type) === 'Text' && node.props.children === 'Remove',
    );
    expect([remove.props.style].flat(Infinity)).toContainEqual(
      expect.objectContaining({ color: lightTheme.colors.danger }),
    );
  });

  it('cancels from Cancel, Back and a tap on the dimmed page', async () => {
    const { onCancel, root } = await render();
    act(() => byTestId(root, 'team-actions-cancel').props.onPress());
    act(() => byTestId(root, 'team-actions-scrim').props.onPress());
    const modal = root.find((node) => String(node.type) === 'Modal');
    act(() => modal.props.onRequestClose());
    expect(onCancel).toHaveBeenCalledTimes(3);
  });

  it('slides up, and only fades under Reduce Motion', async () => {
    const modal = async () =>
      (await render()).root.find((node) => String(node.type) === 'Modal');
    expect((await modal()).props.animationType).toBe('slide');
    motion.reduced = true;
    try {
      expect((await modal()).props.animationType).toBe('fade');
    } finally {
      motion.reduced = false;
    }
  });

  it('keeps screen readers inside the sheet and names it by its title', async () => {
    const { root } = await render();
    expect(byTestId(root, 'team-actions').props.accessibilityViewIsModal).toBe(
      true,
    );
    const title = root.find(
      (node) =>
        String(node.type) === 'Text' && node.props.children === 'Tigres',
    );
    expect(title.props.accessibilityRole).toBe('header');
  });

  it('scrolls choices that outgrow the window and keeps Cancel in place', async () => {
    const options = Array.from({ length: 12 }, (_, index) => ({
      label: `Move to Division ${index + 2}`,
    }));
    const { root } = await render({ options, topInset: 47 });
    const choices = byTestId(root, 'team-actions-choices');
    expect(String(choices.type)).toBe('ScrollView');
    expect(flat(choices.props.style)).toMatchObject({
      flexGrow: 0,
      flexShrink: 1,
    });
    // Every choice and the title live inside the scroller; Cancel does not.
    expect(
      choices.findAll((node) => node.props.testID === 'team-actions-11'),
    ).not.toHaveLength(0);
    expect(
      choices.findAll((node) => node.props.testID === 'team-actions-cancel'),
    ).toHaveLength(0);
    // The sheet and the choices' panel give up height; Cancel's does not.
    const sheet = byTestId(root, 'team-actions');
    expect(flat(sheet.props.style).flexShrink).toBe(1);
    expect(flat(choices.parent?.props.style).flexShrink).toBe(1);
    // The page keeps the status bar and a band below it to tap.
    expect(
      flat(byTestId(root, 'team-actions-scrim').props.style).minHeight,
    ).toBe(47 + lightTheme.space[6]);
  });

  it('dims the dark page with black rather than lightening it', async () => {
    const scrim = async (scheme: 'light' | 'dark') => {
      const { root } = await render({}, scheme);
      const sheet = byTestId(root, 'team-actions');
      return flat(sheet.parent?.props.style).backgroundColor as string;
    };
    expect(await scrim('dark')).toBe('rgba(0, 0, 0, 0.48)');
    expect(await scrim('light')).not.toContain('0, 0, 0');
    expect(darkTheme.colorScheme).toBe('dark');
  });

  it('adds no test ids when the consumer gives none', async () => {
    const { root } = await render({ testID: undefined });
    expect(
      root.findAll((node) => typeof node.props.testID === 'string'),
    ).toHaveLength(0);
  });
});
