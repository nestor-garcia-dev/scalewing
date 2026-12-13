import { contrastRatio } from '@scalewing/tokens';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Field, fieldValueTones } from './index.js';
import { semanticInkShare } from './css/chart-tones.js';
import { groupedCanvasMutedShare } from './css/css-canvas-grouped.js';
import { typedInputs } from './css/css-document.js';
import { cssFieldClasses } from './css/css-field.js';
import { warningInk } from './css/warning-ink.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import {
  forEveryTheme,
  glassOverBackground,
  tintOver,
} from './every-theme.test-support.js';

afterEach(() => cleanup());

type Specificity = [number, number, number];

/** Splits a selector list at its top-level commas. */
function topLevelList(list: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < list.length; index += 1) {
    const char = list[index];
    if (char === '(') depth += 1;
    else if (char === ')') depth -= 1;
    else if (char === ',' && depth === 0) {
      parts.push(list.slice(start, index));
      start = index + 1;
    }
  }
  parts.push(list.slice(start));
  return parts.map((part) => part.trim());
}

function larger(one: Specificity, two: Specificity): Specificity {
  for (let index = 0; index < 3; index += 1)
    if (one[index] !== two[index]) return one[index]! > two[index]! ? one : two;
  return one;
}

/**
 * A complex selector's specificity, for the selectors this stylesheet
 * writes: ids, classes, attributes, pseudo-classes, elements, and
 * `:is()` / `:not()` counted as their most specific argument.
 */
