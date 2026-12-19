import {
  type ButtonEdge,
  type ButtonSize,
  type ButtonVariant as SharedButtonVariant,
  type SemanticColorKey,
  type Theme,
  secondaryActionBorder,
  strongActionBorder,
} from '@scalewing/tokens';
import { type TextStyle, type ViewStyle } from 'react-native';

/**
 * The native button variants: the shared ones and `quiet`, a native-only
 * text choice (the web keeps its own superset, `WebButtonVariant`).
 */
export type ButtonVariant = SharedButtonVariant | 'quiet';

/** A pressed quiet button dims to this; it has no fill to darken. */
export const QUIET_PRESSED_OPACITY = 0.6;

export function buttonLabelColor(variant: ButtonVariant): SemanticColorKey {
  switch (variant) {
    case 'primary':
      return 'onPrimary';
    case 'secondary':
      return 'onSecondary';
    case 'tertiary':
      return 'onTertiary';
    case 'ghost':
      return 'accent';
    case 'quiet':
      return 'text';
    case 'danger':
      return 'onDanger';
  }
}

export function mapButtonViewStyle(
  theme: Theme,
  options: {
    disabled: boolean;
    /** `strong` draws a secondary's edge clearly; others have none. */
    edge?: ButtonEdge;
    /** Only a quiet button answers a press itself; others keep their look. */
    pressed?: boolean;
    size: ButtonSize;
    variant: ButtonVariant;
  },
): ViewStyle {
  const control = theme.control[options.size];
  const quietPressed = options.variant === 'quiet' && options.pressed === true;
  const fill = buttonFill(theme, options.variant);

  return {
    alignItems: 'center',
    backgroundColor: fill.backgroundColor,
    borderColor:
      options.edge === 'strong' ? strongActionBorder(theme) : fill.borderColor,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: control.minHeight,
    opacity: options.disabled
      ? theme.disabledOpacity
      : quietPressed
        ? QUIET_PRESSED_OPACITY
        : 1,
    paddingHorizontal: control.paddingInline,
  };
}

export function mapButtonLabelStyle(
  theme: Theme,
  variant: ButtonVariant,
): TextStyle {
  const type = theme.typography.label;

  return {
    color: theme.colors[buttonLabelColor(variant)],
    fontSize: type.fontSize,
    fontWeight: String(type.fontWeight) as TextStyle['fontWeight'],
    letterSpacing: type.letterSpacing,
    lineHeight: type.lineHeight,
  };
}

function buttonFill(
  theme: Theme,
  variant: ButtonVariant,
): {
  backgroundColor: string;
  borderColor: string;
} {
  switch (variant) {
    case 'primary':
      return {
        backgroundColor: theme.colors.primary,
        borderColor: 'transparent',
      };
    case 'secondary':
      return {
        backgroundColor: theme.colors.secondary,
        borderColor: secondaryActionBorder(theme.colors),
      };
    case 'tertiary':
      return {
        backgroundColor: theme.colors.tertiary,
        borderColor: 'transparent',
      };
    case 'ghost':
    case 'quiet':
      return {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
      };
    case 'danger':
      return {
        backgroundColor: theme.colors.danger,
        borderColor: 'transparent',
      };
  }
}
