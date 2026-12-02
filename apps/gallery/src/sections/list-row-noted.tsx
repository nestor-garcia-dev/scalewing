import {
  Badge,
  Button,
  Card,
  ListGroup,
  ListRow,
  Stack,
  Text,
} from '@scalewing/react';

const traps = [
  {
    id: 'trap-1',
    title: 'Trap 1',
    detail: 'Just now',
    status: { tone: 'success', words: 'Online' },
    note: undefined,
    quiet: false,
  },
  {
    id: 'trap-3',
    title: 'Trap 3',
    detail: '28 Nov 2026, 3:05 p.m. · 12 photos to send',
    status: { tone: 'danger', words: 'Needs a look' },
    note: 'No news from this trap for over a day. Check its battery and its card.',
    quiet: false,
  },
  {
    id: 'trap-6',
    title: 'Trap 6',
    detail: 'Just now',
    status: { tone: 'success', words: 'Online' },
    note: 'Set aside for review in the last 7 days: 3. Nothing was lost.',
    quiet: true,
  },
] as const;

/**
 * ListRow with a note, a tag and an action in a Card: camera traps, each a
 * status Badge and its own Remove. The top line is an unlined row's however
 * long the detail (the tag beside the title, Remove on that line), the note
 * under it across the row, a muted Text in the last one keeping its colour.
 */
export function ListRowNotedExample({
  onRemove,
}: {
  onRemove: (what: string) => void;
}) {
  return (
    <Card padding={4}>
      <Stack gap={2}>
        <Text as="h3" id="list-group-traps" variant="label">
          Camera traps
        </Text>
        <ListGroup aria-labelledby="list-group-traps" variant="plain">
          {traps.map((trap) => (
            <ListRow
              action={
                <Button
                  aria-label={`Remove ${trap.title}`}
                  onPress={() => onRemove(`Remove ${trap.title}`)}
                  size="sm"
                  variant="neutral"
                >
                  Remove
                </Button>
              }
              detail={trap.detail}
              key={trap.id}
              note={
                trap.note === undefined ? undefined : trap.quiet ? (
                  <Text as="span" color="muted">
                    {trap.note}
                  </Text>
                ) : (
                  trap.note
                )
              }
              tag={
                <Badge appearance="outline" tone={trap.status.tone}>
                  {trap.status.words}
                </Badge>
              }
              title={trap.title}
            />
          ))}
        </ListGroup>
      </Stack>
    </Card>
  );
}
