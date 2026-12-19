import { contrastRatio } from '@scalewing/tokens';
import { describe, expect, it } from 'vitest';

import { cssTableCurrentClasses } from './css/css-table-current.js';
import { currentRowAccentShare, currentTint } from './css/current-tint.js';
import { quietFill, quietFillOver } from './css/quiet-fill.js';
import { forEveryTheme, tintOver } from './every-theme.test-support.js';

const css = cssTableCurrentClasses();
const holder =
  '.sw-table-wrap:where(:has(> .sw-table-flush > tbody > .sw-table-row-current))';
/** The region with room: the holder in a card, up to the rule's brace. */
const region = css.slice(
  css.indexOf(holder),
  css.indexOf(' {', css.indexOf(holder)),
);

describe('A current row in a flush table', () => {
  it('gives its region padding and takes it back as margin, so no column moves', () => {
    const from = css.indexOf(`${region} {`);
    const rule = css.slice(from, css.indexOf('}', from));
    expect(rule).toContain('box-sizing: content-box;');
    expect(rule).toContain('margin-inline: calc(-1 * var(--sw-space-3));');
    expect(rule).toContain('padding-inline: var(--sw-space-3);');
  });

  it('asks for a card with room, and weighs no more than one class', () => {
    for (const step of [0, 1, 2])
      for (const axis of ['', 'x-', 'left-', 'right-'])
        expect(css).toContain(`.sw-padding-${axis}${step}`);
    expect(css).not.toContain('.sw-padding-3');
    // The weight is the region's own class: the rest is in :where.
    expect(css).toMatch(
      /\n\.sw-table-wrap:where\(:has\([^)]*\)\):where\(\.sw-card:not\([^)]*\) \*\):where\(:not\(\.sw-card:not\([^)]*\) \.sw-card:is\([^)]*\) \*\)\) \{/,
    );
  });

  it('draws the tint past the outer cells of the row and of its note', () => {
    const body = `:where(${region} > .sw-table > tbody)`;
    const outer = ':is(:first-child, :last-child)';
    expect(css).toContain(
      `${body} > .sw-table-row-current > ${outer},\n${body} > .sw-table-row-current.sw-table-row-noted + .sw-table-note > ${outer} {\n  box-shadow: `,
    );
    for (const side of ['start', 'end'])
      expect(css).toContain(
        `var(--sw-table-bleed-${side}, 0px) 0 ${currentTint}`,
      );
  });

  it('lays a pressed or hovered row’s quiet fill over it too', () => {
    expect(css.split(`--sw-table-bleed-over: ${quietFill};`).length - 1).toBe(
      2,
    );
  });

  it('covers the tint beside pinned rows only where rows pass under them', () => {
    for (const [edge, group] of [
      ['top', '.sw-table-sticky > thead'],
      ['bottom', ' > .sw-table-footer-sticky'],
    ])
      expect(css).toContain(
        `:where(${region}:not(.sw-table-bounded:not(.sw-scroll-more-${edge}))) > .sw-table${group} > tr`,
      );
  });

  it('mirrors right to left', () => {
    expect(css).toContain(
      `${region}:dir(rtl) { --sw-table-bleed: var(--sw-space-3); }`,
    );
  });
});

describe('A Stepper’s buttons in a current row', () => {
  it('take the quiet grey, and twice that under the pointer', () => {
    expect(css).toContain(
      '.sw-table-row-current .sw-stepper-button { background: var(--sw-table-current-button); }',
    );
    expect(css).toContain(
      '.sw-table-row-current .sw-stepper-button:hover:not(:disabled) { background: var(--sw-table-current-button-over); }',
    );
    expect(css).toContain(`--sw-table-current-button: ${quietFill};`);
    expect(css).toContain(
      `--sw-table-current-button-over: ${quietFillOver(quietFill)};`,
    );
  });

  it('stand out on the tint, and keep their signs at 3:1, in every theme', () => {
    forEveryTheme((colors, label) => {
      const grey = (under: string) => tintOver(colors.muted, 0.16, under);
      const tint = tintOver(
        colors.accent,
        currentRowAccentShare,
        colors.surface,
      );
      // On the tint, and on a pressable row's quiet fill over it.
      for (const under of [tint, grey(tint)]) {
        const rest = grey(under);
        const hovered = grey(rest);
        expect(contrastRatio(rest, under), label).toBeGreaterThan(1.17);
        expect(contrastRatio(hovered, rest), label).toBeGreaterThan(1.15);
        for (const fill of [rest, hovered])
          expect(contrastRatio(colors.text, fill), label).toBeGreaterThan(3);
      }
    });
  });
});
