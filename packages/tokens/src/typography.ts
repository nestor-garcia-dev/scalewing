export const typographyVariants = {
  /** The one number a whole screen is for, read from a step away. */
  figureLg: {
    fontSize: 128,
    lineHeight: 136,
    fontWeight: 600,
    letterSpacing: -4,
    tabularNums: true,
  },
  /** A screen's key number, such as a total beside the list it adds up. */
  figure: {
    fontSize: 64,
    lineHeight: 72,
    fontWeight: 600,
    letterSpacing: -1.9,
    tabularNums: true,
  },
  /** A public page's one opening title, such as a site's hero. */
  hero: {
    fontSize: 56,
    lineHeight: 60,
    fontWeight: 700,
    letterSpacing: -1.7,
  },
  /** A phone's one opening title, such as an app's first page. */
  opening: {
    fontSize: 46,
    lineHeight: 50,
    fontWeight: 800,
    letterSpacing: -0.9,
  },
  display: {
    fontSize: 40,
    lineHeight: 48,
    fontWeight: 600,
    letterSpacing: -0.8,
  },
  /** A public page's section title, under a `hero`. */
  headline: {
    fontSize: 36,
    lineHeight: 40,
    fontWeight: 700,
    letterSpacing: -0.7,
  },
  heading: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: 600,
    letterSpacing: -0.45,
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: 600,
    letterSpacing: -0.3,
  },
  /** The sentence under a `hero` or a `headline` that says what the page is. */
  lead: {
    fontSize: 20,
    lineHeight: 29,
    fontWeight: 400,
    letterSpacing: -0.3,
  },
  body: {
    fontSize: 17,
    lineHeight: 25,
    fontWeight: 400,
    letterSpacing: -0.2,
  },
  /** Reading text in a dense data tool: a card's, a table's, a description list's. */
  bodySm: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: 400,
    letterSpacing: -0.2,
  },
  label: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: 600,
    letterSpacing: -0.2,
  },
  /**
   * The words of a large primary action, such as a step page's one action
   * on a `lg` control.
   */
  actionLg: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: 700,
    letterSpacing: -0.3,
  },
  /**
   * A short label over a group of answers or a title, in capitals and
   * spaced out so it reads as a label, not a sentence. Keep it to a word or
   * two; navigation group labels stay in sentence case.
   */
  eyebrow: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: 400,
    letterSpacing: -0.08,
  },
  data: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: 500,
    letterSpacing: -0.08,
    tabularNums: true,
  },
} as const;

export type TypographyVariant = keyof typeof typographyVariants;

/**
 * Sizes the largest variants step down to on a compact (phone-width) canvas,
 * so a page title or a figure does not dominate a 390px screen; a
 * `lead` steps down to the body's size. The other variants keep their
 * size. Web applies these below the `md` breakpoint; native may apply them
 * on narrow windows.
 */
export const compactTypographyVariants = {
  figureLg: { fontSize: 64, lineHeight: 72, letterSpacing: -1.9 },
  figure: { fontSize: 40, lineHeight: 48, letterSpacing: -0.8 },
  hero: { fontSize: 36, lineHeight: 40, letterSpacing: -0.7 },
  display: { fontSize: 32, lineHeight: 38, letterSpacing: -0.6 },
  headline: { fontSize: 26, lineHeight: 30, letterSpacing: -0.4 },
  heading: { fontSize: 24, lineHeight: 30, letterSpacing: -0.4 },
  lead: { fontSize: 17, lineHeight: 25, letterSpacing: -0.2 },
} as const satisfies Partial<
  Record<
    TypographyVariant,
    { fontSize: number; lineHeight: number; letterSpacing: number }
  >
>;

export type CompactTypographyVariant = keyof typeof compactTypographyVariants;

export const fontFamily =
  'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';

/**
 * The faces a page's titles (`hero`, `display`, `headline`, `heading`) can
 * take. `system` keeps the body face. `condensed` is a tall, narrow face
 * that reads like a fixture board or a poster: Barlow Condensed, which the
 * consumer loads (self-hosted, such as from `@fontsource`), falling back to
 * the platform's narrow sans. Body, labels and controls keep `fontFamily`.
 */
export const displayFaceFamilies = {
  system: fontFamily,
  condensed: '"Barlow Condensed", "Arial Narrow", sans-serif',
} as const;

export type DisplayFace = keyof typeof displayFaceFamilies;
