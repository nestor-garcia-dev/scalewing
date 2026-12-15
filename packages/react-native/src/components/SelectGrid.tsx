import { useWindowDimensions, View } from 'react-native';

import { gridRows } from '../grid-rows.js';
import { gridColumnsAt, gridPillLabelLines } from '../map-grid-pill-style.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { GridPill } from './GridPill.js';

export type SelectGridColumns = 2 | 3 | 4 | 5;

export type SelectGridItem = { id: string; label: string; detail?: string };

/**
 * Private: answers in rows of equal cells. Rows are built with spacers so
 * a short last row keeps the same cell width as the rows above it.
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
  const perRow = gridColumnsAt(columns, fontScale);
  const labelLines = gridPillLabelLines(fontScale);

  return (
    <View
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={role === 'radio' ? 'radiogroup' : undefined}
      style={{ rowGap: theme.space[2] }}
      testID={testID}
    >
      {gridRows(items, perRow).map((row) => (
        <View
          key={row.map((item) => item.id).join('|')}
          style={{ columnGap: theme.space[2], flexDirection: 'row' }}
        >
          {row.map((item) => (
            <GridPill
              accessibilityRole={role}
              detail={item.detail}
              disabled={disabled}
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
