import { cssChartToneClasses } from './chart-tones.js';
import { cssActionBarClasses } from './css-action-bar.js';
import { cssActionMenuClasses } from './css-action-menu.js';
import { cssCommandPaletteClasses } from './css-command-palette.js';
import { cssContextSwitcherClasses } from './css-context-switcher.js';
import { cssAccordionClasses } from './css-accordion.js';
import { cssButtonClasses } from './css-button.js';
import { cssButtonLinkClasses } from './css-button-link.js';
import { cssCalendarButtonClasses } from './css-calendar-button.js';
import { cssDateRangeClasses } from './css-date-range.js';
import { cssFileFieldClasses } from './css-file-field.js';
import { cssPinFieldClasses } from './css-pin-field.js';
import { cssPinStepClasses } from './css-pin-step.js';
import { cssPageFrameClasses } from './css-page-frame.js';
import { cssStepPageClasses } from './css-step-page.js';
import { cssItemGridClasses } from './css-item-grid.js';
import { cssArticleClasses } from './css-article.js';
import { cssDocumentViewerClasses } from './css-document-viewer.js';
import { cssFixtureClasses } from './css-fixture.js';
import { cssScheduleGridClasses } from './css-schedule-grid.js';
import { cssDateToggleClasses } from './css-date-toggle.js';
import { cssListClasses } from './css-list.js';
import { cssMarkdownClasses } from './css-markdown.js';
import { cssCountPillClasses } from './css-count-pill.js';
import { cssBarChartClasses } from './css-bar-chart.js';
import { cssChartLegendClasses } from './css-chart-legend.js';
import { cssLevelGridClasses } from './css-level-grid.js';
import { cssChartPlotClasses } from './css-chart-plot.js';
import { cssLineChartClasses } from './css-line-chart.js';
import { cssDataBarClasses } from './css-data-bar.js';
import { cssPaginationClasses } from './css-pagination.js';
import { cssCheckboxClasses } from './css-checkbox.js';
import { cssRadioGroupClasses } from './css-radio-group.js';
import { cssChromeClasses } from './css-chrome.js';
import { cssNavMenuClasses } from './css-nav-menu.js';
import { cssSectionNavClasses } from './css-section-nav.js';
import { cssAppShellClasses } from './css-app-shell.js';
import { cssDataClasses } from './css-data.js';
import { cssSegmentedClasses } from './css-segmented.js';
import { cssTableClasses } from './css-table.js';
import { cssDateFieldClasses } from './css-date-field.js';
import { cssDateTimeFieldClasses } from './css-date-time-field.js';
import { cssDialogClasses } from './css-dialog.js';
import { cssDialogBandedClasses } from './css-dialog-banded.js';
import { cssDialogFrameClasses } from './css-dialog-frame.js';
import { cssDialogCanvasClasses } from './css-dialog-canvas.js';
import { cssDialogGrabberClasses } from './css-dialog-grabber.js';
import { cssDialogEndClasses } from './css-dialog-end.js';
import { cssDialogTopClasses } from './css-dialog-top.js';
import { cssDialogTabbedClasses } from './css-dialog-tabbed.js';
import { cssComboboxClasses } from './css-combobox.js';
import { cssSelectClasses } from './css-select.js';
import { cssMultiSelectClasses } from './css-multi-select.js';
import { cssSplitClasses } from './css-split.js';
import { cssSwitchClasses } from './css-switch.js';
import { cssTextClasses } from './css-text.js';
import { cssFontMonoClasses } from './css-font-mono.js';
import { cssSkeletonClasses } from './css-skeleton.js';
import { cssEmptyStateClasses } from './css-empty-state.js';
import { cssSpinnerClasses } from './css-spinner.js';
import { cssProgressClasses } from './css-progress.js';
import { cssNoticeClasses } from './css-notice.js';
import { cssGlyphTileClasses } from './css-glyph-tile.js';
import { cssTooltipClasses } from './css-tooltip.js';
import { cssInfoTipClasses } from './css-info-tip.js';
import { cssSeparatorClasses } from './css-separator.js';
import { cssBandClasses } from './css-band.js';
import { cssScreenPreviewClasses } from './css-screen-preview.js';
import { cssKeyCapClasses } from './css-key-cap.js';
import { cssPickListClasses } from './css-pick-list.js';
import { cssWorkstationFrameClasses } from './css-workstation-frame.js';
import { cssHeroClasses } from './css-hero.js';
import { cssPageHeaderClasses } from './css-page-header.js';
import { cssSiteFooterClasses } from './css-site-footer.js';
import { cssSiteHeaderClasses } from './css-site-header.js';
import { cssDocsLayoutClasses } from './css-docs-layout.js';
import { cssStatTileClasses } from './css-stat-tile.js';
import { cssFigureStripClasses } from './css-figure-strip.js';
import { cssStatTileChangeClasses } from './css-stat-tile-change.js';
import { cssFigureChangeClasses } from './css-figure-change.js';
import { cssShelfLabelClasses } from './css-shelf-label.js';
import { cssLabelSheetClasses } from './css-label-sheet.js';
import { cssPaperSheetClasses } from './css-paper-sheet.js';
import { cssDescriptionListClasses } from './css-description-list.js';
import { cssTabsClasses } from './css-tabs.js';
import { cssResponsiveClasses } from './css-responsive.js';
import { cssFilterChipsClasses } from './css-filter-chips.js';
import { cssToolbarClasses } from './css-toolbar.js';
import { cssPeriodPickerClasses } from './css-period-picker.js';
import { cssGridClasses } from './css-grid.js';
import { cssGridSpanClasses } from './css-grid-span.js';
import { cssDenominationGridClasses } from './css-denomination-grid.js';
import { cssFieldClasses } from './css-field.js';
import { cssStepperClasses } from './css-stepper.js';
import { cssStepsClasses } from './css-steps.js';
import { cssTaskListClasses } from './css-task-list.js';
import { cssToastClasses } from './css-toast.js';
import { cssToastCardClasses } from './css-toast-card.js';
import { cssBoxBorderClasses } from './css-box-border.js';
import { cssDensityClasses } from './css-density.js';
import { cssPopupHostRules } from './stacking.js';

