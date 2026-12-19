import {
  type ButtonEdge,
  buttonEdges,
  type ButtonSize,
} from '@scalewing/tokens';
import { type ReactNode } from 'react';
import { Pressable } from 'react-native';

import {
  buttonLabelColor,
  mapButtonViewStyle,
  type ButtonVariant,
} from '../map-button-style.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { Text } from './Text.js';

export type { ButtonEdge, ButtonSize, ButtonVariant };

export type ButtonProps = {
  children: ReactNode;
  disabled?: boolean;
  /**
   * A `secondary` button's edge: `hairline` (default), or `strong`, 3:1 or
   * more against the screen and any card in every palette, for one that is a
   * screen's main choice, such as a way to sign in. Any other variant has no
   * edge to draw, so `strong` there is a `TypeError`.
   */
  edge?: ButtonEdge;
  onPress: () => void;
  size?: ButtonSize;
  testID?: string;
  /**
   * `quiet` (native only) is the one quiet text choice under a page's
   * solid action: no fill or border, words in the text colour, so it reads
   * as a choice and not as a link (`ghost` draws accent words).
   */
  variant?: ButtonVariant;
};

export function Button({
  children,
  disabled = false,
  edge = 'hairline',
  onPress,
  size = 'md',
  testID,
  variant = 'primary',
}: ButtonProps) {
  const theme = useTheme();
  if (!buttonEdges.includes(edge))
    throw new RangeError(`Unknown Button edge: ${String(edge)}`);
  if (edge === 'strong' && variant !== 'secondary')
    throw new TypeError(`A ${variant} Button has no edge to make strong`);
  const label = typeof children === 'string' ? children : undefined;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) =>
        mapButtonViewStyle(theme, { disabled, edge, pressed, size, variant })
      }
      testID={testID}
    >
      {typeof children === 'string' ? (
        <Text color={buttonLabelColor(variant)} variant="label">
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}
