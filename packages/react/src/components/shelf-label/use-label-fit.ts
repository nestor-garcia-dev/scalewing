import { type RefObject, useCallback, useLayoutEffect, useState } from 'react';
import {
  type FitFields,
  type FitState,
  giveWaySteps,
  type LabelFit,
  labelFit,
  labelOverflows,
  nextFit,
  startFit,
} from './shelf-label-fit.js';
import { watchFitRestarts } from './fit-restarts.js';

type FitHold = { signature: string; fit: FitState };

/** The fit started again from none taken, for the same fields. */
function restarted(hold: FitHold): FitHold {
  return { signature: hold.signature, fit: startFit(hold.fit.taken.length) };
}

/** Starts the fit again when it can no longer be trusted (`watchFitRestarts`). */
function useFitRestarts(
  ref: RefObject<HTMLElement | null>,
  restart: () => void,
) {
  useLayoutEffect(() => {
    const label = ref.current;
    if (label === null) return;
    return watchFitRestarts(label, restart);
  }, [ref, restart]);
}

/**
 * The parts a label draws so that its fields fit its paper: after each
 * layout it measures itself (`labelOverflows`) and takes or gives back a
 * give-way step (`nextFit`), before paint, each step a new layout measured
 * again, until it is done. New fields start again from none taken, and so
 * does a label that gets a size after having none, or whose fonts load
 * (`useFitRestarts`). A label with no size (the server, a test without
 * layout, a closed Dialog) draws every part until it has one.
 */
export function useLabelFit(
  ref: RefObject<HTMLElement | null>,
  fields: FitFields,
  signature: string,
): LabelFit {
  const steps = giveWaySteps(fields).length;
  const [state, setState] = useState<FitHold>(() => ({
    signature,
    fit: startFit(steps),
  }));
  const fit = state.signature === signature ? state.fit : startFit(steps);
  useLayoutEffect(() => {
    const label = ref.current;
    if (label === null || fit.phase === 'done' || label.clientHeight === 0)
      return;
    const next = nextFit(fit, labelOverflows(label));
    if (next !== null) setState({ signature, fit: next });
  }, [ref, signature, fit]);
  // Stable, so the watch is not dropped and taken again on every render.
  const restartFit = useCallback(() => setState(restarted), []);
  useFitRestarts(ref, restartFit);
  return labelFit(fields, fit.taken);
}
