import {
  Button,
  Field,
  FloatingAction,
  MultiSelect,
  SingleSelect,
  StepPage,
  Text,
} from '@scalewing/react-native';
import { useState } from 'react';
import { View } from 'react-native';

const habitats = [
  { id: 'forest', label: 'Forest' },
  { id: 'river', label: 'River' },
  { id: 'meadow', label: 'Meadow' },
  { id: 'desert', label: 'Desert' },
  { id: 'reef', label: 'Reef' },
  { id: 'tundra', label: 'Tundra' },
  { id: 'marsh', label: 'Marsh' },
];

const days = [
  { id: 'fri', label: 'Friday' },
  { id: 'sat', label: 'Saturday' },
  { id: 'sun', label: 'Sunday' },
];

const stays = [
  { detail: 'Two visits each · ends Mar 14', id: 'long', label: '10 weeks' },
  { detail: 'One visit each · ends Feb 7', id: 'short', label: '5 weeks' },
];

/**
 * A step page (the native example's own animal copy): an eyebrow-labelled
 * title field, a grid with a short last row, one with several answers,
 * two-line tiles, the large action and the quiet choice. The field is here
 * so the keyboard case is checked by hand.
 */
export function StepPageDemo() {
  const [name, setName] = useState('Riverbank Otter Survey');
  const [habitat, setHabitat] = useState('river');
  const [surveyDays, setSurveyDays] = useState(['sat', 'sun']);
  const [stay, setStay] = useState('long');

  return (
    <View style={{ height: 760 }}>
      <StepPage
        action={
          <FloatingAction
            onPress={() => undefined}
            size="lg"
            trailing={
              <Text color="onPrimary" variant="actionLg">
                →
              </Text>
            }
          >
            Next: where and when
          </FloatingAction>
        }
        back={{ label: 'Previous page', onPress: () => undefined }}
        close={{ label: 'Close', onPress: () => undefined }}
        progress={{ label: 'Page 2 of 4', step: 2, steps: 4 }}
        quietAction={
          <Button onPress={() => undefined} variant="quiet">
            Count later
          </Button>
        }
        testID="step-page-demo"
        title="Your survey"
      >
        <Field
          label="Name"
          onChangeText={setName}
          value={name}
          variant="title"
        />
        <SingleSelect
          items={habitats}
          label="Habitat"
          onChange={setHabitat}
          value={habitat}
          variant="grid"
        />
        <MultiSelect
          items={days}
          label="Survey days"
          onChange={setSurveyDays}
          value={surveyDays}
          variant="grid"
        />
        <SingleSelect
          columns={2}
          items={stays}
          label="How long"
          onChange={setStay}
          value={stay}
          variant="grid"
        />
      </StepPage>
    </View>
  );
}
