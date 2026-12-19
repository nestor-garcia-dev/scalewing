import {
  cardVariants,
  darkTheme,
  lightTheme,
  typographyVariants,
} from '@scalewing/tokens';

import { chartToneClassCatalog } from './chart-tones.js';
import { actionBarClassCatalog } from './css-action-bar.js';
import { actionMenuClassCatalog } from './css-action-menu.js';
import { keyCapClassCatalog } from './css-key-cap.js';
import { pickListClassCatalog } from './css-pick-list.js';
import { workstationFrameClassCatalog } from './css-workstation-frame.js';
import { commandPaletteClassCatalog } from './css-command-palette.js';
import { contextSwitcherClassCatalog } from './css-context-switcher.js';
import { accordionClassCatalog } from './css-accordion.js';
import { switchClassCatalog } from './css-switch.js';
import { dateFieldClassCatalog } from './css-date-field.js';
import { dateTimeFieldClassCatalog } from './css-date-time-field.js';
import { calendarButtonClassCatalog } from './css-calendar-button.js';
import { dateRangeClassCatalog } from './css-date-range.js';
import { fileFieldClassCatalog } from './css-file-field.js';
import { pinFieldClassCatalog } from './css-pin-field.js';
import { pinStepClassCatalog } from './css-pin-step.js';
import { pageFrameClassCatalog } from './css-page-frame.js';
import { stepPageClassCatalog } from './css-step-page.js';
import { itemGridClassCatalog } from './css-item-grid.js';
import { articleClassCatalog } from './css-article.js';
import { documentViewerClassCatalog } from './css-document-viewer.js';
import { fixtureClassCatalog } from './css-fixture.js';
import { scheduleGridClassCatalog } from './css-schedule-grid.js';
import { dateToggleClassCatalog } from './css-date-toggle.js';
import { listClassCatalog } from './css-list.js';
import { markdownClassCatalog } from './css-markdown.js';
import { countPillClassCatalog } from './css-count-pill.js';
import { checkboxClassCatalog } from './css-checkbox.js';
import { radioGroupClassCatalog } from './css-radio-group.js';
import { skeletonClassCatalog } from './css-skeleton.js';
import { emptyStateClassCatalog } from './css-empty-state.js';
import { spinnerClassCatalog } from './css-spinner.js';
import { progressClassCatalog } from './css-progress.js';
import { noticeClassCatalog } from './css-notice.js';
import { glyphTileClassCatalog } from './css-glyph-tile.js';
import { tooltipClassCatalog } from './css-tooltip.js';
import { infoTipClassCatalog } from './css-info-tip.js';
import { separatorClassCatalog } from './css-separator.js';
import { bandClassCatalog } from './css-band.js';
import { screenPreviewClassCatalog } from './css-screen-preview.js';
import { heroClassCatalog } from './css-hero.js';
import { pageHeaderClassCatalog } from './css-page-header.js';
import { siteFooterClassCatalog } from './css-site-footer.js';
import { siteHeaderClassCatalog } from './css-site-header.js';
import { docsLayoutClassCatalog } from './css-docs-layout.js';
import { statTileClassCatalog } from './css-stat-tile.js';
import { figureStripClassCatalog } from './css-figure-strip.js';
import { statTileChangeClassCatalog } from './css-stat-tile-change.js';
import { figureChangeClassCatalog } from './css-figure-change.js';
import { shelfLabelClassCatalog } from './css-shelf-label.js';
import { labelSheetClassCatalog } from './css-label-sheet.js';
import { paperSheetClassCatalog } from './css-paper-sheet.js';
import { descriptionListClassCatalog } from './css-description-list.js';
import { tabsClassCatalog } from './css-tabs.js';
import { responsiveClassCatalog } from './css-responsive.js';
import { filterChipsClassCatalog } from './css-filter-chips.js';
import { toolbarClassCatalog } from './css-toolbar.js';
import { periodPickerClassCatalog } from './css-period-picker.js';
import { fontMonoClassCatalog } from './css-font-mono.js';
import { gridClassCatalog } from './css-grid.js';
import { gridSpanClassCatalog } from './css-grid-span.js';
import { denominationGridClassCatalog } from './css-denomination-grid.js';
import { scrollRegionClassCatalog } from './css-scroll-region.js';
import { fieldClassCatalog } from './css-field.js';
import { stepperClassCatalog } from './css-stepper.js';
import { stepsClassCatalog } from './css-steps.js';
import { taskListClassCatalog } from './css-task-list.js';
import { boxBorderClassCatalog } from './css-box-border.js';
import { boxLinkClassCatalog } from './css-box-link.js';
import { cssComponentClasses } from './css-components.js';
import { buttonClassCatalog } from './css-button.js';
import { buttonLinkClassCatalog } from './css-button-link.js';
import { barChartClassCatalog } from './css-bar-chart.js';
import { chartLegendClassCatalog } from './css-chart-legend.js';
import { levelGridClassCatalog } from './css-level-grid.js';
import { chartPlotClassCatalog } from './css-chart-plot.js';
import { lineChartClassCatalog } from './css-line-chart.js';
import { dataBarClassCatalog } from './css-data-bar.js';
import { paginationClassCatalog } from './css-pagination.js';
import { dataClassCatalog } from './css-data.js';
import { segmentedClassCatalog } from './css-segmented.js';
import { tableClassCatalog } from './css-table.js';
import { chromeClassCatalog } from './css-chrome.js';
import { navMenuClassCatalog } from './css-nav-menu.js';
import { sectionNavClassCatalog } from './css-section-nav.js';
import { appShellClassCatalog } from './css-app-shell.js';
import { dialogClassCatalog } from './css-dialog.js';
import { dialogBandedClassCatalog } from './css-dialog-banded.js';
import { dialogFrameClassCatalog } from './css-dialog-frame.js';
import { dialogCanvasClassCatalog } from './css-dialog-canvas.js';
import { dialogGrabberClassCatalog } from './css-dialog-grabber.js';
import { dialogEndClassCatalog } from './css-dialog-end.js';
import { dialogTopClassCatalog } from './css-dialog-top.js';
import { dialogTabbedClassCatalog } from './css-dialog-tabbed.js';
import { selectClassCatalog } from './css-select.js';
import { multiSelectClassCatalog } from './css-multi-select.js';
import { comboboxClassCatalog } from './css-combobox.js';
import { splitClassCatalog } from './css-split.js';
import { toastClassCatalog } from './css-toast.js';
import { toastCardClassCatalog } from './css-toast-card.js';
import { cssDocumentCanvas } from './css-document.js';
import { textClampClassCatalog } from './css-text.js';
import { cssPaletteAttributes } from './css-palettes.js';
import { cssUtilities } from './css-utilities.js';
import { cssVariables } from './css-variables.js';
import {
  gapClassNames,
  layoutClassNames,
  paddingClassNames,
} from './spacing-classes.js';

