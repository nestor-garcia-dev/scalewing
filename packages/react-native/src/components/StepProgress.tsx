import { View } from 'react-native';

import {
  mapStepSegmentStyle,
  mapStepSegmentsStyle,
} from '../map-step-page-style.js';
import { useTheme } from '../theme/ThemeProvider.js';

/**
 * Private: a step page's progress as equal segments, the reached ones in
 * the accent. One element named by the consumer's words ("Page 2 of 4")
 * and no numeric value, which a screen reader would read as a percentage.
 */
export function StepProgress({
  label,
  step,
  steps,
  testID,
}: {
  label: string;
  step: number;
  steps: number;
  testID?: string;
}) {
  const theme = useTheme();
  return (
    <View
      accessibilityLabel={label}
      accessibilityRole="progressbar"
      accessible
      style={mapStepSegmentsStyle(theme)}
      testID={testID}
    >
      {Array.from({ length: steps }, (_, index) => (
        <View key={index} style={mapStepSegmentStyle(theme, index < step)} />
      ))}
    </View>
  );
}
