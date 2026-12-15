import { type Theme } from '@scalewing/tokens';
import { type TextStyle } from 'react-native';

import { type ControlFrameState } from './map-control-frame-style.js';

/** The title field's rule: heavy enough to read as the field's edge. */
export const TITLE_FIELD_RULE_WIDTH = 2;

function ruleColor(theme: Theme, state: ControlFrameState): string {
  if (state.invalid) return theme.colors.danger;
  if (state.focused) return theme.colors.accent;
  return theme.colors.border;
}

/**
 * A name typed as a page's headline: no box, the words in `heading` type
 * and weight 700 so a long name wraps like a title, over a rule that turns
 * `accent` while typing and `danger` with an error. Like the outlined
 * field, no fixed `lineHeight` (iOS clips glyphs inside one).
 */
export function mapTitleFieldInputStyle(
  theme: Theme,
  state: ControlFrameState,
): TextStyle {
  const type = theme.typography.heading;
  return {
    borderBottomWidth: TITLE_FIELD_RULE_WIDTH,
    borderColor: ruleColor(theme, state),
    color: theme.colors.text,
    fontSize: type.fontSize,
    fontWeight: '700',
    includeFontPadding: false,
    letterSpacing: type.letterSpacing,
    opacity: state.disabled ? theme.disabledOpacity : 1,
    paddingBottom: theme.space[2],
    paddingHorizontal: 0,
    paddingTop: 0,
    textAlignVertical: 'top',
  };
}

/** A name is one line of words: a pasted line break becomes a space. */
export function singleLineTitle(value: string): string {
  return value.replace(/[\r\n\u2028\u2029]+/gu, ' ');
}
