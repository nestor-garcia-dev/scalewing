import { Children, isValidElement, type ReactNode } from 'react';
import { useWindowDimensions, View } from 'react-native';

import {
  mapSummaryGridCellStyle,
  mapSummaryGridRowStyle,
  mapSummaryGridStyle,
  summaryGridColumns,
  summaryGridRows,
  type SummaryGridColumns,
} from '../summary-grid-layout.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { SummaryGridCellProvider } from './summary-grid-context.js';

export type SummaryGridProps = {
  /** Names the grid for assistive technology, like a section heading. */
  accessibilityLabel?: string;
  /**
   * `SummaryCard` elements in reading order, as direct children: the grid
   * reads `wide` from each child's props, so a card wrapped in another
   * component does not span the row.
   */
  children: ReactNode;
  testID?: string;
};

type GridCard = { key: string; node: ReactNode; wide: boolean };

/** Each child with its own key, so reordering moves cards, not remounts. */
function gridCards(children: ReactNode): GridCard[] {
  return Children.toArray(children).map((node, index) => ({
    key: isValidElement(node) && node.key !== null ? node.key : String(index),
    node,
    wide: isValidElement<{ wide?: boolean }>(node) && node.props.wide === true,
  }));
}

/** The cards of each row, from the layout's indexes. */
function gridRows(
  cards: readonly GridCard[],
  columns: SummaryGridColumns,
): GridCard[][] {
  return summaryGridRows(
    cards.map((card) => card.wide),
    columns,
  ).map((row) => row.flatMap((index) => cards[index] ?? []));
}

/**
 * Summary cards in two equal columns a standard gap apart, the cards in a
 * row the same height. A `wide` card takes a row of its own. At
 * accessibility text sizes every card takes the full width.
 */
export function SummaryGrid({
  accessibilityLabel,
  children,
  testID,
}: SummaryGridProps) {
  const theme = useTheme();
  const { fontScale } = useWindowDimensions();
  const columns = summaryGridColumns(fontScale);
  const rows = gridRows(gridCards(children), columns);

  return (
    <View
      accessibilityLabel={accessibilityLabel}
      style={mapSummaryGridStyle(theme)}
      testID={testID}
    >
      {rows.map((row) => (
        <View
          key={row.map((card) => card.key).join('|')}
          style={mapSummaryGridRowStyle(theme)}
        >
          {row.map((card) => (
            <View key={card.key} style={mapSummaryGridCellStyle()}>
              <SummaryGridCellProvider value>
                {card.node}
              </SummaryGridCellProvider>
            </View>
          ))}
          {columns === 2 && row.length === 1 && !row[0]?.wide ? (
            <View
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={mapSummaryGridCellStyle()}
            />
          ) : null}
        </View>
      ))}
    </View>
  );
}
