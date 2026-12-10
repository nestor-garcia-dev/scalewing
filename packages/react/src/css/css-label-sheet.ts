import {
  inches,
  labelSheetMarks,
  letterPage,
  letterTagSheet,
  points,
  shelfLabelBoxes,
} from './label-geometry.js';
import { shelfLabelClass } from './shelf-label-classes.js';

export const labelSheetClass = 'sw-label-sheet';

/** The copy a document prints alone, at the end of `body`. */
export const labelPrintClass = 'sw-label-print';

/** The named page every printed sheet's page is set on. */
export const labelSheetPageName = 'sw-label-sheet';

const parts = [
  'page',
  'grid',
  'cell',
  'skip',
  'sign-page',
  'cuts',
  'ruler',
  'note',
] as const;

export type LabelSheetPart = (typeof parts)[number];

export function labelSheetPartClass(part: LabelSheetPart): string {
  return `${labelSheetClass}-${part}`;
}

const part = (name: LabelSheetPart) => `.${labelSheetPartClass(name)}`;

/*
 * On screen: the pages at their real size (the CSS inch), one under
 * another on the stage, each the surface with the small elevation and a
 * hairline, the stage scrolling sideways when the page is wider than its
 * column. The tag grid sits at the sheet's insets; the cut lines and the
 * ruler are drawn over the page (`LabelSheet`'s marks). A position the
 * sheet starts after is hatched on screen and blank on paper. A tag in a
 * sheet drops its own edge: the cut lines are its edges.
 */
function screenRules(): string {
  const tag = shelfLabelBoxes.letter;
  return `.${labelSheetClass} {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  gap: var(--sw-space-5);
  max-width: 100%;
  overflow-x: auto;
  padding: var(--sw-space-1);
}

.${labelSheetClass}:focus { outline: none; }

.${labelSheetClass}:focus-visible {
  border-radius: var(--sw-radius-sm);
  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);
  outline-offset: var(--sw-focus-ring-offset);
}

${part('page')} {
  background: var(--sw-color-surface);
  box-shadow: 0 0 0 1px var(--sw-color-border), var(--sw-elevation-sm);
  color: var(--sw-color-text);
  flex: none;
  height: ${inches(letterPage.height)};
  overflow: hidden;
  position: relative;
  width: ${inches(letterPage.width)};
}

${part('grid')} {
  display: grid;
  grid-auto-rows: ${inches(tag.height)};
  grid-template-columns: repeat(${letterTagSheet.columns}, ${inches(tag.width)});
  inset-block-start: ${inches(letterTagSheet.insetBlock)};
  inset-inline-start: ${inches(letterTagSheet.insetInline)};
  position: absolute;
}

${part('cell')} {
  display: flex;
  overflow: hidden;
}

${part('skip')} {
  background: repeating-linear-gradient(135deg, var(--sw-color-subtle) 0 6px, transparent 6px 12px);
}

${part('cell')} > .${shelfLabelClass},
${part('sign-page')} > .${shelfLabelClass} {
  box-shadow: none;
}

${part('cuts')},
${part('ruler')} {
  height: 100%;
  inset: 0;
  pointer-events: none;
  position: absolute;
  width: 100%;
}

${part('cuts')} { color: var(--sw-color-muted); }

${part('ruler')} text { font-size: ${points(labelSheetMarks.numberType)}; }

${part('note')} {
  font-size: ${points(labelSheetMarks.noteType)};
  inset-block-end: ${inches(labelSheetMarks.noteInset)};
  inset-inline: ${inches(letterTagSheet.insetInline)};
  line-height: 1.3;
  margin: 0;
  position: absolute;
}`;
}

/*
 * Printed: a sheet marked to print alone has a copy at the end of `body`,
 * hidden on screen but laid out (a 1 px clipped box, its pages at their
 * own size inside it, not seen and not read), so each label in it measures
 * itself and gives way as its screen twin does. While one is there, printing hides every other child
 * of `body` (and so a Dialog's top layer inside them) and prints the copy
 * in the light theme, each page on the named page set to Letter with no
 * margin, so at Actual size the browser adds nothing and the tags meet
 * the cut lines. Only those pages are on that named page; any other
 * printing keeps the browser's own page. The hatch and the shadow drop.
 */
function printRules(): string {
  const print = `.${labelPrintClass}`;
  return `@page ${labelSheetPageName} {
  margin: 0;
  size: letter;
}

${print} {
  block-size: 1px;
  clip-path: inset(50%);
  inline-size: 1px;
  inset-block-start: 0;
  inset-inline-start: 0;
  overflow: hidden;
  pointer-events: none;
  position: absolute;
  visibility: hidden;
}

@media print {
  body:has(> ${print}) > :not(${print}) { display: none; }
  ${print} {
    block-size: auto;
    clip-path: none;
    inline-size: auto;
    overflow: visible;
    position: static;
    visibility: visible;
  }
  ${print} .${labelSheetClass} {
    display: block;
    overflow: visible;
    padding: 0;
  }
  ${print} ${part('page')} {
    box-shadow: none;
    break-after: page;
    page: ${labelSheetPageName};
  }
  ${print} ${part('page')}:last-child { break-after: auto; }
  ${print} ${part('skip')} { background: none; }
}`;
}

/*
 * Forced colours keep the page's edge as an outline and draw the cut lines
 * in the text colour. They drop the hatch, so a position the sheet starts
 * after takes a dashed outline inside its cut lines instead, apart from an
 * empty position's plain cell.
 */
function forcedColorRules(): string {
  return `@media (forced-colors: active) {
  ${part('page')} { outline: 1px solid CanvasText; }
  ${part('cuts')} { color: CanvasText; }
  ${part('skip')} {
    outline: 2px dashed CanvasText;
    outline-offset: calc(-1 * var(--sw-space-2));
  }
}`;
}

export function cssLabelSheetClasses(): string {
  return [screenRules(), printRules(), forcedColorRules()].join('\n\n');
}

export function labelSheetClassCatalog(): string[] {
  return [labelSheetClass, labelPrintClass, ...parts.map(labelSheetPartClass)];
}
