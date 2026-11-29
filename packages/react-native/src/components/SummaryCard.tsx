import { type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { type CrestSide } from '../map-crest-style.js';
import { mapListChevronStyle } from '../map-list-style.js';
import {
  mapSummaryCardCrestsStyle,
  mapSummaryCardHeaderStyle,
  mapSummaryCardLabelStyle,
  mapSummaryCardStyle,
  summaryCardCrestMarks,
  summaryCardName,
  type SummaryCardTone,
} from '../map-summary-card-style.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { CrestMark } from './CrestMark.js';
import { useInSummaryGridCell } from './summary-grid-context.js';
import { Text } from './Text.js';

export type { SummaryCardTone };

export type SummaryCardProps = {
  /** Replaces the default name: the label, value, and detail joined. */
  accessibilityLabel?: string;
  /** What pressing does, when the name alone does not say it. */
  accessibilityHint?: string;
  /** Round marks under the value, such as the teams it counts. */
  crests?: readonly CrestSide[];
  /** One muted line at the bottom; it wraps rather than clips. */
  detail?: string;
  /**
   * A consumer glyph before the label (ADR 0008), drawn in
   * `theme.colors[tone]` at spacing step 4. Hidden from assistive technology.
   */
  icon?: ReactNode;
  /** The short title in the top row, such as what the figure counts. */
  label: string;
  onPress: () => void;
  testID?: string;
  /** The label's colour; `accent` by default. */
  tone?: SummaryCardTone;
  /** The large figure or short phrase; omit it for a card that only opens. */
  value?: string;
  /** In a `SummaryGrid`, the card takes both columns of its row. */
  wide?: boolean;
};

function Crests({ crests }: { crests: readonly CrestSide[] }) {
  const theme = useTheme();
  const { more, shown } = summaryCardCrestMarks(crests);
  return (
    <View style={mapSummaryCardCrestsStyle(theme)}>
      {shown.map((crest, index) => (
        <CrestMark
          crest={crest.crest}
          initials={crest.initials}
          key={`${index}-${crest.name}`}
          name={crest.name}
        />
      ))}
      {more > 0 ? <CrestMark initials={`+${more}`} name="" /> : null}
    </View>
  );
}

/**
 * A figure that opens its list, like a card in a health app's summary: a
 * glyph and label in a tone with a chevron, a large value, optional round
 * marks, and a muted detail line. The whole card is one button.
 */
export function SummaryCard({
  accessibilityHint,
  accessibilityLabel,
  crests = [],
  detail,
  icon,
  label,
  onPress,
  testID,
  tone = 'accent',
  value,
}: SummaryCardProps) {
  const theme = useTheme();
  const inGrid = useInSummaryGridCell();

  return (
    <Pressable
      accessibilityHint={accessibilityHint}
      accessibilityLabel={
        accessibilityLabel ?? summaryCardName({ detail, label, value })
      }
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => mapSummaryCardStyle(theme, { inGrid, pressed })}
      testID={testID}
    >
      <View style={mapSummaryCardHeaderStyle(theme)}>
        {icon ? (
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            {icon}
          </View>
        ) : null}
        <Text color={tone} style={mapSummaryCardLabelStyle()} variant="label">
          {label}
        </Text>
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={mapListChevronStyle(theme)}
        />
      </View>
      {value ? <Text variant="heading">{value}</Text> : null}
      {crests.length > 0 ? <Crests crests={crests} /> : null}
      {detail ? (
        <Text color="muted" variant="caption">
          {detail}
        </Text>
      ) : null}
    </Pressable>
  );
}
