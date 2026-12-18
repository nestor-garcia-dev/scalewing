import {
  Card,
  CrestMark,
  FloatingAction,
  Inline,
  StepPage,
  Text,
} from '@scalewing/react-native';
import { View } from 'react-native';

/**
 * The page that opens an app (the native example's own animal copy): the
 * larger title, no progress or close, and toned round marks beside names.
 */
export function OpeningPageDemo() {
  return (
    <View style={{ height: 620 }}>
      <StepPage
        action={
          <FloatingAction onPress={() => undefined} size="lg">
            Start my survey
          </FloatingAction>
        }
        testID="opening-page-demo"
        title="Your marsh, counted in a minute."
        titleVariant="opening"
      >
        <Card padding={4} variant="filled">
          <Inline align="center" gap={2}>
            <CrestMark name="Heron" size="sm" tone="blue" />
            <Text variant="label">Heron</Text>
            <CrestMark name="Otter" size="sm" tone="orange" />
            <Text variant="label">Otter</Text>
          </Inline>
        </Card>
      </StepPage>
    </View>
  );
}
