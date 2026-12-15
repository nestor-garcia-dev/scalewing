import { Modal, Pressable, ScrollView, View } from 'react-native';

import {
  mapActionSheetChoicesPanelStyle,
  mapActionSheetChoicesScrollStyle,
  mapActionSheetDismissStyle,
  mapActionSheetHeaderStyle,
  mapActionSheetPanelStyle,
  mapActionSheetRowLabelStyle,
  mapActionSheetRowStyle,
  mapActionSheetScrimStyle,
  mapActionSheetStyle,
} from '../map-action-sheet-style.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { useReduceMotion } from '../use-reduce-motion.js';
import { Text } from './Text.js';

export type ActionSheetOption = {
  label: string;
  /** In the danger colour, for a choice that removes or loses something. */
  destructive?: boolean;
};

export type ActionSheetProps = {
  visible: boolean;
  title: string;
  message?: string;
  options: readonly ActionSheetOption[];
  cancelLabel: string;
  /** The chosen option's index; the consumer closes the sheet. */
  onSelect: (index: number) => void;
  /** Cancel, Back, or a tap on the dimmed page. */
  onCancel: () => void;
  /** The consumer's bottom safe-area inset; Scalewing adds no dependency. */
  bottomInset?: number;
  /** The consumer's top safe-area inset, which a tall sheet stays below. */
  topInset?: number;
  /** Each row is `<testID>-<index>`, Cancel `<testID>-cancel`. */
  testID?: string;
};

function Row({
  cancel = false,
  destructive = false,
  label,
  last,
  onPress,
  testID,
}: {
  cancel?: boolean;
  destructive?: boolean;
  label: string;
  last: boolean;
  onPress: () => void;
  testID: string | undefined;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => mapActionSheetRowStyle(theme, { last, pressed })}
      testID={testID}
    >
      <Text
        style={mapActionSheetRowLabelStyle(theme, { cancel, destructive })}
        variant="body"
      >
        {label}
      </Text>
    </Pressable>
  );
}

/**
 * A list of choices that rises from the bottom over a dimmed page, with
 * Cancel apart below them: the platform action sheet for a screen that
 * has more than an alert's three buttons (Android draws no action sheet of
 * its own; iOS consumers keep `ActionSheetIOS`). A modal window, so it
 * covers sheets and modal routes too and screen readers stay inside it;
 * Back and a tap on the dimmed page cancel. It slides, or fades under
 * Reduce Motion (Android's Remove animations); keep it mounted with
 * `visible={false}` so the first open already knows that setting. When
 * the choices outgrow the window (an accessibility text size), they scroll
 * under their title and Cancel stays in place. VoiceOver starts on the
 * title; TalkBack keeps its focus where it was until the person moves.
 */
export function ActionSheet({
  bottomInset = 0,
  cancelLabel,
  message,
  onCancel,
  onSelect,
  options,
  testID,
  title,
  topInset = 0,
  visible,
}: ActionSheetProps) {
  const theme = useTheme();
  const reduceMotion = useReduceMotion();

  return (
    <Modal
      animationType={reduceMotion ? 'fade' : 'slide'}
      navigationBarTranslucent
      onRequestClose={onCancel}
      statusBarTranslucent
      transparent
      visible={visible}
    >
      <View style={mapActionSheetScrimStyle(theme)}>
        <Pressable
          accessible={false}
          importantForAccessibility="no"
          onPress={onCancel}
          style={mapActionSheetDismissStyle(theme, topInset)}
          testID={testID ? `${testID}-scrim` : undefined}
        />
        <View
          accessibilityViewIsModal
          style={mapActionSheetStyle(theme, bottomInset)}
          testID={testID}
        >
          <View style={mapActionSheetChoicesPanelStyle(theme)}>
            <ScrollView
              alwaysBounceVertical={false}
              style={mapActionSheetChoicesScrollStyle()}
              testID={testID ? `${testID}-choices` : undefined}
            >
              <View style={mapActionSheetHeaderStyle(theme)}>
                <Text accessibilityRole="header" color="muted" variant="label">
                  {title}
                </Text>
                {message ? (
                  <Text color="muted" variant="caption">
                    {message}
                  </Text>
                ) : null}
              </View>
              {options.map((option, index) => (
                <Row
                  destructive={option.destructive}
                  key={`${index}-${option.label}`}
                  label={option.label}
                  last={index === options.length - 1}
                  onPress={() => onSelect(index)}
                  testID={testID ? `${testID}-${index}` : undefined}
                />
              ))}
            </ScrollView>
          </View>
          <View style={mapActionSheetPanelStyle(theme)}>
            <Row
              cancel
              label={cancelLabel}
              last
              onPress={onCancel}
              testID={testID ? `${testID}-cancel` : undefined}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}
