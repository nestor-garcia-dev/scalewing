import { type ReactNode } from 'react';

import { isBlankText } from '../blank-text.js';
import { tabStop } from '../tab-stop.js';
import { Button } from './Button.js';
import { hasSlot } from './slot.js';
import { Text } from './Text.js';

export type StepPageProgress = {
  /** 1-based: the page the person is on. */
  step: number;
  steps: number;
  /** The consumer's words, such as "Page 2 of 4". */
  label: string;
};

export type StepPageControl = { label: string; onPress: () => void };

export type StepPageProps = {
  /** The page's one solid action, usually a `Button size="lg"`; it fills the column. */
  action?: ReactNode;
  /**
   * Goes back one page: a quiet button named by `label` at the start of
   * the line under the action. A phone app swipes instead; a mouse cannot.
   */
  back?: StepPageControl;
  children: ReactNode;
  /** The close mark at the progress row's end, named by `label`. */
  close?: StepPageControl;
  /** A line between the progress row and the title. */
  header?: ReactNode;
  /** Omitted on a page outside the counted steps (a welcome, a reveal). */
  progress?: StepPageProgress;
  /**
   * The one quiet choice under the action, usually a `Button
   * variant="quiet"`: at the line's end beside `back`, centred without it.
   */
  quietAction?: ReactNode;
  title: string;
  /** `opening` for the one page that opens an app; `headline` otherwise. */
  titleVariant?: 'headline' | 'opening';
};

function assertProgress({ label, step, steps }: StepPageProgress): void {
  if (isBlankText(label))
    throw new RangeError('StepPage progress needs a nonempty label');
  if (
    !Number.isInteger(steps) ||
    !Number.isInteger(step) ||
    step < 1 ||
    step > steps
  )
    throw new RangeError('StepPage progress step must be within 1..steps');
}

/** The steps as equal segments, read as the consumer's words, never a percentage. */
function StepProgress({ label, step, steps }: StepPageProgress) {
  return (
    <div
      aria-label={label}
      aria-valuemax={steps}
      aria-valuemin={0}
      aria-valuenow={step}
      aria-valuetext={label}
      className="sw-step-page-progress"
      role="progressbar"
    >
      {Array.from({ length: steps }, (_, index) => (
        <span
          className={
            index < step
              ? 'sw-step-page-segment sw-step-page-segment-reached'
              : 'sw-step-page-segment'
          }
          key={index}
        />
      ))}
    </div>
  );
}

function CloseMark({ label, onPress }: StepPageControl) {
  return (
    <button
      aria-label={label}
      className="sw-step-page-close"
      onClick={onPress}
      tabIndex={tabStop}
      type="button"
    >
      <span aria-hidden="true" className="sw-step-page-close-disc">
        <svg
          fill="none"
          height="12"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.75"
          viewBox="0 0 12 12"
          width="12"
        >
          <path d="M2 2l8 8M10 2l-8 8" />
        </svg>
      </span>
    </button>
  );
}

/**
 * One page of a stepped task, the web twin of native's: a progress row
 * with a close mark, the title as the page's `h1`, the questions, and one
 * solid action with at most one quiet choice under it. It is the page's
 * `main`, so put it alone on the page. The document scrolls and the foot
 * stays at the window's bottom edge while the page is longer than the
 * window. The consumer's router moves between pages and places the focus;
 * for Enter to move on, wrap the questions in a `form` and give the action
 * its id (`form="…"`, `type="submit"`). Choosing an answer should not turn
 * the page: arrow keys choose as they move through a radio group.
 */
export function StepPage({
  action,
  back,
  children,
  close,
  header,
  progress,
  quietAction,
  title,
  titleVariant = 'headline',
}: StepPageProps) {
  if (isBlankText(title)) throw new RangeError('StepPage needs a title');
  if (titleVariant !== 'headline' && titleVariant !== 'opening')
    throw new RangeError(
      `Unknown StepPage titleVariant: ${String(titleVariant)}`,
    );
  if (progress) assertProgress(progress);
  const quiet = hasSlot(quietAction);
  return (
    <main className="sw-step-page">
      <div className="sw-step-page-top">
        {progress || close ? (
          <div className="sw-step-page-bar">
            {progress ? <StepProgress {...progress} /> : null}
            {close ? <CloseMark {...close} /> : null}
          </div>
        ) : null}
        {hasSlot(header) ? header : null}
        <Text as="h1" variant={titleVariant}>
          {title}
        </Text>
      </div>
      <div className="sw-step-page-body">{children}</div>
      {hasSlot(action) || back || quiet ? (
        <div className="sw-step-page-foot">
          {hasSlot(action) ? (
            <div className="sw-step-page-action">{action}</div>
          ) : null}
          {back || quiet ? (
            <div className="sw-step-page-choices">
              {back ? (
                <Button
                  className="sw-step-page-back"
                  onPress={back.onPress}
                  variant="quiet"
                >
                  {back.label}
                </Button>
              ) : null}
              {quiet ? quietAction : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </main>
  );
}
