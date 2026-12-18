import { type ButtonSize, buttonSizes } from '@scalewing/tokens';

/**
 * The web Button's sizes: the shared ones, plus `lg`, a page's one large
 * action, such as a StepPage's. Native draws that one as a FloatingAction.
 */
export const webButtonSizes = [...buttonSizes, 'lg'] as const;

export type WebButtonSize = ButtonSize | 'lg';
