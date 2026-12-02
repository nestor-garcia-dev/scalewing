/** One row's box inside a bounded list's region, from the region's content top. */
export type ListRowBox = { top: number; bottom: number };

/** Rows starting within this many pixels of each other are one row of tiles. */
const sameRowSlack = 1;

/**
 * The bottoms of a list's rows, in order: items whose tops are within a
 * pixel of each other share a row (tiles side by side), and the row ends
 * at its lowest item.
 */
export function listRowBottoms(items: readonly ListRowBox[]): number[] {
  const rows: ListRowBox[] = [];
  for (const item of [...items].sort((a, b) => a.top - b.top)) {
    const last = rows.at(-1);
    if (last && item.top - last.top <= sameRowSlack)
      last.bottom = Math.max(last.bottom, item.bottom);
    else rows.push({ ...item });
  }
  return rows.map((row) => row.bottom);
}

/**
 * The height a `rows: 'fit'` region takes for `room` pixels: null when
 * every row fits (no bound, no scroll), else the bottom of the last whole
 * row that fits, never less than the first row, so no part of a row
 * shows under the last whole one. The room is floored to a whole pixel
 * and the bottom kept as measured (not rounded up), so the height never
 * exceeds the room and the page never gains a pixel of scroll.
 */
export function listFitHeight(
  items: readonly ListRowBox[],
  room: number,
): number | null {
  const bottoms = listRowBottoms(items);
  const last = bottoms.at(-1);
  const limit = Math.floor(room);
  if (last === undefined || last <= limit) return null;
  const fitting = bottoms.filter((bottom) => bottom <= limit);
  return fitting.at(-1) ?? bottoms[0] ?? last;
}
