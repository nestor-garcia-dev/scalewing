import {
  PaperPage,
  PaperSheet,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  Text,
} from '@scalewing/react';

const species = [
  'Grey heron',
  'Avocet',
  'Kingfisher',
  'Reed warbler',
  'Bearded tit',
  'Marsh harrier',
  'Little egret',
  'Water rail',
  'Sedge warbler',
  'Common tern',
] as const;

/** Fourteen ringed birds: ten on the first page, four on the second. */
const ringed = Array.from({ length: 14 }, (_, index) => ({
  ring: `GR${String(48_210 + index)}`,
  species: species[index % species.length]!,
  site: index % 2 === 0 ? 'Reed bed' : 'Lagoon',
  wing: `${String(64 + index * 3)} mm`,
}));

const rowsAPage = 10;

const pages = Array.from(
  { length: Math.ceil(ringed.length / rowsAPage) },
  (_, index) => ringed.slice(index * rowsAPage, (index + 1) * rowsAPage),
);

/**
 * A ringing log on Letter pages: the consumer gives each page its rows and
 * writes its number. `printOnly` prints it alone.
 */
export function RingingLogSheet({
  printOnly = false,
}: {
  printOnly?: boolean;
}) {
  return (
    <PaperSheet aria-label="Ringing log" printOnly={printOnly}>
      {pages.map((rows, index) => (
        <PaperPage
          foot="Printed by the ringing group"
          footEnd={`Page ${String(index + 1)} of ${String(pages.length)}`}
          head={
            <Stack gap={1}>
              <Text as="h3" variant="heading">
                Ringing log
              </Text>
              <Text color="muted">North marsh · Sep 12, 2026</Text>
            </Stack>
          }
          key={index}
        >
          <Table aria-label={`Ringed birds, page ${String(index + 1)}`} flush>
            <TableHeader>
              <TableRow>
                <TableCell as="th" width="min">
                  Ring
                </TableCell>
                <TableCell as="th">Species</TableCell>
                <TableCell as="th">Site</TableCell>
                <TableCell as="th" numeric>
                  Wing
                </TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((bird) => (
                <TableRow key={bird.ring}>
                  <TableCell width="min">{bird.ring}</TableCell>
                  <TableCell as="th" scope="row">
                    {bird.species}
                  </TableCell>
                  <TableCell>{bird.site}</TableCell>
                  <TableCell numeric>{bird.wing}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </PaperPage>
      ))}
    </PaperSheet>
  );
}
