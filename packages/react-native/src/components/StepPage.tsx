import { type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
  type LayoutChangeEvent,
} from 'react-native';

import {
  mapStepFillStyle,
  mapStepBodyStyle,
  mapStepBottomBandStyle,
  mapStepCloseStyle,
  mapStepPageStyle,
  mapStepProgressRowStyle,
  mapStepQuietSlotStyle,
  mapStepTopBandStyle,
  STEP_TITLE_MAX_FONT_SCALE,
  type StepInsets,
} from '../map-step-page-style.js';
import { isAccessibilityTextScale } from '../text-scale.js';
import { useTheme } from '../theme/ThemeProvider.js';
import { useKeyboardShown } from '../use-keyboard-shown.js';
import { ClearMark } from './ClearMark.js';
import { StepProgress } from './StepProgress.js';
import { Text } from './Text.js';

export type StepPageProgress = {
  /** 1-based: the page the person is on. */
  step: number;
  steps: number;
  /** The consumer's words, such as "Page 2 of 4". */
  label: string;
};

export type StepPageControl = { label: string; onPress: () => void };

export type StepPageProps = {
  /** The page's one solid action, usually a `FloatingAction size="lg"`. */
  action?: ReactNode;
  /**
   * Going back one page without a gesture: the escape gesture and an
   * accessibility action on the title, named by `label`.
   */
  back?: StepPageControl;
  children: ReactNode;
  /** The close mark at the progress row's end, named by `label`. */
  close?: StepPageControl;
  /** A line between the progress row and the title. */
  header?: ReactNode;
  /** The consumer's safe-area insets; Scalewing adds no dependency. */
  insets?: StepInsets;
  /** Reports the top band's height, such as to bound a dismiss gesture. */
  onTopBandLayout?: (height: number) => void;
  /** Omitted on a page outside the counted steps (a welcome, a reveal). */
  progress?: StepPageProgress;
  /**
   * The one quiet choice under the action, usually a `Button
   * variant="quiet"`. At an accessibility text size it scrolls with the
   * page so the pinned band stays one action tall.
   */
  quietAction?: ReactNode;
  /** `<testID>-close`, `<testID>-progress` and `<testID>-body` follow it. */
  testID?: string;
  title: string;
  /** `opening` for the one page that opens an app; `headline` otherwise. */
  titleVariant?: 'headline' | 'opening';
};

const noInsets: StepInsets = { bottom: 0, top: 0 };

/**
 * One full-screen page of a stepped task: a progress row with a close mark,
 * a headline, the page's questions in a body that scrolls only when it must
 * (large text, a small phone, the keyboard), and the action pinned in thumb
 * reach. The consumer's navigation moves between pages; the page only
 * presents one.
 */
export function StepPage({
  action,
  back,
  children,
  close,
  header,
  insets = noInsets,
  onTopBandLayout,
  progress,
  quietAction,
  testID,
  title,
  titleVariant = 'headline',
}: StepPageProps) {
  const theme = useTheme();
  const { fontScale } = useWindowDimensions();
  const quietScrolls = isAccessibilityTextScale(fontScale);
  const keyboardShown = useKeyboardShown();
  const escape = back?.onPress ?? close?.onPress;

  return (
    <KeyboardAvoidingView
      // Android resizes its window for the keyboard; iOS needs the padding.
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      onAccessibilityEscape={escape}
      style={mapStepPageStyle(theme)}
      testID={testID}
    >
      <View
        onLayout={(event: LayoutChangeEvent) =>
          onTopBandLayout?.(event.nativeEvent.layout.height)
        }
        style={mapStepTopBandStyle(theme, insets)}
      >
        {progress || close ? (
          <View style={mapStepProgressRowStyle(theme)}>
            {progress ? (
              <StepProgress
                label={progress.label}
                step={progress.step}
                steps={progress.steps}
                testID={testID ? `${testID}-progress` : undefined}
              />
            ) : (
              <View style={mapStepFillStyle()} />
            )}
            {close ? (
              <Pressable
                accessibilityLabel={close.label}
                accessibilityRole="button"
                onPress={close.onPress}
                style={({ pressed }) => mapStepCloseStyle(theme, pressed)}
                testID={testID ? `${testID}-close` : undefined}
              >
                <ClearMark tone="close" />
              </Pressable>
            ) : null}
          </View>
        ) : null}
        {header}
        <Text
          accessibilityActions={
            back ? [{ label: back.label, name: 'back' }] : undefined
          }
          accessibilityRole="header"
          maxFontSizeMultiplier={STEP_TITLE_MAX_FONT_SCALE}
          onAccessibilityAction={
            back
              ? (event) => {
                  if (event.nativeEvent.actionName === 'back') back.onPress();
                }
              : undefined
          }
          variant={titleVariant}
        >
          {title}
        </Text>
      </View>
      <ScrollView
        alwaysBounceVertical={false}
        contentContainerStyle={mapStepBodyStyle(theme)}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        style={mapStepFillStyle()}
        testID={testID ? `${testID}-body` : undefined}
      >
        {children}
        {quietAction && quietScrolls ? (
          <View style={mapStepQuietSlotStyle(theme)}>{quietAction}</View>
        ) : null}
      </ScrollView>
      {action || (quietAction && !quietScrolls) ? (
        <View style={mapStepBottomBandStyle(theme, insets, keyboardShown)}>
          {action}
          {quietAction && !quietScrolls ? (
            <View style={mapStepQuietSlotStyle(theme)}>{quietAction}</View>
          ) : null}
        </View>
      ) : null}
    </KeyboardAvoidingView>
  );
}
