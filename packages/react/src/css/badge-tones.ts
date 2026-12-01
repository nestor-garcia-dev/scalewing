/** A badge's tones, the one list Badge, its classes and its appearances read. */
export const badgeTones = [
  'neutral',
  'accent',
  'success',
  'danger',
  'warning',
] as const;

export type BadgeTone = (typeof badgeTones)[number];
