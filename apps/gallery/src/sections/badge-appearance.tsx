import {
  Badge,
  Card,
  Inline,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  Text,
  badgeTones,
} from '@scalewing/react';

import { Section } from '../layout/Section.js';

const roosts = [
  { site: 'Marsh hide', status: 'Counted', tone: 'success', fresh: false },
  { site: 'Reed bed', status: 'Late', tone: 'warning', fresh: true },
  { site: 'Estuary', status: 'Missed', tone: 'danger', fresh: false },
] as const;

export function BadgeAppearanceSection() {
  return (
    <Section
      id="badge-appearance"
      purpose="appearance dot is a quiet status: a dot in the tone before words in the text colour, with no edge, fill, padding or least height, for a state beside a card's title or in a table's status column. appearance soft is the tone's tint with its words in the tone's ink and no edge, a filled marker after a row's name; in a table or beside words use size sm, which has no least height, so the row is as tall as its neighbours. A badge never wraps its words. Forced colours draw the dot and the soft edge in CanvasText; the words always say the state."
      title="Badge appearance"
      usage={`<Text variant="title">Roost survey <Badge appearance="dot" tone="success">Counted</Badge></Text>
<TableCell>Reed bed <Badge appearance="soft" size="sm" tone="accent">New</Badge></TableCell>`}
    >
      <Stack gap={4}>
        <Inline gap={4} wrap>
          {badgeTones.map((tone) => (
            <Badge appearance="dot" key={tone} tone={tone}>
              {tone}
            </Badge>
          ))}
        </Inline>
        <Inline gap={2} wrap>
          {badgeTones.map((tone) => (
            <Badge appearance="soft" key={tone} size="sm" tone={tone}>
              {tone}
            </Badge>
          ))}
        </Inline>
        <Card padding={5}>
          <Stack gap={3}>
            <Inline align="center" gap={3}>
              <Text as="h3" variant="title">
                Roost survey
              </Text>
              <Badge appearance="dot" tone="success">
                Counted
              </Badge>
            </Inline>
            <Table aria-label="Roost survey sites" density="compact" flush>
              <TableHeader>
                <TableRow>
                  <TableCell as="th">Site</TableCell>
                  <TableCell as="th">Status</TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roosts.map((roost) => (
                  <TableRow key={roost.site}>
                    <TableCell>
                      <Inline align="center" gap={2}>
                        <span>{roost.site}</span>
                        {roost.fresh ? (
                          <Badge appearance="soft" size="sm" tone="accent">
                            New
                          </Badge>
                        ) : null}
                      </Inline>
                    </TableCell>
                    <TableCell>
                      <Badge appearance="dot" size="sm" tone={roost.tone}>
                        {roost.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Stack>
        </Card>
      </Stack>
    </Section>
  );
}
