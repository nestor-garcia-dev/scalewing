import { View } from 'react-native';

import { type CategoricalColor } from '@scalewing/tokens';

import {
  crestInitials,
  mapCrestInitialsStyle,
  mapCrestStyle,
  type CrestMarkSize,
  type CrestSide,
} from '../map-crest-style.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { Text } from './Text.js';

export type CrestMarkProps = CrestSide & {
  size?: CrestMarkSize;
  /** A categorical fill that tells a list's teams apart; grey without. */
  tone?: CategoricalColor;
};

/**
 * Private: a team's round mark, the consumer's crest or its initials.
 * Decorative: the card or cell that shows it names the team in words.
 */
export function CrestMark({
  crest,
  initials,
  name,
  size = 'md',
  tone,
}: CrestMarkProps) {
  const theme = useTheme();
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={mapCrestStyle(theme, { size, tone })}
    >
      {crest ?? (
        // The letters stay inside a fixed circle rather than scale: the mark
        // is decorative, and the name beside it scales.
        <Text
          allowFontScaling={false}
          style={mapCrestInitialsStyle(theme, tone)}
          variant={size === 'sm' ? 'caption' : 'label'}
        >
          {initials ?? crestInitials(name)}
        </Text>
      )}
    </View>
  );
}