export function utilityClassCatalog(): string[] {
  return [
    ...paddingClassNames(),
    ...gapClassNames(),
    ...layoutClassNames,
    'sw-card',
    ...cardVariants.map((variant) => `sw-card-${variant}`),
    'sw-truncate',
    'sw-text-align-start',
    'sw-text-align-center',
    'sw-text-align-end',
    'sw-tabular',
    ...Object.keys(typographyVariants).map((name) => `sw-text-${name}`),
    ...textClampClassCatalog(),
    ...buttonClassCatalog(),
    ...buttonLinkClassCatalog(),
    ...dataClassCatalog(),
    ...segmentedClassCatalog(),
    ...tableClassCatalog(),
    ...scrollRegionClassCatalog(),
    ...barChartClassCatalog(),
    ...dataBarClassCatalog(),
    ...chartToneClassCatalog(),
    ...chartLegendClassCatalog(),
    ...levelGridClassCatalog(),
    ...chartPlotClassCatalog(),
    ...lineChartClassCatalog(),
    ...paginationClassCatalog(),
    ...chromeClassCatalog(),
    ...sectionNavClassCatalog(),
    ...navMenuClassCatalog(),
    ...appShellClassCatalog(),
    ...dialogClassCatalog(),
    ...dialogFrameClassCatalog(),
    ...dialogBandedClassCatalog(),
    ...dialogCanvasClassCatalog(),
    ...dialogGrabberClassCatalog(),
    ...dialogEndClassCatalog(),
    ...dialogTopClassCatalog(),
    ...dialogTabbedClassCatalog(),
    ...accordionClassCatalog(),
    ...selectClassCatalog(),
    ...actionMenuClassCatalog(),
    ...itemGridClassCatalog(),
    ...contextSwitcherClassCatalog(),
    ...commandPaletteClassCatalog(),
    ...multiSelectClassCatalog(),
    ...comboboxClassCatalog(),
    ...keyCapClassCatalog(),
    ...pickListClassCatalog(),
    ...workstationFrameClassCatalog(),
    ...pageFrameClassCatalog(),
    ...stepPageClassCatalog(),
    ...actionBarClassCatalog(),
    ...switchClassCatalog(),
    ...dateFieldClassCatalog(),
    ...dateTimeFieldClassCatalog(),
    ...calendarButtonClassCatalog(),
    ...dateRangeClassCatalog(),
    ...listClassCatalog(),
    ...fixtureClassCatalog(),
    ...scheduleGridClassCatalog(),
    ...dateToggleClassCatalog(),
    ...fileFieldClassCatalog(),
    ...articleClassCatalog(),
    ...documentViewerClassCatalog(),
    ...markdownClassCatalog(),
    ...countPillClassCatalog(),
    ...checkboxClassCatalog(),
    ...radioGroupClassCatalog(),
    ...spinnerClassCatalog(),
    ...skeletonClassCatalog(),
    ...emptyStateClassCatalog(),
    ...progressClassCatalog(),
    ...noticeClassCatalog(),
    ...glyphTileClassCatalog(),
    ...tooltipClassCatalog(),
    ...infoTipClassCatalog(),
    ...separatorClassCatalog(),
    ...bandClassCatalog(),
    ...screenPreviewClassCatalog(),
    ...heroClassCatalog(),
    ...pageHeaderClassCatalog(),
    ...siteFooterClassCatalog(),
    ...siteHeaderClassCatalog(),
    ...docsLayoutClassCatalog(),
    ...statTileClassCatalog(),
    ...figureStripClassCatalog(),
    ...statTileChangeClassCatalog(),
    ...figureChangeClassCatalog(),
    ...shelfLabelClassCatalog(),
    ...labelSheetClassCatalog(),
    ...paperSheetClassCatalog(),
    ...descriptionListClassCatalog(),
    ...tabsClassCatalog(),
    ...filterChipsClassCatalog(),
    ...toolbarClassCatalog(),
    ...periodPickerClassCatalog(),
    ...fontMonoClassCatalog(),
    ...gridClassCatalog(),
    ...gridSpanClassCatalog(),
    ...denominationGridClassCatalog(),
    ...fieldClassCatalog(),
    ...stepperClassCatalog(),
    ...pinFieldClassCatalog(),
    ...pinStepClassCatalog(),
    ...stepsClassCatalog(),
    ...taskListClassCatalog(),
    ...splitClassCatalog(),
    ...toastClassCatalog(),
    ...toastCardClassCatalog(),
    ...responsiveClassCatalog(),
    ...boxBorderClassCatalog(),
    ...boxLinkClassCatalog(),
  ];
}

export {
  generatePaletteStylesheet,
  paletteStylesheetIds,
} from './css-palettes.js';

export function generateStylesheet(): string {
  return `/* Generated by @scalewing/tokens. Do not edit by hand. */
${cssVariables(lightTheme, darkTheme)}

${cssPaletteAttributes()}

${cssDocumentCanvas()}

${cssUtilities()}

${cssComponentClasses()}
`;
}