function specificity(selector: string): Specificity {
  const total: Specificity = [0, 0, 0];
  let rest = selector;
  for (;;) {
    const match = /:(is|not)\(/.exec(rest);
    if (!match) break;
    let depth = 1;
    let end = match.index + match[0].length;
    while (depth > 0) {
      if (rest[end] === '(') depth += 1;
      if (rest[end] === ')') depth -= 1;
      end += 1;
    }
    const inner = rest.slice(match.index + match[0].length, end - 1);
    const most = topLevelList(inner)
      .map(specificity)
      .reduce(larger, [0, 0, 0] as Specificity);
    for (let index = 0; index < 3; index += 1) total[index]! += most[index]!;
    rest = `${rest.slice(0, match.index)} ${rest.slice(end)}`;
  }
  rest = rest.replace(/\[[^\]]*\]/g, () => {
    total[1] += 1;
    return ' ';
  });
  total[0] += (rest.match(/#[\w-]+/g) ?? []).length;
  total[1] += (rest.match(/\.[\w-]+/g) ?? []).length;
  total[1] += (rest.match(/(?<!:):[\w-]+/g) ?? []).length;
  total[2] += (rest.match(/(?:^|[\s>+~])[a-z][\w-]*/gi) ?? []).length;
  return total;
}

describe('Field variant="read-only" plain and valueTone', () => {
  it('draws a plain value in the warning ink, still a described read-only textbox', () => {
    render(
      <Field
        description="Under the 60% goal"
        descriptionTone="warning"
        label="Fledged"
        plain
        valueTone="warning"
        variant="read-only"
      >
        <input readOnly value="48%" />
      </Field>,
    );
    const input = screen.getByRole('textbox', {
      name: 'Fledged',
      description: 'Under the 60% goal',
    });
    expect(input).toHaveProperty('readOnly', true);
    expect(input.getAttribute('aria-invalid')).toBeNull();
    expect(input.closest('.sw-field')?.className).toMatch(
      / sw-field sw-field-read-only sw-field-plain sw-field-value-warning$/,
    );
    expect(fieldValueTones).toEqual(['text', 'warning']);
  });

  it('adds nothing by default, so a read-only field keeps its filled look', () => {
    render(
      <Field label="Weight of one" variant="read-only">
        <input readOnly value="2.75" />
      </Field>,
    );
    expect(
      screen
        .getByRole('textbox', { name: 'Weight of one' })
        .closest('.sw-field')?.className,
    ).toMatch(/ sw-field sw-field-read-only$/);
  });

  it('takes the defaults on an editable field, so a flag can be passed through', () => {
    render(
      <Field label="Wingspan" plain={false} valueTone="text">
        <input value="31" onChange={() => undefined} />
      </Field>,
    );
    const field = screen
      .getByRole('textbox', { name: 'Wingspan' })
      .closest('.sw-field');
    expect(field?.classList.contains('sw-field-plain')).toBe(false);
    expect(field?.className).not.toMatch(/sw-field-value-/);
  });

  it('fails closed off the read-only variant, on an unknown tone, and on a tone with no words', () => {
    expect(() =>
      render(
        <Field label="Weight" plain>
          <input value="2" onChange={() => undefined} />
        </Field>,
      ),
    ).toThrow('Field plain and valueTone are for variant="read-only"');
    expect(() =>
      render(
        <Field description="Low" label="Weight" valueTone="warning">
          <input value="2" onChange={() => undefined} />
        </Field>,
      ),
    ).toThrow(TypeError);
    expect(() =>
      render(
        <Field
          description="Low"
          label="Weight"
          valueTone={'gold' as never}
          variant="read-only"
        >
          <input readOnly value="2" />
        </Field>,
      ),
    ).toThrow('Unknown Field valueTone: gold');
    for (const description of [undefined, ' '])
      expect(() =>
        render(
          <Field
            description={description}
            label="Weight"
            valueTone="warning"
            variant="read-only"
          >
            <input readOnly value="2" />
          </Field>,
        ),
      ).toThrow('A toned read-only Field needs a description that says why');
  });

  it('generates the plain and warning rules above the read-only look, with their classes catalogued', () => {
    const css = cssFieldClasses();
    expect(css).toMatch(
      // Every input the read-only check accepts (a date or a tel one too).
      /\[data-theme\] \.sw-field-read-only\.sw-field-plain > :is\(input, textarea\):read-only \{\s*background-color: transparent;\s*border-color: transparent;\s*border-inline-width: 0;\s*font-weight: 600;\s*padding-inline: 0;/,
    );
    expect(css).toMatch(
      /@media \(forced-colors: active\) \{\s*\[data-theme\] \.sw-field-read-only\.sw-field-plain > :is\(input, textarea\):read-only \{\s*border-color: Canvas;\s*border-style: solid;/,
    );
    expect(css).toContain(
      `[data-theme] .sw-field-read-only.sw-field-value-warning > :is(input, textarea) {\n  color: ${warningInk};`,
    );
    // One amber: the value and a warning description share the ink.
    expect(warningInk).toBe(
      'color-mix(in srgb, var(--sw-color-warning) 50%, var(--sw-color-text))',
    );
    expect(css).toContain(
      `.sw-field-description-warning {\n  align-items: flex-start;\n  color: ${warningInk};`,
    );
    // Both come after the read-only rule they change.
    const css2 = generateStylesheet();
    expect(css2.indexOf('.sw-field-read-only.sw-field-plain')).toBeGreaterThan(
      css2.indexOf('[data-theme] .sw-field-read-only > :is(input, textarea)'),
    );
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining([
        'sw-field-read-only',
        'sw-field-plain',
        'sw-field-value-warning',
      ]),
    );
    expect(utilityClassCatalog()).not.toContain('sw-field-value-text');
  });

  it('outranks a size’s padding by specificity, not by its place in the sheet', () => {
    const plain =
      '[data-theme] .sw-field-read-only.sw-field-plain > :is(input, textarea):read-only';
    expect(cssFieldClasses()).toContain(`${plain} {`);
    expect(specificity(plain)).toEqual([0, 4, 1]);
    for (const size of ['xs', 'lg']) {
      const sized = `[data-theme] .sw-field-${size} > :is(${typedInputs})`;
      expect(generateStylesheet()).toContain(sized);
      expect(specificity(sized)).toEqual([0, 3, 1]);
    }
    // Without :read-only the plain rule would only tie with them.
    expect(
      specificity(
        '[data-theme] .sw-field-read-only.sw-field-plain > :is(input, textarea)',
      ),
    ).toEqual([0, 3, 1]);
  });

  it('draws a plain textarea too', () => {
    render(
      <Field
        description="Seen from the north hide"
        label="Notes"
        plain
        size="xs"
        variant="read-only"
      >
        <textarea readOnly value="Two pairs on the raft" />
      </Field>,
    );
    const notes = screen.getByRole('textbox', {
      name: 'Notes',
      description: 'Seen from the north hide',
    });
    expect(notes.tagName).toBe('TEXTAREA');
    expect(notes.closest('.sw-field')?.className).toMatch(
      / sw-field-xs sw-field-read-only sw-field-plain$/,
    );
  });

  it('keeps the warning ink at 4.5:1 on every backdrop a read-only value or a warning description sits on, in every palette', () => {
    forEveryTheme((colors, label, theme) => {
      const ink = tintOver(colors.warning, semanticInkShare, colors.text);
      // The grouped canvas is the background itself in dark.
      const grouped =
        theme.colorScheme === 'dark'
          ? colors.background
          : tintOver(colors.muted, groupedCanvasMutedShare, colors.background);
      for (const [where, backdrop] of [
        ['surface', colors.surface],
        ['canvas', colors.background],
        ['grouped canvas', grouped],
        ['subtle fill', colors.subtle],
        ['glass', glassOverBackground(theme)],
      ] as const)
        expect(
          contrastRatio(ink, backdrop),
          `${label} on the ${where}`,
        ).toBeGreaterThanOrEqual(4.5);
    });
  });
});
