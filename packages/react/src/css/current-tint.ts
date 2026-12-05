/**
 * How much of the accent the current tint mixes into the surface. Not the
 * accent tint (`accentSubtle`), which some palettes thin to nothing to keep
 * accent words readable on it; the words on this tint are not accent.
 */
export const currentRowAccentShare = 0.08;

/**
 * The current tint: the quiet accent fill that says "this row": a Table's
 * current row, a PickList's active row and a focused choice row all paint
 * it, so the three read as one mark. The text colour keeps 4.5:1 on it in
 * every palette; muted words do not, so whatever paints it moves them
 * toward the text colour.
 */
export const currentTint = `color-mix(in srgb, var(--sw-color-accent) ${currentRowAccentShare * 100}%, var(--sw-color-surface))`;
