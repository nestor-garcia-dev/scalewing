import { type CategoricalColor } from '@scalewing/tokens';
import {
  Pressable,
  useWindowDimensions,
  View,
  type AccessibilityActionEvent,
} from 'react-native';
import { memo } from 'react';

import { gridRows } from '../grid-rows.js';
import {
  itemCellLabelLines,
  itemGridColumnsAt,
  mapItemCellLabelStyle,
  mapItemCellStyle,
  mapItemGridRowStyle,
  mapItemGridSpacerStyle,
  mapItemGridStyle,
} from '../map-item-grid-style.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { CrestMark } from './CrestMark.js';
import { Text } from './Text.js';

/** One more thing a cell can do without its press, for assistive tech. */
export type ItemGridAction = { name: string; label: string };

export type ItemGridItem = {
  id: string;
  label: string;
  /**
   * What the cell is read as, when the label alone is not enough, such as
   * "Tigres, Division 1". Defaults to the label.
   */
  accessibilityLabel?: string;
  /** A round mark before the label: its letters and a categorical tone. */
  mark?: { initials: string; tone?: CategoricalColor };
};

export type ItemGridProps = {
  items: readonly ItemGridItem[];
  /** The cell's press, which opens what it stands for (an action sheet). */
  onPress: (id: string) => void;
  /**
   * The same choices as named accessibility actions on every cell. It runs
   * on each cell's render, so keep it pure and cheap. Keep it and the
   * handlers stable (`useCallback`) so unchanged cells skip their render;
   * `items` may be rebuilt freely, since cells compare what they show.
   */
  actions?: (id: string) => readonly ItemGridAction[];
  onAction?: (id: string, action: string) => void;
  /** Each cell is `<testID>-<id>`. */
  testID?: string;
};

type CellProps = {
  actions: ((id: string) => readonly ItemGridAction[]) | undefined;
  item: ItemGridItem;
  labelLines: number | undefined;
  onAction: ((id: string, action: string) => void) | undefined;
  onPress: (id: string) => void;
  testID: string | undefined;
};

/** Whether a cell would draw and behave the same, item by item content. */
function sameCell(previous: CellProps, next: CellProps): boolean {
  return (
    previous.actions === next.actions &&
    previous.labelLines === next.labelLines &&
    previous.onAction === next.onAction &&
    previous.onPress === next.onPress &&
    previous.testID === next.testID &&
    sameItem(previous.item, next.item)
  );
}

function sameItem(previous: ItemGridItem, next: ItemGridItem): boolean {
  return (
    previous.id === next.id &&
    previous.label === next.label &&
    previous.accessibilityLabel === next.accessibilityLabel &&
    previous.mark?.initials === next.mark?.initials &&
    previous.mark?.tone === next.mark?.tone
  );
}

const ItemCell = memo(function ItemCell({
  actions,
  item,
  labelLines,
  onAction,
  onPress,
  testID,
}: CellProps) {
  const theme = useTheme();
  const named = actions?.(item.id);
  return (
    <Pressable
      accessibilityActions={named ? [...named] : undefined}
      accessibilityLabel={item.accessibilityLabel ?? item.label}
      accessibilityRole="button"
      onAccessibilityAction={
        onAction
          ? (event: AccessibilityActionEvent) =>
              onAction(item.id, event.nativeEvent.actionName)
          : undefined
      }
      onPress={() => onPress(item.id)}
      style={({ pressed }) => mapItemCellStyle(theme, pressed)}
      testID={testID}
    >
      {item.mark ? (
        <CrestMark
          initials={item.mark.initials}
          name={item.label}
          size="sm"
          tone={item.mark.tone}
        />
      ) : null}
      <Text
        numberOfLines={labelLines}
        style={mapItemCellLabelStyle()}
        variant="label"
      >
        {item.label}
      </Text>
    </Pressable>
  );
}, sameCell);

/**
 * Things to open, as cells two to a row (one at an accessibility text
 * size): a round mark and a name on a quiet fill, each a button. For a
 * list the person edits, such as a new season's teams: a press opens the
 * choices (the consumer's action sheet), and the same choices are named
 * accessibility actions. Cells are memoised by what they show, so a long
 * list re-renders only what changed.
 */
export function ItemGrid({
  actions,
  items,
  onAction,
  onPress,
  testID,
}: ItemGridProps) {
  const theme = useTheme();
  const { fontScale } = useWindowDimensions();
  const perRow = itemGridColumnsAt(fontScale);
  const labelLines = itemCellLabelLines(fontScale);

  return (
    <View style={mapItemGridStyle(theme)} testID={testID}>
      {gridRows(items, perRow).map((row, rowIndex) => (
        // Rows are keyed by place: a reflow (a new text size) keeps them,
        // and the cells inside are keyed by id.
        <View key={`row-${rowIndex}`} style={mapItemGridRowStyle(theme)}>
          {row.map((item) => (
            <ItemCell
              actions={actions}
              item={item}
              key={item.id}
              labelLines={labelLines}
              onAction={onAction}
              onPress={onPress}
              testID={testID ? `${testID}-${item.id}` : undefined}
            />
          ))}
          {Array.from({ length: perRow - row.length }, (_, index) => (
            <View key={`spacer-${index}`} style={mapItemGridSpacerStyle()} />
          ))}
        </View>
      ))}
    </View>
  );
}
