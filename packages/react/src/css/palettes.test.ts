import { describe, expect, it } from 'vitest';

import { generatePaletteStylesheet } from './css-palettes.js';
import { generateStylesheet } from './stylesheet.js';

describe('default palette stylesheet', () => {
  it('does not emit a stylesheet for the default indigo palette', () => {
    expect(() => generatePaletteStylesheet('indigo')).toThrow(/no overlay/);
  });
});

describe('generated palette CSS', () => {
  const css = generateStylesheet();

  it('paints named palettes with data-palette on the existing canvas', () => {
    expect(css).toContain("[data-theme='light'][data-palette='cerulean']");
    expect(css).toContain("[data-theme='dark'][data-palette='sunburst']");
    expect(css).toContain('--sw-color-accent: #0066CC');
    expect(css).toContain('--sw-color-background: #F6DCAC');
    expect(css).not.toContain("data-palette='indigo'");
    expect(css).not.toContain("data-palette='azure'");
  });

  it('emits a root overlay file for a single palette import', () => {
    const cerulean = generatePaletteStylesheet('cerulean');
    expect(cerulean).toContain(':root');
    expect(cerulean).toContain('--sw-color-accent: #0066CC');
    expect(cerulean).toContain('--sw-color-accent: #5AC8FA');
    expect(cerulean).toContain('--sw-glass-fill:');
    // Cerulean leaves the secondary on the surface, so its outline stays.
    expect(cerulean).not.toContain('--sw-button-secondary-border');
  });

  it('retints the accent tint wherever a palette moves the accent', () => {
    const signal = generatePaletteStylesheet('signal');
    expect(signal).toContain('--sw-color-accentSubtle: #E6F0FA');
    expect(signal).toContain('--sw-color-accentSubtle: #222D34');
    expect(css).toContain('--sw-color-accentSubtle: #EFECFE');
    expect(css).toContain('--sw-color-accentSubtle: #2A2734');
  });

  it('drops the secondary ring where a palette fills it', () => {
    const signal = generatePaletteStylesheet('signal');
    expect(signal).toContain('--sw-color-secondary: #1D1D1F');
    expect(signal).toContain('--sw-button-secondary-border: #1D1D1F');
    expect(signal).toContain('--sw-color-tertiary: #7C5CD6');
  });

  it('moves the primary fill with a palette accent, or apart from it', () => {
    const cerulean = generatePaletteStylesheet('cerulean');
    expect(cerulean).toContain('--sw-color-primary: #0066CC');
    expect(cerulean).toContain('--sw-color-onPrimary: #FFFFFF');
    expect(cerulean).toContain('--sw-color-primary: #5AC8FA');

    // Lime fills the primary action in both schemes; only the dark accent
    // is the lime, since the light one must read on white.
    const lime = generatePaletteStylesheet('lime');
    const [light, dark] = lime.split("[data-theme='dark']");
    expect(light).toContain('--sw-color-accent: #3A7D00');
    expect(light).toContain('--sw-color-primary: #C8F53C');
    expect(light).toContain('--sw-color-onPrimary: #10140F');
    expect(dark).toContain('--sw-color-accent: #C8F53C');
    expect(dark).toContain('--sw-color-primary: #C8F53C');
    expect(css).toContain("[data-theme='light'][data-palette='lime']");
  });
});
