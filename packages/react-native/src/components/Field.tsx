import { useState, type ComponentRef, type ReactNode, type Ref } from 'react';
import { Pressable, TextInput, View, type TextInputProps } from 'react-native';

import { mapFieldAccessibility } from '../map-field-accessibility.js';
import {
  fieldTrailingActionSize,
  mapFieldInputStyle,
  mapFieldTrailingActionStyle,
} from '../map-field-style.js';
import {
  mapTitleFieldInputStyle,
  singleLineTitle,
} from '../map-field-title-style.js';
import { mapSearchInputStyle } from '../map-search-field-style.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { LabeledControl } from './LabeledControl.js';
import { SearchFrame } from './SearchFrame.js';

/**
 * `outlined` is the labeled form field; `search` is a filled search box;
 * `title` is a name typed as a page's headline, under an eyebrow label.
 */
export type FieldVariant = 'outlined' | 'search' | 'title';

type FieldBaseProps = Omit<
  TextInputProps,
  | 'accessibilityLabel'
  | 'accessibilityState'
  | 'editable'
  | 'onChangeText'
  | 'style'
  | 'value'
> & {
  disabled?: boolean;
  error?: string;
  hint?: string;
  /** Drawn above an outlined field; a search field's accessible name only. */
  label: string;
  onChangeText: (value: string) => void;
  /**
   * The native input, so a consumer can move focus to it (React 19 ref
   * prop). Typed by what the input component refers to, which React Native
   * 0.86 calls `TextInput` and 0.88 `TextInputInstance`.
   */
  ref?: Ref<ComponentRef<typeof TextInput>>;
  /** With `testID`, a search field's clear button is `<testID>-clear`. */
  testID?: string;
  value: string;
};

/**
 * A button inside an outlined field's box, at its end, such as "Use my
 * location": a consumer glyph (ADR 0008) named by `label`, a 44-point
 * target, with `<testID>` of its own.
 */
export type FieldTrailingAction = {
  disabled?: boolean;
  icon: ReactNode;
  label: string;
  onPress: () => void;
  testID?: string;
};

type OutlinedFieldProps = FieldBaseProps & {
  clearLabel?: never;
  leading?: never;
  /** A single-line field's button at its end, inside the box. */
  trailingAction?: FieldTrailingAction;
  /**
   * Visible lines. More than one makes a multi-line field that starts this
   * tall, aligns text to the top, and grows with its content; one (the
   * default) is a single-line field.
   */
  rows?: number;
  variant?: 'outlined';
};

type SearchFieldProps = FieldBaseProps & {
  /** Accessible name of the clear button, for example "Clear search". */
  clearLabel: string;
  trailingAction?: never;
  /** A consumer glyph on the start side, such as a Lucide magnifier (ADR 0008). */
  leading?: ReactNode;
  rows?: never;
  /**
   * A filled capsule with no visible label, the search return key, and a
   * clear button while there is text.
   */
  variant: 'search';
};

type TitleFieldProps = FieldBaseProps & {
  clearLabel?: never;
  leading?: never;
  rows?: never;
  trailingAction?: never;
  /**
   * A name in large type that wraps over a rule, with the label as an
   * eyebrow. One line of words: the return key submits and a pasted line
   * break becomes a space.
   */
  variant: 'title';
};

export type FieldProps =
  OutlinedFieldProps | SearchFieldProps | TitleFieldProps;

export function Field({
  clearLabel,
  disabled = false,
  error,
  hint,
  label,
  leading,
  onBlur,
  onChangeText,
  onFocus,
  ref,
  returnKeyType,
  rows = 1,
  testID,
  trailingAction,
  value,
  variant = 'outlined',
  ...inputProps
}: FieldProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const search = variant === 'search';
  const title = variant === 'title';
  if (search && !clearLabel) {
    throw new Error('A search Field needs a clearLabel for its clear button.');
  }
  // The types allow a trailing action only on an outlined field; rows and
  // `multiline` are numbers and flags, so one line is checked here.
  if (
    trailingAction &&
    (variant !== 'outlined' || rows > 1 || inputProps.multiline)
  ) {
    throw new Error(
      'A trailing action goes on a single-line outlined Field only.',
    );
  }

  const state = { disabled, focused, invalid: Boolean(error) };
  const clearable = search && !disabled && value !== '';
  const input = (
    <TextInput
      {...inputProps}
      {...mapFieldAccessibility({
        accessibilityHint: inputProps.accessibilityHint,
        disabled,
        error,
        hint,
        label,
        search,
      })}
      editable={!disabled}
      multiline={
        title || (!search && (rows > 1 || Boolean(inputProps.multiline)))
      }
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      onChangeText={
        title ? (next) => onChangeText(singleLineTitle(next)) : onChangeText
      }
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      placeholderTextColor={theme.colors.muted}
      ref={ref}
      returnKeyType={returnKeyType ?? (search ? 'search' : undefined)}
      style={
        search
          ? mapSearchInputStyle(theme, clearable)
          : title
            ? mapTitleFieldInputStyle(theme, state)
            : {
                ...mapFieldInputStyle(theme, state, rows),
                ...(trailingAction
                  ? { paddingRight: fieldTrailingActionSize(theme) }
                  : null),
              }
      }
      submitBehavior={title ? 'blurAndSubmit' : inputProps.submitBehavior}
      testID={testID}
      value={value}
    />
  );

  return (
    <LabeledControl
      error={error}
      hideLabel={search}
      hint={hint}
      label={label}
      labelTone={title ? 'eyebrow' : 'default'}
    >
      {search ? (
        <SearchFrame
          clearLabel={clearLabel ?? ''}
          leading={leading}
          onClear={clearable ? () => onChangeText('') : undefined}
          state={state}
          testID={testID}
        >
          {input}
        </SearchFrame>
      ) : trailingAction ? (
        <View>
          {input}
          <Pressable
            accessibilityLabel={trailingAction.label}
            accessibilityRole="button"
            accessibilityState={{
              disabled: disabled || trailingAction.disabled === true,
            }}
            disabled={disabled || trailingAction.disabled === true}
            onPress={trailingAction.onPress}
            style={({ pressed }) =>
              mapFieldTrailingActionStyle(theme, {
                disabled: disabled || trailingAction.disabled === true,
                pressed,
              })
            }
            testID={trailingAction.testID}
          >
            {trailingAction.icon}
          </Pressable>
        </View>
      ) : (
        input
      )}
    </LabeledControl>
  );
}
