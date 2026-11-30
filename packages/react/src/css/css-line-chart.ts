import {
  chartLevelDash,
  chartLevelWidth,
  chartLineWidth,
} from './chart-marks.js';
import {
  chartAreaShare,
  chartBandFill,
  chartComparisonStroke,
} from './chart-tones.js';

/*
 * The marks only a line chart draws, beside the shared plot classes
 * (`css-chart-plot.ts`): the area under the line, a quiet tint of its
 * stroke; a marker's triangle in its tone's stroke; the marker's words in
 * its tone's ink; the comparison series, the line's stroke lighter (mixed
 * into the surface); the level, dashes in its tone's stroke; and a band, a
 * quiet shade of its tone. Forced colours drop the area, draw markers and
 * their words and the level in the text colour, the comparison in the
 * grey text colour, and a band as a dashed outline, apart from the line's
 * highlight colour.
 */
export function cssLineChartClasses(): string {
  return `.sw-chart-area {
  fill: color-mix(in srgb, var(--sw-chart-stroke) ${chartAreaShare * 100}%, transparent);
}

.sw-chart-marker { fill: var(--sw-chart-stroke); }

.sw-chart-comparison {
  fill: none;
  stroke: ${chartComparisonStroke};
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: ${chartLineWidth};
}

.sw-chart-level {
  stroke: var(--sw-chart-stroke);
  stroke-dasharray: ${chartLevelDash};
  stroke-width: ${chartLevelWidth};
}

.sw-chart-band {
  fill: ${chartBandFill};
}

.sw-chart-marker-label {
  fill: var(--sw-chart-ink);
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

@media (forced-colors: active) {
  .sw-chart-area { fill: none; }
  .sw-chart-marker,
  .sw-chart-marker-label { fill: CanvasText; }
  .sw-chart-comparison { stroke: GrayText; }
  .sw-chart-level { stroke: CanvasText; }
  .sw-chart-band { fill: none; stroke: GrayText; stroke-dasharray: ${chartLevelDash}; }
}`;
}

export function lineChartClassCatalog(): string[] {
  return [
    'sw-chart-area',
    'sw-chart-marker',
    'sw-chart-marker-label',
    'sw-chart-comparison',
    'sw-chart-level',
    'sw-chart-band',
  ];
}
