import { lightTheme } from '@scalewing/tokens';
import { View } from 'react-native';
import { act, create } from 'react-test-renderer';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import { Field } from './components/Field.js';
import { ThemeProvider } from './theme/ThemeProvider.js';

vi.mock('react-native', () => ({
  Pressable: 'Pressable',
  Text: 'Text',
  TextInput: 'TextInput',
  useColorScheme: () => 'light',
  View: 'View',
}));

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
});

describe('Field', () => {
  it('labels the input, tracks focus, and prefers the error caption', () => {
    const onChangeText = vi.fn();
    let renderer!: ReturnType<typeof create>;
    act(() => {
      renderer = create(
        <ThemeProvider colorScheme="light">
          <Field
            error="Required"
            hint="Shown on schedules"
            label="Team name"
            onChangeText={onChangeText}
            value=""
          />
        </ThemeProvider>,
      );
    });

    const input = renderer.root.findByType('TextInput');
    expect(input.props.accessibilityLabel).toBe('Team name');
    expect(input.props.accessibilityHint).toBe('Required');
    expect(input.props.editable).toBe(true);
    expect(input.props.style.lineHeight).toBeUndefined();

    expect(input.props.style.borderColor).toBe(lightTheme.colors.danger);
    act(() => input.props.onFocus({}));
    expect(renderer.root.findByType('TextInput').props.style.borderColor).toBe(
      lightTheme.colors.danger,
    );
    act(() => input.props.onChangeText('Harbor'));
    expect(onChangeText).toHaveBeenCalledWith('Harbor');

    const captions = renderer.root
      .findAllByType('Text')
      .filter((node) => typeof node.props.children === 'string')
      .map((node) => node.props.children);
    expect(captions).toEqual(['Team name', 'Required']);
    expect(input.props.multiline).toBe(false);
  });

  it('becomes a multi-line field that starts several lines tall', () => {
    let renderer!: ReturnType<typeof create>;
    act(() => {
      renderer = create(
        <ThemeProvider colorScheme="light">
          <Field
            label="Team names"
            onChangeText={vi.fn()}
            rows={4}
            value={'Chivas\nTropis'}
          />
        </ThemeProvider>,
      );
    });

    const input = renderer.root.findByType('TextInput');
    expect(input.props.multiline).toBe(true);
    expect(input.props.style.textAlignVertical).toBe('top');
    expect(input.props.style.minHeight).toBe(
      lightTheme.typography.body.lineHeight * 4 + lightTheme.space[2] * 2,
    );
    expect(input.props.value).toBe('Chivas\nTropis');
  });

  function renderSearch(
    props: Partial<React.ComponentProps<typeof Field>> = {},
  ) {
    const onChangeText = vi.fn();
    let renderer!: ReturnType<typeof create>;
    act(() => {
      renderer = create(
        <ThemeProvider colorScheme="light">
          <Field
            clearLabel="Clear search"
            label="Search animals"
            leading={<View testID="glass" />}
            onChangeText={onChangeText}
            placeholder="Search"
            testID="animals"
            value="Her"
            variant="search"
            {...(props as object)}
          />
        </ThemeProvider>,
      );
    });
    return { onChangeText, renderer };
  }

  function clearButton(renderer: ReturnType<typeof create>) {
    return renderer.root.findAll(
      (node) =>
        node.type === 'Pressable' && node.props.testID === 'animals-clear',
    );
  }

  it('draws a search field with no label above and names it by the label', () => {
    const { renderer } = renderSearch();
    const input = renderer.root.findByType('TextInput');

    expect(input.props).toMatchObject({
      accessibilityLabel: 'Search animals',
      accessibilityRole: 'search',
      multiline: false,
      placeholder: 'Search',
      returnKeyType: 'search',
      testID: 'animals',
    });
    expect(input.props.style.lineHeight).toBeUndefined();
    expect(
      renderer.root.findAllByType('Text').map((node) => node.props.children),
    ).toEqual([]);
  });

  it('keeps the consumer glyph out of the accessibility tree', () => {
    const { renderer } = renderSearch();
    const glyph = renderer.root.find(
      (node) => node.type === 'View' && node.props.testID === 'glass',
    );

    expect(glyph.parent?.props).toMatchObject({
      accessibilityElementsHidden: true,
      importantForAccessibility: 'no-hide-descendants',
    });
  });

  it('clears the text with a named button shown only while there is text', () => {
    const { onChangeText, renderer } = renderSearch();
    const [clear] = clearButton(renderer);

    expect(clear?.props).toMatchObject({
      accessibilityLabel: 'Clear search',
      accessibilityRole: 'button',
    });
    act(() => clear?.props.onPress());
    expect(onChangeText).toHaveBeenCalledWith('');

    expect(clearButton(renderSearch({ value: '' }).renderer)).toHaveLength(0);
    expect(clearButton(renderSearch({ disabled: true }).renderer)).toHaveLength(
      0,
    );
  });

  it('lets the consumer choose another return key', () => {
    const { renderer } = renderSearch({ returnKeyType: 'done' });

    expect(renderer.root.findByType('TextInput').props.returnKeyType).toBe(
      'done',
    );
  });

  it('shows a search field’s error under it and borders it in danger', () => {
    const { renderer } = renderSearch({ error: 'No connection.' });
    const frame = renderer.root.find(
      (node) =>
        node.type === 'View' &&
        node.props.style?.backgroundColor === lightTheme.colors.subtle,
    );

    expect(frame.props.style.borderColor).toBe(lightTheme.colors.danger);
    expect(
      renderer.root.findAllByType('Text').map((node) => node.props.children),
    ).toEqual(['No connection.']);
    expect(renderer.root.findByType('TextInput').props.accessibilityHint).toBe(
      'No connection.',
    );
  });

  it('refuses a search field without a clear label', () => {
    expect(() => renderSearch({ clearLabel: '' })).toThrow(
      'A search Field needs a clearLabel for its clear button.',
    );
  });

  it('keeps an outlined field free of the search semantics', () => {
    let renderer!: ReturnType<typeof create>;
    act(() => {
      renderer = create(
        <ThemeProvider colorScheme="light">
          <Field label="Team name" onChangeText={vi.fn()} value="Harbor" />
        </ThemeProvider>,
      );
    });
    const input = renderer.root.findByType('TextInput');

    expect(input.props.accessibilityRole).toBeUndefined();
    expect(input.props.returnKeyType).toBeUndefined();
    expect(renderer.root.findAllByType('Pressable')).toHaveLength(0);
  });

  it('types a name as a title: large wrapping words over a rule, under an eyebrow', () => {
    const onChangeText = vi.fn();
    let renderer!: ReturnType<typeof create>;
    act(() => {
      renderer = create(
        <ThemeProvider colorScheme="light">
          <Field
            label="Name"
            onChangeText={onChangeText}
            value="Premier International Soccer League"
            variant="title"
          />
        </ThemeProvider>,
      );
    });
    const input = renderer.root.findByType('TextInput');
    expect(input.props.multiline).toBe(true);
    expect(input.props.submitBehavior).toBe('blurAndSubmit');
    expect(input.props.style).toMatchObject({
      borderBottomWidth: 2,
      borderColor: lightTheme.colors.border,
      fontSize: lightTheme.typography.heading.fontSize,
      fontWeight: '700',
    });
    expect(input.props.style.lineHeight).toBeUndefined();
    act(() => input.props.onChangeText('North\nside\r\nFC'));
    expect(onChangeText).toHaveBeenLastCalledWith('North side FC');
    const eyebrow = renderer.root.findAll(
      (node) =>
        node.props.children === 'Name' && node.props.variant !== undefined,
    )[0];
    expect(eyebrow?.props.variant).toBe('eyebrow');
    act(() => input.props.onFocus?.({}));
    expect(renderer.root.findByType('TextInput').props.style.borderColor).toBe(
      lightTheme.colors.accent,
    );
  });

  it('draws the title rule in danger with an error, and fades it when disabled', () => {
    let renderer!: ReturnType<typeof create>;
    act(() => {
      renderer = create(
        <ThemeProvider colorScheme="light">
          <Field
            disabled
            error="Too long"
            label="Name"
            onChangeText={() => undefined}
            value="x"
            variant="title"
          />
        </ThemeProvider>,
      );
    });
    const style = renderer.root.findByType('TextInput').props.style;
    expect(style.borderColor).toBe(lightTheme.colors.danger);
    expect(style.opacity).toBe(lightTheme.disabledOpacity);
  });

  it('hands its native input to a ref, so focus can move to it', () => {
    const ref = { current: null as unknown };
    act(() => {
      create(
        <ThemeProvider colorScheme="light">
          <Field
            label="Where"
            onChangeText={() => undefined}
            ref={ref as never}
            value=""
          />
        </ThemeProvider>,
        { createNodeMock: () => ({ focus: () => undefined }) },
      );
    });
    expect(ref.current).toMatchObject({ focus: expect.any(Function) });
  });

  it('puts a trailing action inside the box and keeps the text clear of it', () => {
    const onPress = vi.fn();
    let renderer!: ReturnType<typeof create>;
    act(() => {
      renderer = create(
        <ThemeProvider colorScheme="light">
          <Field
            label="Where"
            onChangeText={vi.fn()}
            trailingAction={{
              icon: <View testID="glyph" />,
              label: 'Use my location',
              onPress,
              testID: 'where-locate',
            }}
            value=""
          />
        </ThemeProvider>,
      );
    });
    const input = renderer.root.findByType('TextInput');
    expect(input.props.style.paddingRight).toBe(
      lightTheme.control.md.minHeight,
    );
    const action = renderer.root
      .findAllByType('Pressable')
      .find((node) => node.props.testID === 'where-locate');
    expect(action?.props.accessibilityLabel).toBe('Use my location');
    expect(action?.props.accessibilityRole).toBe('button');
    const style = action?.props.style({ pressed: false });
    expect(style).toMatchObject({
      height: lightTheme.control.md.minHeight,
      position: 'absolute',
      right: 0,
      width: lightTheme.control.md.minHeight,
    });
    act(() => action?.props.onPress());
    expect(onPress).toHaveBeenCalledOnce();
  });

  it('disables the trailing action with the field', () => {
    let renderer!: ReturnType<typeof create>;
    act(() => {
      renderer = create(
        <ThemeProvider colorScheme="light">
          <Field
            disabled
            label="Where"
            onChangeText={vi.fn()}
            trailingAction={{
              icon: <View />,
              label: 'Use my location',
              onPress: vi.fn(),
              testID: 'where-locate',
            }}
            value=""
          />
        </ThemeProvider>,
      );
    });
    const action = renderer.root
      .findAllByType('Pressable')
      .find((node) => node.props.testID === 'where-locate');
    expect(action?.props.disabled).toBe(true);
    expect(action?.props.accessibilityState).toEqual({ disabled: true });
    expect(action?.props.style({ pressed: false }).opacity).toBe(
      lightTheme.disabledOpacity,
    );
  });

  it('disables only the trailing action, leaving the field editable', () => {
    let renderer!: ReturnType<typeof create>;
    act(() => {
      renderer = create(
        <ThemeProvider colorScheme="light">
          <Field
            label="Where"
            onChangeText={vi.fn()}
            trailingAction={{
              disabled: true,
              icon: <View />,
              label: 'Use my location',
              onPress: vi.fn(),
              testID: 'where-locate',
            }}
            value=""
          />
        </ThemeProvider>,
      );
    });
    const action = renderer.root
      .findAllByType('Pressable')
      .find((node) => node.props.testID === 'where-locate');
    expect(action?.props.disabled).toBe(true);
    expect(renderer.root.findByType('TextInput').props.editable).toBe(true);
  });

  it('refuses a trailing action on a search, title or multi-line field', () => {
    const action = {
      icon: <View />,
      label: 'Use my location',
      onPress: vi.fn(),
    };
    const fields = [
      // @ts-expect-error A search field takes no trailing action.
      <Field
        clearLabel="Clear"
        label="Find"
        onChangeText={vi.fn()}
        trailingAction={action}
        value=""
        variant="search"
      />,
      // @ts-expect-error A title field takes no trailing action.
      <Field
        label="Name"
        onChangeText={vi.fn()}
        trailingAction={action}
        value=""
        variant="title"
      />,
      <Field
        label="Notes"
        onChangeText={vi.fn()}
        rows={3}
        trailingAction={action}
        value=""
      />,
    ];
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    for (const field of fields)
      expect(() =>
        act(() => {
          create(<ThemeProvider colorScheme="light">{field}</ThemeProvider>);
        }),
      ).toThrow('A trailing action goes on a single-line outlined Field only.');
    error.mockRestore();
  });
});
