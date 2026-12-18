import {
  Button,
  Card,
  Field,
  RadioGroup,
  type RadioGridColumns,
  StepPage,
  Text,
  ThemeProvider,
} from '@scalewing/react';
import { useState } from 'react';

import { readPalettePreference } from '../palette-preference.js';
import { readThemePreference } from '../theme-preference.js';

/** The query that renders this frame alone, for the StepPage section. */
export const stepPageQuery = 'frame=step-page';

const options = (labels: readonly string[]) =>
  labels.map((label) => ({ value: label, label }));

const ages = (word: string) =>
  options(Array.from({ length: 14 }, (_, index) => `${word}${index + 6}`));

/** The same page in two languages; the Spanish one has the longest words. */
const copy = {
  en: {
    title: 'Your survey',
    progress: 'Page 1 of 4',
    close: 'Close',
    back: 'Back',
    name: 'Name',
    where: 'Where',
    who: 'Watchers',
    whoOptions: options([
      'Men',
      'Women',
      'Mixed',
      'Boys',
      'Girls',
      'Youth mixed',
    ]),
    age: 'Age',
    ages: ages('U'),
    note: 'Nine to a hide, two watches of 30 minutes.',
    next: 'Next: your season',
    length: 'How long is the season?',
    lengthTitle: 'Where and when?',
    lengthProgress: 'Page 4 of 4',
    tiles: [
      {
        value: 'twice',
        label: '6 weeks',
        description: 'Every hide twice · ends Jan 31',
      },
      {
        value: 'once',
        label: '3 weeks',
        description: 'Every hide once · ends Jan 10',
      },
    ],
    days: 'Day',
    dayOptions: options([
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
      'Weeknights',
      'Weekend',
    ]),
    count: 'Groups',
    add: 'Add a hide',
  },
  es: {
    title: 'Tu censo',
    progress: 'Página 1 de 4',
    close: 'Cerrar',
    back: 'Atrás',
    name: 'Nombre',
    where: 'Lugar',
    who: 'Participantes',
    whoOptions: options([
      'Hombres',
      'Mujeres',
      'Mixto',
      'Niños',
      'Niñas',
      'Mixto menores',
    ]),
    age: 'Edad',
    ages: ages('Sub-'),
    note: 'Nueve por puesto, dos turnos de 30 minutos.',
    next: 'Sigue: tu temporada',
    length: '¿Cuánto dura la temporada?',
    lengthTitle: '¿Dónde y cuándo?',
    lengthProgress: 'Página 4 de 4',
    tiles: [
      {
        value: 'twice',
        label: '6 semanas',
        description: 'Cada puesto dos veces · termina el 31 ene',
      },
      {
        value: 'once',
        label: '3 semanas',
        description: 'Cada puesto una vez · termina el 10 ene',
      },
    ],
    days: 'Día',
    dayOptions: options([
      'Lunes',
      'Martes',
      'Miércoles',
      'Jueves',
      'Viernes',
      'Sábado',
      'Domingo',
      'Entre semana',
      'Fin de semana',
    ]),
    count: 'Grupos',
    add: 'Agregar un puesto',
  },
} as const;

const nothing = () => undefined;

function Pills({
  columns,
  initial = '',
  legend,
  options: choices,
}: {
  columns: RadioGridColumns;
  initial?: string;
  legend: string;
  options: readonly { value: string; label: string; description?: string }[];
}) {
  const [value, setValue] = useState(initial);
  return (
    <RadioGroup
      columns={columns}
      legend={legend}
      onChange={setValue}
      options={choices}
      value={value}
      variant="grid"
    />
  );
}

/**
 * Two pages of a stepped task, rendered alone (`?frame=step-page`): the
 * first, with a name, a place and twenty answers, fits a 1366 x 680
 * window; `page=4` is longer than a phone and scrolls under its foot.
 * `lang=es` draws the longest words, `density=compact` a desk tool's.
 */
export function StepPageExample() {
  const query = new URLSearchParams(window.location.search);
  const lang = query.get('lang') === 'es' ? 'es' : 'en';
  const words = copy[lang];
  const last = query.get('page') === '4';
  const [name, setName] = useState('Harbor Sunday Survey');
  const next = (
    <Button onPress={nothing} size="lg">
      {words.next}
    </Button>
  );
  return (
    <ThemeProvider
      colorScheme={readThemePreference()}
      density={query.get('density') === 'compact' ? 'compact' : undefined}
      palette={readPalettePreference()}
    >
      <div lang={lang}>
        {last ? (
          <StepPage
            action={next}
            back={{ label: words.back, onPress: nothing }}
            close={{ label: words.close, onPress: nothing }}
            progress={{ step: 4, steps: 4, label: words.lengthProgress }}
            quietAction={
              <Button onPress={nothing} variant="quiet">
                {words.add}
              </Button>
            }
            title={words.lengthTitle}
          >
            <Pills
              columns={5}
              initial="1"
              legend={words.count}
              options={options(['1', '2', '3', '4', '5'])}
            />
            <Pills columns={3} legend={words.days} options={words.dayOptions} />
            <Pills
              columns={2}
              initial="once"
              legend={words.length}
              options={words.tiles}
            />
            <Field label={words.where}>
              <input defaultValue="Heron Marsh" />
            </Field>
          </StepPage>
        ) : (
          <StepPage
            action={next}
            close={{ label: words.close, onPress: nothing }}
            progress={{ step: 1, steps: 4, label: words.progress }}
            title={words.title}
          >
            <Field label={words.name} variant="title">
              <input
                onChange={(event) => setName(event.target.value)}
                value={name}
              />
            </Field>
            <Field label={words.where}>
              <input defaultValue="Athens, GA" />
            </Field>
            <Pills
              columns={3}
              initial={words.whoOptions[3]!.value}
              legend={words.who}
              options={words.whoOptions}
            />
            <Pills
              columns={7}
              initial={words.ages[6]!.value}
              legend={words.age}
              options={words.ages}
            />
            <Card padding={2}>
              <Text color="muted" variant="bodySm">
                {words.note}
              </Text>
            </Card>
          </StepPage>
        )}
      </div>
    </ThemeProvider>
  );
}
