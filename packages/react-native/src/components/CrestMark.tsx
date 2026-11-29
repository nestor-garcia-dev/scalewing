import { View } from 'react-native';

import {
  crestInitials,
  mapCrestStyle,
  type CrestSide,
} from '../map-crest-style.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { Text } from './Text.js';

/**
 * A team's round mark: the consumer's crest, or its initials. Decorative:
 * the card that shows it names the team in words.
 */
export function CrestMark({ crest, initials, name }: CrestSide) {
  const theme = useTheme();
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={mapCrestStyle(theme)}
    >
      {crest ?? (
        <Text allowFontScaling={false} variant="label">
          {initials ?? crestInitials(name)}
        </Text>
      )}
    </View>
  );
}
