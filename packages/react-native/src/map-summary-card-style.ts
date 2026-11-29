import {
  quietOpacity,
  type SemanticColorKey,
  type Theme,
} from '@scalewing/tokens';
import { type ViewStyle } from 'react-native';

import { mapCardViewStyle } from './map-card-style.js';
import { type CrestSide } from './map-crest-style.js';

/**
 * What a summary card's label says about its figure: `accent` for a
 * place to open, `warning` for something that needs the person, `success`
 * for nothing left to do. Each is the theme colour of the same name.
 */
export type SummaryCardTone = Extract<
  SemanticColorKey,
  'accent' | 'success' | 'warning'
>;

/** The most round marks a summary card draws, the last a "+N" when more. */
export const summaryCardCrestLimit = 4;

/** The crests a card draws, and how many more the "+N" mark stands for. */
export type SummaryCardCrestMarks = {
  more: number;
  shown: readonly CrestSide[];
};

/**
 * Up to four crests in order. Past four, the first three and a fourth
 * mark counting the rest, so the row never holds more than four marks.
 */
export function summaryCardCrestMarks(
  crests: readonly CrestSide[],
): SummaryCardCrestMarks {
  if (crests.length <= summaryCardCrestLimit) return { more: 0, shown: crests };
  const shown = crests.slice(0, summaryCardCrestLimit - 1);
  return { more: crests.length - shown.length, shown };
}

/** The card's one accessible name: its label, value, and detail. */
export function summaryCardName(options: {
  detail?: string;
  label: string;
  value?: string;
}): string {
  return [options.label, options.value, options.detail]
    .filter(Boolean)
    .join(', ');
}

/**
 * The filled card's quiet fill and large radius with no hairline, quieted
 * while pressed like an action tile. In a `SummaryGrid` it grows to its
 * cell's height so the cards in a row end level.
 */
export function mapSummaryCardStyle(
  theme: Theme,
  state: { inGrid: boolean; pressed: boolean },
): ViewStyle {
  return {
    ...mapCardViewStyle(theme, 'filled'),
    flexGrow: state.inGrid ? 1 : undefined,
    gap: theme.space[2],
    opacity: state.pressed ? quietOpacity : 1,
    paddingHorizontal: theme.space[4],
    paddingVertical: theme.space[3],
  };
}

/** The top row: the glyph and label in the tone, then the chevron. */
export function mapSummaryCardHeaderStyle(theme: Theme): ViewStyle {
  return { alignItems: 'center', flexDirection: 'row', gap: theme.space[2] };
}

/** The label takes the width the glyph and chevron leave, and wraps. */
export function mapSummaryCardLabelStyle(): ViewStyle {
  return { flex: 1, minWidth: 0 };
}

/** The round marks in a row that wraps on a narrow card. */
export function mapSummaryCardCrestsStyle(theme: Theme): ViewStyle {
  return { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space[1] };
}
