import { View } from 'react-native';

import {
  mapClearDiscStyle,
  mapClearStrokeStyle,
  type ClearMarkTone,
} from '../map-clear-mark-style.js';
import { useTheme } from '../theme/ThemeProvider.js';

/**
 * Private: an × on a disc, drawn from two strokes (no glyph font). The
 * consumer wraps it in its own pressable target and names it there.
 */
export function ClearMark({ tone }: { tone: ClearMarkTone }) {
  const theme = useTheme();
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={mapClearDiscStyle(theme, tone)}
    >
      <View style={mapClearStrokeStyle(theme, tone, '45deg')} />
      <View style={mapClearStrokeStyle(theme, tone, '-45deg')} />
    </View>
  );
}
