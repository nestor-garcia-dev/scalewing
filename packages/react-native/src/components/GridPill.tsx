import { Pressable, type AccessibilityRole } from 'react-native';

import {
  gridPillDetailColor,
  gridPillLabelColor,
  mapGridPillLabelStyle,
  mapGridPillStyle,
} from '../map-grid-pill-style.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { Text } from './Text.js';

export type GridPillProps = {
  accessibilityRole: Extract<AccessibilityRole, 'checkbox' | 'radio'>;
  detail?: string;
  disabled: boolean;
  label: string;
  /** The label's line cap; none at an accessibility text size. */
  labelLines: number | undefined;
  onPress: () => void;
  selected: boolean;
  testID?: string;
};

/**
 * Private: one answer in a select grid, a pill or (with `detail`) a tile.
 * Shared so MultiSelect can take the same grid later.
 */
export function GridPill({
  accessibilityRole,
  detail,
  disabled,
  label,
  labelLines,
  onPress,
  selected,
  testID,
}: GridPillProps) {
  const theme = useTheme();
  const tile = detail !== undefined;
  const state =
    accessibilityRole === 'checkbox'
      ? { checked: selected, disabled }
      : { disabled, selected };

  return (
    <Pressable
      // A tile is read as its label, then its detail, as the eye reads it.
      accessibilityLabel={tile ? `${label}, ${detail}` : label}
      accessibilityRole={accessibilityRole}
      accessibilityState={state}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) =>
        mapGridPillStyle(theme, { disabled, pressed, selected, tile })
      }
      testID={testID}
    >
      <Text
        color={gridPillLabelColor(selected)}
        numberOfLines={labelLines}
        style={mapGridPillLabelStyle(selected, tile)}
        variant={tile ? 'title' : 'label'}
      >
        {label}
      </Text>
      {tile ? (
        <Text color={gridPillDetailColor(selected)} variant="caption">
          {detail}
        </Text>
      ) : null}
    </Pressable>
  );
}
