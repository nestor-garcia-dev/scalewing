import {
  AppHeader,
  Badge,
  Button,
  Card,
  Dialog,
  Inline,
  PickList,
  type PickListItem,
  Separator,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  Text,
  ThemeProvider,
  WorkstationFrame,
} from '@scalewing/react';
import { useState } from 'react';

import { readPalettePreference } from '../palette-preference.js';
import { readThemePreference } from '../theme-preference.js';
import { workstationWords } from './workstation-words.js';

/**
 * The query that renders this frame alone, for the WorkstationFrame
 * section's windows.
 */
export const workstationFrameQuery = 'frame=workstation';

/** `rows`: how many birds are counted to start. `lang=es`: the long words. */
function readOptions() {
  const search = new URLSearchParams(window.location.search);
  return {
    rows: Number(search.get('rows') ?? 6),
    words: workstationWords[search.get('lang') === 'es' ? 'es' : 'en'],
  };
}

const birds = [
  { id: 'heron', count: 12 },
  { id: 'harrier', count: 2 },
  { id: 'avocet', count: 31 },
  { id: 'bittern', count: 1 },
  { id: 'lapwing', count: 148 },
  { id: 'egret', count: 7 },
] as const;

type Line = { key: number; bird: (typeof birds)[number] };

function startLines(rows: number): Line[] {
  return Array.from({ length: rows }, (_, index) => ({
    key: index,
    bird: birds[index % birds.length]!,
  }));
}

/**
 * A counting station on a reserve, rendered alone (`?frame=workstation`):
 * birds are counted into a list that scrolls on its own over a row of keys,
 * beside the running total and its one action.
 */
export function WorkstationFrameExample() {
  const [{ rows, words }] = useState(readOptions);
  const [lines, setLines] = useState(() => startLines(rows));
  const [currentKey, setCurrentKey] = useState(rows - 1);
  const [finding, setFinding] = useState(false);
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string>();
  const [done, setDone] = useState(false);
  const current = lines.find((line) => line.key === currentKey);
  const total = lines.reduce((sum, line) => sum + line.bird.count, 0);

  const items: PickListItem[] = birds
    .map((bird) => ({
      id: bird.id,
      label: words.birds[bird.id],
      description: words.habitat,
      end: bird.count,
    }))
    .filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

  function add(id: string | undefined) {
    const bird = birds.find((one) => one.id === id);
    if (!bird) return;
    const key = Math.max(-1, ...lines.map((line) => line.key)) + 1;
    setLines([...lines, { key, bird }]);
    setCurrentKey(key);
    setFinding(false);
  }

  const find = () => {
    setQuery('');
    setFinding(true);
  };

  return (
    <ThemeProvider
      canvas="grouped"
      colorScheme={readThemePreference()}
      palette={readPalettePreference()}
    >
      <WorkstationFrame
        header={
          <AppHeader appearance="bar" padding={2} paddingX={4} sticky={false}>
            <Inline gap={3} justify="between">
              <Text variant="label">{words.station}</Text>
              <Badge tone="success">{words.online}</Badge>
            </Inline>
          </AppHeader>
        }
        mainFoot={
          done ? undefined : (
            <Inline gap={2} wrap>
              <Button
                keyHint="F2"
                onPress={find}
                variant="neutral"
                width="full"
              >
                {words.find}
              </Button>
              {words.keys.map((label, index) => (
                <Button
                  disabled={!current}
                  disabledAppearance="neutral"
                  key={label}
                  keyHint={`F${index + 3}`}
                  onPress={() => undefined}
                  variant="neutral"
                  width="full"
                >
                  {label}
                </Button>
              ))}
            </Inline>
          )
        }
        side={
          current && !done ? (
            <Stack gap={1}>
              <Text color="muted" variant="caption">
                {words.last}
              </Text>
              <Text variant="title">{words.birds[current.bird.id]}</Text>
              <Text variant="display">{current.bird.count}</Text>
            </Stack>
          ) : (
            <Text variant="title">{words.report}</Text>
          )
        }
        sideFoot={
          done ? (
            <Button
              keyHint="F7"
              onPress={() => undefined}
              variant="secondary"
              width="full"
            >
              {words.print}
            </Button>
          ) : (
            <Stack gap={4}>
              <Separator />
              <Stack gap={1}>
                <Text color="muted" variant="caption">
                  {words.total}
                </Text>
                <Text variant="figure">{total}</Text>
              </Stack>
              <Button
                disabled={!current}
                disabledAppearance="neutral"
                keyHint="F12"
                onPress={() => setDone(true)}
                width="full"
              >
                {words.finish}
              </Button>
            </Stack>
          )
        }
        sideLabel={words.total}
      >
        {done ? (
          <Stack align="center" gap={4} justify="center">
            <Text color="muted" variant="label">
              {words.total}
            </Text>
            <Text variant="figureLg">{total}</Text>
            <Button
              keyHint="Enter"
              onPress={() => setDone(false)}
              variant="neutral"
            >
              {words.next}
            </Button>
          </Stack>
        ) : current ? (
          <Card padding={0} variant="outlined">
            <Table aria-label={words.list} maxHeight="fill">
              <TableHeader>
                <TableRow>
                  <TableCell as="th" labelVisuallyHidden>
                    {words.bird}
                  </TableCell>
                  <TableCell as="th" labelVisuallyHidden>
                    {words.place}
                  </TableCell>
                  <TableCell as="th" labelVisuallyHidden numeric width="sm">
                    {words.count}
                  </TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lines.map((line) => (
                  <TableRow
                    current={line.key === currentKey}
                    key={line.key}
                    pressable
                  >
                    <TableCell onPress={() => setCurrentKey(line.key)}>
                      {words.birds[line.bird.id]}
                    </TableCell>
                    <TableCell tone="muted">{words.habitat}</TableCell>
                    <TableCell numeric>{line.bird.count}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        ) : (
          <Stack align="center" justify="center">
            <Text variant="heading">{words.empty}</Text>
          </Stack>
        )}
      </WorkstationFrame>
      <Dialog
        footer={
          <>
            <Button
              onPress={() => setFinding(false)}
              size="sm"
              variant="neutral"
            >
              {words.cancel}
            </Button>
            <Button
              disabled={activeId === undefined}
              keyHint="Enter"
              onPress={() => add(activeId)}
              size="sm"
            >
              {words.add}
            </Button>
          </>
        }
        onClose={() => setFinding(false)}
        open={finding}
        placement="top"
        title={words.find}
      >
        {finding ? (
          <PickList
            autoFocus
            countText={(count) => `${count}`}
            emptyText={words.none}
            items={items}
            label={words.search}
            onActiveChange={setActiveId}
            onPick={add}
            onQueryChange={setQuery}
            query={query}
          />
        ) : null}
      </Dialog>
    </ThemeProvider>
  );
}
