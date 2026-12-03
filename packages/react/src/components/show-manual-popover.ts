/**
 * Shows a mounted element on the browser's top layer as a manual popover
 * and returns what hides it again. Where the popover API is missing the
 * element stays where its own fixed placement puts it: the attribute is set
 * only where it can be shown, since an unsupported runtime would hide it.
 */
export function showManualPopover(node: HTMLElement): () => void {
  if (typeof node.showPopover !== 'function') return () => undefined;
  node.setAttribute('popover', 'manual');
  if (!node.matches(':popover-open')) node.showPopover();
  return () => {
    if (node.matches(':popover-open')) node.hidePopover();
  };
}
