import { useMemo, useState } from 'react';
import { useWindowDimensions, View } from 'react-native';

import { gridRows } from '../grid-rows.js';
import {
  GRID_SELECTED_BORDER_WIDTH,
  gridColumnsToFit,
  gridPillPadding,
  gridPillLabelLines,
  longestLabelWord,
} from '../map-grid-pill-style.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { GridPill } from './GridPill.js';

export type SelectGridColumns = 2 | 3 | 4 | 5;

export type SelectGridItem = {
  id: string;
  label: string;
  detail?: string;
  disabled?: boolean;
};

/**
 * Private: answers in rows of equal cells. Rows are built with spacers so
 * a short last row keeps the same cell width as the rows above it. At an
 * accessibility text size it measures itself and drops columns until its
 * longest word fits a pill.
 */
export function SelectGrid({
  accessibilityLabel,
  columns,
  disabled,
  isSelected,
  items,
  onPress,
  role,
  testID,
}: {
  accessibilityLabel: string;
  columns: SelectGridColumns;
  disabled: boolean;
  isSelected: (id: string) => boolean;
  items: readonly SelectGridItem[];
  onPress: (id: string) => void;
  role: 'checkbox' | 'radio';
  testID?: string;
}) {
  const theme = useTheme();
  const { fontScale } = useWindowDimensions();
  const [width, setWidth] = useState(0);
  // A tile (a pill with a detail line) has a title label and more padding.
  const tiles = items.some((item) => item.detail !== undefined);
  const labelSize = theme.typography[tiles ? 'title' : 'label'].fontSize;
  const captionSize = theme.typography.caption.fontSize;
  const longestWordPoints = useMemo(
    () =>
      Math.max(
        longestLabelWord(items.map((item) => item.label)) * labelSize,
        longestLabelWord(items.flatMap((item) => item.detail ?? [])) *
          captionSize,
      ),
    [captionSize, items, labelSize],
  );
  const perRow = gridColumnsToFit({
    columns,
    fontScale,
    gap: theme.space[2],
    inset: gridPillPadding(theme, tiles) + GRID_SELECTED_BORDER_WIDTH,
    longestWordPoints,
    width,
  });
  const labelLines = gridPillLabelLines(fontScale);

  return (
    <View
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={role === 'radio' ? 'radiogroup' : undefined}
      // The grid's width comes from its parent, never from its pills, so
      // fewer columns cannot change it and the measure settles at once.
      onLayout={(event) => setWidth(Math.round(event.nativeEvent.layout.width))}
      style={{ rowGap: theme.space[2] }}
      testID={testID}
    >
      {gridRows(items, perRow).map((row, rowIndex) => (
        <View
          key={`row-${rowIndex}`}
          style={{ columnGap: theme.space[2], flexDirection: 'row' }}
        >
          {row.map((item) => (
            <GridPill
              accessibilityRole={role}
              detail={item.detail}
              disabled={disabled || item.disabled === true}
              key={item.id}
              label={item.label}
              labelLines={labelLines}
              onPress={() => onPress(item.id)}
              selected={isSelected(item.id)}
              testID={testID ? `${testID}-${item.id}` : undefined}
            />
          ))}
          {Array.from({ length: perRow - row.length }, (_, index) => (
            <View key={`spacer-${index}`} style={{ flex: 1 }} />
          ))}
        </View>
      ))}
    </View>
  );
}
