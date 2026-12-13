import { type DialogHTMLAttributes, type ReactNode } from 'react';

import { type Breakpoint } from '../../css/breakpoints.js';
import { type DialogAppearance } from '../../css/css-dialog-banded.js';
import { type ThemeCanvas } from '../../css/css-canvas-grouped.js';
import { type DialogPlacement } from '../../css/dialog-placement.js';
import { type ActionBarSummary } from '../action-bar/ActionBarSummary.js';
import { type DialogRole, type DialogSize } from './validate.js';

/**
 * The heading level of the dialog's title. It changes only the element (and
 * so the outline a screen reader reads), never the title's look.
 */
export type DialogTitleLevel = 2 | 3;

export type DialogProps = Omit<
  DialogHTMLAttributes<HTMLDialogElement>,
  'onClose' | 'open' | 'title' | 'children' | 'role'
> & {
  /** Whether the dialog is shown. The element follows it and nothing else. */
  open: boolean;
  /**
   * Asked on every close request: Escape, a backdrop press, a platform close
   * request, or a `<form method="dialog">` submit. Each is prevented, so the
   * element does not close itself. Set `open` to false to close; keep it true
   * (for example while saving) and the dialog stays shown. It is not called
   * when `open` turns false. A consumer `onKeyDown`, `onCancel`, `onSubmit`
   * or `onPointerDown` that prevents the event vetoes that request. It is required: a dialog
   * that must not be dismissed passes a callback that keeps `open` true.
   */
  onClose: () => void;
  size?: DialogSize;
  title: string;
  /**
   * The title's heading level, 3 (an `h3`) by default. Pass 2 when the
   * dialog's own sections are `h3` headings, so they read as parts of the
   * dialog rather than as its peers. The title's style does not change.
   * Any value other than 2 (from an untyped caller) renders an `h3`.
   */
  titleLevel?: DialogTitleLevel;
  /**
   * Below this breakpoint the dialog is a bottom sheet: docked to the
   * bottom edge at the full viewport width, its top corners rounded and its
   * bottom corners square, a strip of backdrop left in view above it, and
   * its bottom padding clearing `env(safe-area-inset-bottom)`. It slides up
   * on open unless reduced motion is asked for. There is no drag: it
   * closes as any dialog does. From the breakpoint up it is the centered
   * dialog, at its `size`.
   */
  sheetBelow?: Breakpoint;
  /**
   * Draws a grabber, a short rounded bar centered at the top edge, while
   * the dialog is a bottom sheet (below `sheetBelow`, which it needs). It
   * only marks the sheet as one: it is hidden from assistive technology
   * and does not drag. It stays at the top while the content scrolls.
   * From the breakpoint up it is not drawn.
   */
  sheetGrabber?: boolean;
  /**
   * The accessible name of a close button, such as "Close". When given, an
   * icon-only ghost button ends the title row and asks `onClose`, like
   * Escape. It is the first control in the dialog, so it takes the focus on
   * open unless a control in the content has `autoFocus`. Left out, the
   * dialog has no close button and its markup is unchanged.
   */
  closeLabel?: string;
  /**
   * A muted line under the title that describes the dialog; it becomes the
   * dialog's accessible description unless `aria-describedby` is given.
   */
  description?: string;
  /** A consumer glyph or tile before the title, hidden from assistive technology. */
  icon?: ReactNode;
  /**
   * The dialog's actions, pinned to its bottom edge under a hairline while
   * the content scrolls: a secondary Cancel and one named primary.
   */
  footer?: ReactNode;
  /**
   * One more action at the footer's start, apart from Cancel and the
   * primary at its end and on their line: a way out that is neither, such
   * as skipping a step or stopping the work the dialog belongs to. Keep it
   * to one quiet `Button` (`secondary` or `ghost`). It comes first in the
   * Tab order, as it is drawn. Nothing leaves it out.
   */
  footerStart?: ReactNode;
  /**
   * A labelled figure at the start of the footer, as ActionBar's, in a
   * polite live region: "Drawer +$1,000.00 vault −$1,000.00".
   */
  summary?: ActionBarSummary;
  /**
   * One short line in the footer, after the summary and before the
   * actions, in the same polite live region: plain words (muted, caption
   * size), or a `Badge` and a short line in one `span`. Nothing
   * (`undefined`, `null`, `false`, or blank words) leaves it out.
   */
  status?: ReactNode;
  /** `alertdialog` for a warning that interrupts. Default `dialog`. */
  role?: DialogRole;
  /**
   * `banded` draws the dialog on the solid surface with its title row and
   * footer as full-width bands over hairlines, and the close button on a
   * quiet round fill; `glass` (the default) is one frosted panel.
   */
  appearance?: DialogAppearance;
  /**
   * The dialog's fill. `grouped` puts its content on the grouped canvas
   * (the quieter grey `ThemeProvider canvas="grouped"` paints), solid with
   * no blur, so `Card`s inside stand apart; a banded title row and the
   * footer stay on the surface. `default` keeps the appearance's fill.
   */
  canvas?: ThemeCanvas;
  /**
   * `end` makes the dialog a side panel from md up: the window's full
   * height at the inline end (the right, the left in right-to-left), its
   * `size`'s width, square corners and a hairline on its inner edge, with
   * the same title row, close button, scrolling content and footer pinned
   * to the bottom edge. Below md it is the centred dialog, or the bottom
   * sheet with `sheetBelow="md"`. It is the same modal: focus stays inside,
   * Escape and a backdrop press ask `onClose`, and focus returns to the
   * opener on close. `top` anchors it, from md up, a fixed step under the
   * window's top edge at its `size`'s width, so a line that comes and goes
   * (an error, a status) never moves its title or fields; while a
   * `WorkstationFrame` with a side column is on the page, it is centred
   * over the main column and the side stays in view. `center` (the default)
   * is unchanged.
   */
  placement?: DialogPlacement;
  /**
   * A row under the title that switches what the dialog shows, such as
   * `Tabs` (its `TabPanel`s are the children). With it the title, this row
   * and the footer stay where they are and only the content between them
   * scrolls. Nothing (`undefined`, `null`, `false`, `''`) leaves it out and
   * the dialog scrolls as one, as before.
   */
  tabs?: ReactNode;
  /**
   * What the scrolling content shows, such as the tab chosen: when it
   * changes, the content between the `tabs` and the footer scrolls back to
   * its top, so a new tab opens at its start rather than where the last one
   * was left. Only with `tabs`; left out, the scroll position stays.
   */
  scrollKey?: string;
  /**
   * Gives the dialog its tallest height (the window less the backdrop the
   * placement keeps in view) whatever its content, so it keeps one height
   * as its content changes, such as from one of its `tabs` to the next.
   * The open dialog is then a column whose content grows to that height, so
   * its footer sits on its bottom edge even when the content is short, with
   * or without `tabs`. Off by default: the dialog is as tall as its
   * content, up to that height.
   */
  fillHeight?: boolean;
  children: ReactNode;
};
