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
 * A team's round mark: the consumer's crest, or its initials. Decorative
 * and hidden from assistive technology, so always name the team in words
 * beside it. `MatchCard`, `SummaryCard` and `ItemGrid` draw their own.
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
