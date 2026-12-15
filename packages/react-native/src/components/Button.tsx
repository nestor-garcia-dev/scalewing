import { type ButtonSize } from '@scalewing/tokens';
import { type ReactNode } from 'react';
import { Pressable } from 'react-native';

import {
  buttonLabelColor,
  mapButtonViewStyle,
  type ButtonVariant,
} from '../map-button-style.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { Text } from './Text.js';

export type { ButtonSize, ButtonVariant };

export type ButtonProps = {
  children: ReactNode;
  disabled?: boolean;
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
  onPress,
  size = 'md',
  testID,
  variant = 'primary',
}: ButtonProps) {
  const theme = useTheme();
  const label = typeof children === 'string' ? children : undefined;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) =>
        mapButtonViewStyle(theme, { disabled, pressed, size, variant })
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