/*
 * Reduce Transparency swaps every glass surface for the solid surface. It is
 * emitted after every component rule: at equal specificity the later rule wins,
 * so a glass rule emitted after this block would keep its blur.
 */
function reducedTransparencyRules(): string {
  return `@media (prefers-reduced-transparency: reduce) {
  .sw-card-glass,
  .sw-app-header,
  .sw-action-bar,
  .sw-steps-item,
  .sw-badge-neutral,
  .sw-segmented,
  .sw-table-sticky thead :is(th, td),
  .sw-table .sw-table-footer-sticky :is(th, td),
  .sw-denomination-strip .sw-denomination-label,
  .sw-denomination-strip thead .sw-denomination-corner:first-child,
  .sw-bar-chart-track,
  .sw-dialog,
  .sw-accordion,
  .sw-select-list,
  .sw-action-menu-list,
  .sw-multi-select-panel,
  .sw-combobox-popup,
  .sw-date-field-calendar,
  .sw-toast {
    background: var(--sw-color-surface);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}`;
}

export function cssComponentClasses(): string {
  return `.sw-card {
  border-radius: var(--sw-radius-lg);
  color: var(--sw-color-text);
}

.sw-card-glass {
  background: var(--sw-glass-fill);
  border: 1px solid var(--sw-glass-border);
  box-shadow: inset 0 1px 0 var(--sw-glass-specular);
  backdrop-filter: blur(var(--sw-glass-blur)) saturate(var(--sw-glass-saturate));
  -webkit-backdrop-filter: blur(var(--sw-glass-blur)) saturate(var(--sw-glass-saturate));
}

${cssPopupHostRules()}

.sw-card-outlined {
  background: var(--sw-color-surface);
  border: 1px solid var(--sw-color-border);
}

.sw-card-elevated {
  background: var(--sw-color-surface);
  border-color: transparent;
  box-shadow: var(--sw-elevation-sm);
}

/* Plain information on a quiet fill, apart from rows that press. */
.sw-card-filled {
  background: var(--sw-color-subtle);
}

.sw-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sw-tabular {
  font-variant-numeric: tabular-nums;
}

${cssTextClasses()}

${cssFontMonoClasses()}

${cssButtonClasses()}

${cssButtonLinkClasses()}

${cssKeyCapClasses()}

${cssCheckboxClasses()}

${cssRadioGroupClasses()}

${cssDataClasses()}

${cssSegmentedClasses()}

${cssTableClasses()}

${cssDateFieldClasses()}

${cssDateTimeFieldClasses()}

${cssCalendarButtonClasses()}

${cssDateToggleClasses()}

${cssDateRangeClasses()}

${cssListClasses()}

${cssFixtureClasses()}

${cssScheduleGridClasses()}

${cssFileFieldClasses()}

${cssArticleClasses()}

${cssDocumentViewerClasses()}

${cssMarkdownClasses()}

${cssCountPillClasses()}

${cssBarChartClasses()}

${cssDataBarClasses()}

${cssChartToneClasses()}

${cssChartLegendClasses()}

${cssLevelGridClasses()}

${cssChartPlotClasses()}

${cssLineChartClasses()}

${cssPaginationClasses()}

${cssChromeClasses()}

${cssSectionNavClasses()}

${cssNavMenuClasses()}

${cssBandClasses()}

${cssScreenPreviewClasses()}

${cssHeroClasses()}

${cssPageHeaderClasses()}

${cssSiteFooterClasses()}

${cssSiteHeaderClasses()}

${cssDocsLayoutClasses()}

${cssAppShellClasses()}

${cssWorkstationFrameClasses()}

${cssPageFrameClasses()}

${cssStepPageClasses()}

${cssDialogClasses()}

${cssDialogFrameClasses()}

${cssDialogBandedClasses()}

${cssDialogCanvasClasses()}

${cssDialogGrabberClasses()}

${cssDialogEndClasses()}

${cssDialogTopClasses()}

${cssDialogTabbedClasses()}

${cssAccordionClasses()}

${cssSelectClasses()}

${cssActionMenuClasses()}

${cssItemGridClasses()}

${cssContextSwitcherClasses()}

${cssCommandPaletteClasses()}

${cssComboboxClasses()}
${cssMultiSelectClasses()}

${cssPickListClasses()}

${cssActionBarClasses()}

${cssSwitchClasses()}

${cssSpinnerClasses()}

${cssSkeletonClasses()}

${cssEmptyStateClasses()}

${cssProgressClasses()}

${cssNoticeClasses()}

${cssGlyphTileClasses()}

${cssTooltipClasses()}

${cssInfoTipClasses()}

${cssSeparatorClasses()}

${cssStatTileClasses()}
${cssStatTileChangeClasses()}

${cssFigureChangeClasses()}

${cssShelfLabelClasses()}

${cssLabelSheetClasses()}

${cssPaperSheetClasses()}

${cssFigureStripClasses()}

${cssDescriptionListClasses()}

${cssTabsClasses()}

${cssFilterChipsClasses()}

${cssToolbarClasses()}

${cssPeriodPickerClasses()}

${cssGridClasses()}
${cssGridSpanClasses()}
${cssDenominationGridClasses()}

${cssFieldClasses()}

${cssStepperClasses()}

${cssPinFieldClasses()}

${cssPinStepClasses()}

${cssStepsClasses()}

${cssTaskListClasses()}

${cssSplitClasses()}

${cssToastClasses()}

${cssToastCardClasses()}

${cssResponsiveClasses()}

${cssBoxBorderClasses()}

${cssDensityClasses()}

${reducedTransparencyRules()}`;
}
