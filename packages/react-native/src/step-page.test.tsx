import { lightTheme } from '@scalewing/tokens';
import { act, create, type ReactTestInstance } from 'react-test-renderer';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { StepPage, type StepPageProps } from './components/StepPage.js';
import { ThemeProvider } from './theme/ThemeProvider.js';

const screen = vi.hoisted(() => ({ fontScale: 1 }));
const keyboard = vi.hoisted(() => ({
  listeners: new Map<string, () => void>(),
}));

vi.mock('react-native', () => ({
  Keyboard: {
    addListener: (event: string, listener: () => void) => {
      keyboard.listeners.set(event, listener);
      return { remove: () => keyboard.listeners.delete(event) };
    },
  },
  KeyboardAvoidingView: 'KeyboardAvoidingView',
  Platform: { OS: 'ios' },
  Pressable: 'Pressable',
  ScrollView: 'ScrollView',
  Text: 'Text',
  useColorScheme: () => 'light',
  useWindowDimensions: () => ({ fontScale: screen.fontScale }),
  View: 'View',
}));

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
});

beforeEach(() => {
  screen.fontScale = 1;
});

function render(props: Partial<StepPageProps> = {}) {
  let renderer!: ReturnType<typeof create>;
  act(() => {
    renderer = create(
      <ThemeProvider colorScheme="light">
        <StepPage
          action={<span>Next</span>}
          progress={{ label: 'Page 2 of 4', step: 2, steps: 4 }}
          quietAction={<span>Later</span>}
          testID="season"
          title="Your season"
          {...props}
        />
      </ThemeProvider>,
    );
  });
  return renderer.root;
}

function byTestId(root: ReactTestInstance, id: string): ReactTestInstance {
  return root.find(
    (node) => typeof node.type === 'string' && node.props.testID === id,
  );
}

describe('StepPage', () => {
  it('names its progress in the consumer words, as one progress bar', () => {
    const root = render();
    const progress = byTestId(root, 'season-progress');
    expect(progress.props).toMatchObject({
      accessibilityLabel: 'Page 2 of 4',
      accessibilityRole: 'progressbar',
      accessible: true,
    });
    expect(progress.props.accessibilityValue).toBeUndefined();
    const colors = progress.children.map(
      (segment) => (segment as ReactTestInstance).props.style.backgroundColor,
    );
    expect(colors).toEqual([
      lightTheme.colors.accent,
      lightTheme.colors.accent,
      lightTheme.colors.border,
      lightTheme.colors.border,
    ]);
  });

  it('closes from its close mark, a named button', () => {
    const onClose = vi.fn();
    const root = render({ close: { label: 'Close', onPress: onClose } });
    const close = byTestId(root, 'season-close');
    expect(close.props).toMatchObject({
      accessibilityLabel: 'Close',
      accessibilityRole: 'button',
    });
    act(() => close.props.onPress());
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('goes back one page on escape and from the title’s action', () => {
    const onBack = vi.fn();
    const onClose = vi.fn();
    const root = render({
      back: { label: 'Previous page', onPress: onBack },
      close: { label: 'Close', onPress: onClose },
    });
    act(() => byTestId(root, 'season').props.onAccessibilityEscape());
    const title = root.find(
      (node) =>
        String(node.type) === 'Text' &&
        node.props.accessibilityRole === 'header',
    );
    expect(title.props.accessibilityActions).toEqual([
      { label: 'Previous page', name: 'back' },
    ]);
    act(() =>
      title.props.onAccessibilityAction({
        nativeEvent: { actionName: 'back' },
      }),
    );
    expect(onBack).toHaveBeenCalledTimes(2);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('closes on escape when there is no page to go back to', () => {
    const onClose = vi.fn();
    const root = render({ close: { label: 'Close', onPress: onClose } });
    act(() => byTestId(root, 'season').props.onAccessibilityEscape());
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('keeps the title a wrapping header that stops growing past 1.6×', () => {
    const title = render().find(
      (node) =>
        String(node.type) === 'Text' &&
        node.props.accessibilityRole === 'header',
    );
    expect(title.props.maxFontSizeMultiplier).toBe(1.6);
    expect(title.props.numberOfLines).toBeUndefined();
  });

  it('draws the title as a headline, or larger on the page that opens an app', () => {
    const size = (root: ReactTestInstance) =>
      root.find(
        (node) =>
          String(node.type) === 'Text' &&
          node.props.accessibilityRole === 'header',
      ).props.style[0].fontSize;
    expect(size(render())).toBe(36);
    expect(size(render({ titleVariant: 'opening' }))).toBe(46);
  });

  it('pins the quiet choice under the action, and scrolls it at a large text size', () => {
    const body = (root: ReactTestInstance) => byTestId(root, 'season-body');
    const inBody = (root: ReactTestInstance) =>
      body(root).findAll((node) => node.props.children === 'Later').length > 0;
    expect(inBody(render())).toBe(false);
    screen.fontScale = 1.4;
    expect(inBody(render())).toBe(true);
  });

  it('scrolls only when it must, keeps taps with the keyboard up, and lifts for it', () => {
    const root = render();
    expect(byTestId(root, 'season-body').props).toMatchObject({
      alwaysBounceVertical: false,
      keyboardDismissMode: 'interactive',
      keyboardShouldPersistTaps: 'handled',
    });
    expect(byTestId(root, 'season').props.behavior).toBe('padding');
  });

  it('drops the home indicator inset under the action while the keyboard is up', () => {
    const root = render({ insets: { bottom: 34, top: 47 } });
    const band = () =>
      root.find(
        (node) =>
          String(node.type) === 'View' &&
          node.findAll((child) => child.props.children === 'Next').length > 0 &&
          node.props.style?.paddingBottom !== undefined,
      );
    expect(band().props.style.paddingBottom).toBe(34);
    act(() => keyboard.listeners.get('keyboardWillShow')?.());
    expect(band().props.style.paddingBottom).toBe(lightTheme.space[3]);
    act(() => keyboard.listeners.get('keyboardWillHide')?.());
    expect(band().props.style.paddingBottom).toBe(34);
  });

  it('draws no progress row on a page outside the counted steps', () => {
    const root = render({ progress: undefined });
    expect(
      root.findAll((node) => node.props.accessibilityRole === 'progressbar'),
    ).toHaveLength(0);
  });
});
