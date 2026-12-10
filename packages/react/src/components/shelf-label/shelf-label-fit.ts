import { shelfLabelPartClass } from '../../css/css-shelf-label.js';

/*
 * How a shelf label gives way when its fields are more than its paper
 * holds: by whole lines, never by cutting a line. The price and the bars
 * (the foot) never give way, and the name keeps every line its size
 * allows. The rest go in this order, the first first:
 *
 * 1. the department and the day become one line ("Bird food · Dec 8");
 * 2. the day alone stays (the department alone when there is no day);
 * 3. neither stays;
 * 4. the item's size under the name;
 * 5. the box's tag over the name;
 * 6. the second small line;
 * 7. the first small line.
 *
 * `ShelfLabel` measures itself after each layout and takes the next step
 * while it overflows (`labelOverflows`); then it gives back, most
 * important first, each step it took before the one that made it fit,
 * keeping any that still fits, so a line that did not help is not lost
 * (`nextFit`). A step its fields have nothing for is skipped. Pure, so
 * the order is tested without a browser.
 */

/** A step a label takes to give way, in the order it takes them. */
export const shelfLabelGiveWay = [
  'meta-one-line',
  'meta-one',
  'meta-none',
  'detail',
  'box',
  'second-line',
  'first-line',
] as const;
export type ShelfLabelGiveWay = (typeof shelfLabelGiveWay)[number];

/** The fields a label's give-way reads. */
export type FitFields = {
  detail?: string;
  box?: string;
  lines?: readonly string[];
  department?: string;
  date?: string;
};

/** The parts a label draws once it has given way so far. */
export type LabelFit = {
  /** The department and the day: as given, joined on one line, one of them, or none. */
  meta: readonly string[];
  /** Whether the meta is joined on one line. */
  metaJoined: boolean;
  detail: boolean;
  box: boolean;
  lines: readonly string[];
};

/** The separator of the department and the day on one line. */
export const metaJoiner = ' · ';

/** The steps these fields have something for, in order. */
export function giveWaySteps(fields: FitFields): ShelfLabelGiveWay[] {
  const meta = [fields.department, fields.date].filter(
    (part) => part !== undefined,
  );
  const lines = fields.lines?.length ?? 0;
  const applies: Record<ShelfLabelGiveWay, boolean> = {
    'meta-one-line': meta.length === 2,
    'meta-one': meta.length === 2,
    'meta-none': meta.length > 0,
    detail: fields.detail !== undefined,
    box: fields.box !== undefined,
    'second-line': lines > 1,
    'first-line': lines > 0,
  };
  return shelfLabelGiveWay.filter((step) => applies[step]);
}

/**
 * The parts a label draws with the steps taken: `taken` is a flag for each
 * of `giveWaySteps(fields)`, or a count of the first ones.
 */
export function labelFit(
  fields: FitFields,
  taken: number | readonly boolean[],
): LabelFit {
  const steps = giveWaySteps(fields);
  const done = new Set(
    steps.filter((_, index) =>
      typeof taken === 'number' ? index < taken : taken[index],
    ),
  );
  const both = [fields.department, fields.date].filter(
    (part): part is string => part !== undefined,
  );
  let meta: readonly string[] = both;
  if (done.has('meta-one')) meta = [fields.date ?? fields.department!];
  if (done.has('meta-none')) meta = [];
  const lines = fields.lines ?? [];
  return {
    meta,
    metaJoined: done.has('meta-one-line') && !done.has('meta-one'),
    detail: fields.detail !== undefined && !done.has('detail'),
    box: fields.box !== undefined && !done.has('box'),
    lines: done.has('first-line')
      ? []
      : done.has('second-line')
        ? lines.slice(0, 1)
        : lines,
  };
}

/**
 * Where a label is in finding its fit: taking steps in order while it
 * overflows (`drop`), then giving back, most important first, each step
 * taken before the one that made it fit, keeping any that still fits
 * (`restore`, `trying` the one given back), and `done`.
 */
export type FitState = {
  taken: readonly boolean[];
  phase: 'drop' | 'restore' | 'done';
  trying: number;
};

export function startFit(steps: number): FitState {
  return {
    taken: Array.from({ length: steps }, () => false),
    phase: steps === 0 ? 'done' : 'drop',
    trying: -1,
  };
}

/** The taken step before `index`, or -1. */
function takenBefore(taken: readonly boolean[], index: number): number {
  for (let at = index - 1; at >= 0; at -= 1) if (taken[at]) return at;
  return -1;
}

/** Gives back the taken step before `index`, to try it, or ends. */
function tryBefore(taken: boolean[], index: number): FitState {
  const next = takenBefore(taken, index);
  if (next < 0) return { taken, phase: 'done', trying: -1 };
  taken[next] = false;
  return { taken, phase: 'restore', trying: next };
}

/**
 * The next state after a measure (whether the label overflows), or null
 * when there is nothing more to do. Dropping, an overflow takes the next
 * step (done when none is left) and a fit starts giving back the steps
 * before the last one taken. Giving back, an overflow takes the tried step
 * again; either way the next one before it is tried.
 */
export function nextFit(state: FitState, overflows: boolean): FitState | null {
  const taken = [...state.taken];
  if (state.phase === 'done') return null;
  if (state.phase === 'drop') {
    if (overflows) {
      const next = taken.indexOf(false);
      if (next < 0) return { taken, phase: 'done', trying: -1 };
      taken[next] = true;
      return { taken, phase: 'drop', trying: -1 };
    }
    return tryBefore(taken, taken.lastIndexOf(true));
  }
  if (overflows) taken[state.trying] = true;
  return tryBefore(taken, state.trying);
}

/**
 * Whether a laid-out label holds more than its paper: its content taller
 * than its box (no part shrinks or clips, so any excess shows there), or a
 * department or day wider than its room. A part's own glyph boxes (a
 * price taller than its line) are not an excess: they are drawn whole.
 * Call it only on a label with a layout (`useLabelFit` checks it has a
 * size).
 */
export function labelOverflows(label: HTMLElement): boolean {
  const over = (element: Element, axis: 'height' | 'width') =>
    axis === 'height'
      ? element.scrollHeight > element.clientHeight + 0.5
      : element.scrollWidth > element.clientWidth + 0.5;
  if (over(label, 'height')) return true;
  for (const line of label.querySelectorAll(
    `.${shelfLabelPartClass('meta')} > span`,
  ))
    if (over(line, 'width')) return true;
  return false;
}
