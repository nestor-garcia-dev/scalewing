import { accentSubtleFor } from './accent-subtle.js';

export const semanticColorKeys = [
  'background',
  'surface',
  'text',
  'muted',
  'accent',
  'onAccent',
  'accentSubtle',
  'primary',
  'onPrimary',
  'secondary',
  'onSecondary',
  'tertiary',
  'onTertiary',
  'subtle',
  'danger',
  'onDanger',
  'success',
  'warning',
  'border',
  'inverse',
  'onInverse',
] as const;

export type SemanticColorKey = (typeof semanticColorKeys)[number];

export type ColorTokens = Record<SemanticColorKey, string>;

type BaseColors = Omit<ColorTokens, 'accentSubtle' | 'primary' | 'onPrimary'>;

const lightBase: BaseColors = {
  background: '#FFFFFF',
  surface: '#FFFFFF',
  text: '#1D1D1F',
  muted: '#6E6E73',
  accent: '#5B3DF5',
  onAccent: '#FFFFFF',
  // Follows `surface` unless a palette or overlay sets it (see createTheme),
  // so a secondary action stays an outlined pill by default.
  secondary: '#FFFFFF',
  onSecondary: '#1D1D1F',
  // A neutral default, apart from every palette's accent; a palette may tint it.
  tertiary: '#48484A',
  onTertiary: '#FFFFFF',
  subtle: '#F2F2F5',
  danger: '#B42318',
  onDanger: '#FFFFFF',
  success: '#087443',
  warning: '#B54708',
  border: '#D2D2D7',
  // A dark band in either scheme (a site footer, one closing section): near
  // black under the light page, a step above the black dark page.
  inverse: '#1D1D1F',
  onInverse: '#FFFFFF',
};

const darkBase: BaseColors = {
  background: '#000000',
  surface: '#1C1C1E',
  text: '#F5F5F7',
  muted: '#A1A1A6',
  accent: '#A78BFA',
  onAccent: '#101214',
  secondary: '#1C1C1E',
  onSecondary: '#F5F5F7',
  tertiary: '#D1D1D6',
  onTertiary: '#101214',
  subtle: '#2C2C2E',
  danger: '#F97066',
  onDanger: '#101214',
  success: '#5BE0A0',
  warning: '#FDB022',
  border: '#3A3A3C',
  inverse: '#2C2C2E',
  onInverse: '#F5F5F7',
};

// `accentSubtle` is a quiet fill tinted with the accent; it follows `accent`
// and `surface` (see accent-subtle.ts). `primary` and `onPrimary` are the
// primary action's fill and its words; they follow `accent` and `onAccent`.
// createTheme keeps all three following unless a palette or overlay sets
// them.
function withDerivedColors(base: BaseColors): ColorTokens {
  return {
    ...base,
    accentSubtle: accentSubtleFor(base.accent, base.surface),
    primary: base.accent,
    onPrimary: base.onAccent,
  };
}

export const lightColors: ColorTokens = withDerivedColors(lightBase);

export const darkColors: ColorTokens = withDerivedColors(darkBase);

export function isSemanticColorKey(value: string): value is SemanticColorKey {
  return (semanticColorKeys as readonly string[]).includes(value);
}
