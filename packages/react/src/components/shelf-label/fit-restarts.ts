import { flushSync } from 'react-dom';

type Watch = { height: number; restart: () => void };

/**
 * Every label on the page shares one ResizeObserver and one fonts
 * listener, so the labels that start again do it in one flushed render:
 * a sheet of labels shown at once, or a font that loads, costs one chain
 * of layouts, not one per label.
 */
const watched = new Map<Element, Watch>();
let observer: ResizeObserver | null = null;
let fonts: FontFaceSet | undefined;

/**
 * Flushed: a ResizeObserver calls back after layout and before paint, so
 * the restarted fits, every step a layout effect, are done before the
 * labels are first painted with their size (no frame of an unfitted label).
 */
function restartAll(due: readonly Watch[]) {
  if (due.length === 0) return;
  flushSync(() => {
    for (const watch of due) watch.restart();
  });
}

function resized(entries: readonly ResizeObserverEntry[]) {
  const due: Watch[] = [];
  for (const { target } of entries) {
    const watch = watched.get(target);
    if (watch === undefined) continue;
    const height = target.clientHeight;
    if (watch.height === 0 && height > 0) due.push(watch);
    watch.height = height;
  }
  restartAll(due);
}

function fontsLoaded() {
  restartAll([...watched.values()]);
}

/**
 * Calls `restart` when the label gets a size after having none (mounted
 * inside a closed Dialog, or under a hidden region, then shown) and when
 * the document's fonts finish loading (a consumer's late web font). A
 * browser without either leaves it be. Returns the unwatch.
 */
export function watchFitRestarts(
  label: HTMLElement,
  restart: () => void,
): () => void {
  if (watched.size === 0) {
    observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(resized);
    fonts = typeof document === 'undefined' ? undefined : document.fonts;
    fonts?.addEventListener('loadingdone', fontsLoaded);
  }
  watched.set(label, { height: label.clientHeight, restart });
  observer?.observe(label);
  return () => {
    observer?.unobserve(label);
    watched.delete(label);
    if (watched.size > 0) return;
    observer?.disconnect();
    observer = null;
    fonts?.removeEventListener('loadingdone', fontsLoaded);
    fonts = undefined;
  };
}
