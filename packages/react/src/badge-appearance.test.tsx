import { contrastRatio } from '@scalewing/tokens';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Badge, badgeAppearances, badgeTones } from './components/Badge.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import { toneInkTextShare, toneTintShare } from './css/tone-tint.js';
import { forEveryTheme, tintOver } from './every-theme.test-support.js';

afterEach(() => cleanup());

const css = generateStylesheet();

describe('Badge appearance', () => {
  it('lists the appearances and adds no class for the outline', () => {
    expect(badgeAppearances).toEqual(['outline', 'dot', 'soft']);
    render(<Badge>Seen</Badge>);
    expect(screen.getByText('Seen').className).toBe(
      'sw-badge sw-badge-neutral sw-badge-md',
    );
  });

  it('marks a dot and a soft badge with their class', () => {
    render(
      <>
        <Badge appearance="dot" tone="success">
          Nesting
        </Badge>
        <Badge appearance="soft" size="sm" tone="warning">
          New
        </Badge>
      </>,
    );
    expect(screen.getByText('Nesting').className).toBe(
      'sw-badge sw-badge-success sw-badge-md sw-badge-dot',
    );
    expect(screen.getByText('New').className).toBe(
      'sw-badge sw-badge-warning sw-badge-sm sw-badge-soft',
    );
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining(['sw-badge-dot', 'sw-badge-soft']),
    );
  });

  it('throws on an unknown appearance', () => {
    expect(() =>
      render(
        // @ts-expect-error an unknown appearance
        <Badge appearance="loud">Seen</Badge>,
      ),
    ).toThrow(RangeError);
  });

  it('never wraps its words, and sm has no least height', () => {
    expect(css).toMatch(/\.sw-badge \{[^}]*white-space: nowrap;/);
    const sm = /\.sw-badge-sm \{([^}]*)\}/.exec(css)?.[1] ?? '';
    expect(sm).not.toContain('min-height');
  });

  it('is never stretched to its cell or its row: one height per size, as wide as its words', () => {
    const rule = css.slice(css.indexOf('.sw-badge {'));
    const own = rule.slice(0, rule.indexOf('}'));
    // A stretching parent is clamped by these caps; a centring one still centres it.
    expect(own).toContain('block-size: fit-content;');
    expect(own).toContain('inline-size: fit-content;');
    expect(own).toContain('max-block-size: max-content;');
    expect(own).toContain('max-inline-size: max-content;');
    expect(own).toContain('display: inline-flex;');
    expect(own).not.toContain('align-self');
    expect(own).not.toContain('width:');
  });

  it('draws a dot as words with no edge, fill, padding or least height', () => {
    const dot = /\.sw-badge\.sw-badge-dot \{([^}]*)\}/.exec(css)?.[1] ?? '';
    expect(dot).toContain('background: transparent;');
    expect(dot).toContain('border-color: transparent;');
    expect(dot).toContain('min-height: 0;');
    expect(dot).toContain('padding-inline: 0;');
    expect(dot).toContain('color: var(--sw-color-text);');
    for (const tone of badgeTones)
      expect(css).toContain(`.sw-badge-dot.sw-badge-${tone}::before {`);
    expect(css).toContain(
      '.sw-badge-dot.sw-badge-neutral::before { border-color: var(--sw-color-muted); }',
    );
    expect(css).toContain(
      '.sw-badge.sw-badge-dot::before { border-color: CanvasText; }',
    );
  });

  it('keeps the dot and soft neutral fills over the reduced-transparency surface, by specificity', () => {
    // The fallback names `.sw-badge-neutral`, one class, and comes last;
    // these rules have two classes, so they win wherever they sit.
    const fallback = css.indexOf('@media (prefers-reduced-transparency');
    expect(css.indexOf('.sw-badge-neutral,', fallback)).toBeGreaterThan(
      fallback,
    );
    expect(css).toContain('.sw-badge.sw-badge-dot {');
    expect(css).toContain(
      '.sw-badge-soft.sw-badge-neutral { background: var(--sw-color-subtle);',
    );
  });

  it('sets a soft marker in its tone ink on its tint at 4.5:1 where the palette allows', () => {
    const below: string[] = [];
    forEveryTheme((colors, label) => {
      for (const tone of ['accent', 'success', 'danger', 'warning'] as const) {
        const fill =
          tone === 'accent'
            ? colors.accentSubtle
            : tintOver(colors[tone], toneTintShare, colors.surface);
        const ink = tintOver(colors[tone], 1 - toneInkTextShare, colors.text);
        const ratio = contrastRatio(ink, fill);
        if (ratio >= 4.5) continue;
        below.push(`${label} ${tone}`);
        // Never below what the bare tone has on the surface (a Notice's rule).
        expect(ratio, `${label} ${tone}`).toBeGreaterThan(
          contrastRatio(colors[tone], colors.surface),
        );
      }
      expect(
        contrastRatio(colors.text, colors.subtle),
        `${label} neutral`,
      ).toBeGreaterThanOrEqual(4.5);
    });
    // Only where the palette's own danger is under 4.5:1 on its surface.
    expect(below).toEqual(['harvest dark danger', 'mocha dark danger']);
  });
});
