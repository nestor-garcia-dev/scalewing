import { pinPadColumnWidth } from './css-pin-field.js';

/*
 * PinStep is one column the pad's width, centred in whatever holds it (a
 * gate, a card), whatever that aligns its children to: Back, the line over
 * the heading and the heading start on the pad's start edge, not on the
 * edge of a wider column the pad is centred in.
 */
export function cssPinStepClasses(): string {
  return `.sw-pin-step {
  margin-inline: auto;
  max-inline-size: ${pinPadColumnWidth};
  width: 100%;
}`;
}

export function pinStepClassCatalog(): string[] {
  return ['sw-pin-step'];
}
