import { ActionMenuSection } from './sections/action-menu.js';
import { PickListSection } from './sections/pick-list.js';
import { WorkingLineSection } from './sections/working-line.js';
import { WorkstationFrameSection } from './sections/workstation-frame.js';
import { CommandPaletteSection } from './sections/command-palette.js';
import { BandSection } from './sections/band.js';
import { HeroSection } from './sections/hero.js';
import { ScreenPreviewSection } from './sections/screen-preview.js';
import { SiteFooterSection } from './sections/site-footer.js';
import { SiteHeaderSection } from './sections/site-header.js';
import { SiteHeaderSearchSection } from './sections/site-header-search.js';
import { DocsLayoutSection } from './sections/docs-layout.js';
import { ContextSwitcherSection } from './sections/context-switcher.js';
import { FileFieldSection } from './sections/file-field.js';
import { PinFieldSection } from './sections/pin-field.js';
import { PinStepSection } from './sections/pin-step.js';
import { DocumentViewerSection } from './sections/document-viewer.js';
import { SwitchSection } from './sections/switch.js';
import { ActionBarSection } from './sections/action-bar.js';
import { DateFieldSection } from './sections/date-field.js';
import { DateTimeFieldSection } from './sections/date-time-field.js';
import { FigureChangeSection } from './sections/figure-change.js';
import { TableRowNotesSection } from './sections/table-row-notes.js';
import { DataTableSelectionSection } from './sections/data-table-selection.js';
import { ShelfLabelSection } from './sections/shelf-label.js';
import { LabelSheetSection } from './sections/label-sheet.js';
import { PaperSheetSection } from './sections/paper-sheet.js';
import { ButtonLinkSection } from './sections/button-link.js';
import { CalendarButtonSection } from './sections/calendar-button.js';
import { DateRangeButtonSection } from './sections/date-range-button.js';
import { CheckboxSection } from './sections/checkbox.js';
import { PasteRowsSection } from './sections/paste-rows.js';
import { TableSelectionSection } from './sections/table-selection.js';
import { DialogEndSection } from './sections/dialog-end.js';
import { RadioGroupSection } from './sections/radio-group.js';
import { ChoiceDensitySection } from './sections/choice-density.js';
import { CurrentRowMarksSection } from './sections/current-row-marks.js';
import { PageFrameSection } from './sections/page-frame.js';
import { StepPageSection } from './sections/step-page.js';
import { ItemGridSection } from './sections/item-grid.js';
import { FieldNumericSection } from './sections/field-numeric.js';
import { FieldReadOnlyPlainSection } from './sections/field-read-only-plain.js';
import { DialogTopSection } from './sections/dialog-top.js';
import { DialogTabsSection } from './sections/dialog-tabs.js';
import { RowActionsSection } from './sections/row-actions.js';
import { StepsCompleteSection } from './sections/steps-complete.js';
import { SpinnerSection } from './sections/spinner.js';
import { SkeletonSection } from './sections/skeleton.js';
import { LiveRegionSection } from './sections/live-region.js';
import { SelectDisabledSection } from './sections/select-disabled.js';
import { EmptyStateSection } from './sections/empty-state.js';
import { MessageCardSection } from './sections/message-card.js';
import { ProgressSection } from './sections/progress.js';
import { NoticeSection } from './sections/notice.js';
import { GlyphTileSection } from './sections/glyph-tile.js';
import { TooltipSection } from './sections/tooltip.js';
import { InfoTipSection } from './sections/info-tip.js';
import { SeparatorSection } from './sections/separator.js';
import { ArticleSection } from './sections/article.js';
import { MarkdownViewSection } from './sections/markdown-view.js';
import { ResponsiveVisibilitySection } from './sections/responsive-visibility.js';
import { FilterChipsSection } from './sections/filter-chips.js';
import { FilterChipsNeutralSection } from './sections/filter-chips-neutral.js';
import { BadgeAppearanceSection } from './sections/badge-appearance.js';
import { TableFlushSection } from './sections/table-flush.js';
import { DataTableSection } from './sections/data-table.js';
import { LineChartFitSection } from './sections/line-chart-fit.js';
import { ListRowFactsSection } from './sections/list-row-facts.js';
import { ToolbarSection } from './sections/toolbar.js';
import { PeriodPickerSection } from './sections/period-picker.js';
import { FigureStripSection } from './sections/figure-strip.js';
import { FilterChipsRowSection } from './sections/filter-chips-row.js';
import { DenominationGridSection } from './sections/denomination-grid.js';
import { type ComponentType } from 'react';

import { AccordionSection } from './sections/accordion.js';
import { AppHeaderSection } from './sections/app-header.js';
import { AppHeaderControlRowSection } from './sections/app-header-control-row.js';
import { AppShellSection } from './sections/app-shell.js';
import { BadgeSection } from './sections/badge.js';
import { BarChartSection } from './sections/bar-chart.js';
import { ChartLegendSection } from './sections/chart-legend.js';
import { LevelGridSection } from './sections/level-grid.js';
import { ColumnChartSection } from './sections/column-chart.js';
import { LineChartSection } from './sections/line-chart.js';
import { DataBarSection } from './sections/data-bar.js';
import { ButtonGroupSection } from './sections/button-group.js';
import { ButtonSection } from './sections/button.js';
import { CanvasSection } from './sections/canvas.js';
import { ThemeFrameSection } from './sections/theme-frame.js';
import { DisplayFaceSection } from './sections/display-face.js';
import { CardSection } from './sections/card.js';
import { DialogSection } from './sections/dialog.js';
import { ToastSection } from './sections/toast.js';
import { FieldSection } from './sections/field.js';
import { QuietControlsSection } from './sections/quiet-controls.js';
import { StepperSection } from './sections/stepper.js';
import { StepsSection } from './sections/steps.js';
import { TaskListSection } from './sections/task-list.js';
import { FoundationsSection } from './sections/foundations.js';
import { GridSection } from './sections/grid.js';
import { LayoutSection } from './sections/layout.js';
import { LinkSection } from './sections/link.js';
import { NavSection } from './sections/nav.js';
import { NavMenuSection } from './sections/nav-menu.js';
import { SectionNavSection } from './sections/section-nav.js';
import { PalettesSection } from './sections/palettes.js';
import { SegmentedControlSection } from './sections/segmented-control.js';
import { StatTileSection } from './sections/stat-tile.js';
import {
  DescriptionListSection,
  DescriptionListTermWidthSection,
} from './sections/description-list.js';
import { ListGroupSection } from './sections/list-group.js';
import { PersonPickerSection } from './sections/person-picker.js';
import { FixtureCardSection } from './sections/fixture-card.js';
import { FixtureRowSection } from './sections/fixture-row.js';
import { FixtureRowScoreSection } from './sections/fixture-row-score.js';
import { ScheduleGridSection } from './sections/schedule-grid.js';
import { DateToggleCalendarSection } from './sections/date-toggle-calendar.js';
import { TabsSection } from './sections/tabs.js';
import { SelectSection } from './sections/select.js';
import { MultiSelectSection } from './sections/multi-select.js';
import { ComboboxSection } from './sections/combobox.js';
import { SplitSection } from './sections/split.js';
import { TableSection } from './sections/table.js';
import { PaginationSection } from './sections/pagination.js';
import { TextSection } from './sections/text.js';
import { ThemeProviderSection } from './sections/theme-provider.js';
import { DensitySection } from './sections/density.js';
import { PageHeaderSection } from './sections/page-header.js';
import { FixtureGroupSidesSection } from './sections/fixture-group-sides.js';

export const catalogGroups = [
  { id: 'foundations', label: 'Foundations' },
  { id: 'layout', label: 'Layout' },
  { id: 'content', label: 'Content' },
  { id: 'controls', label: 'Controls' },
  { id: 'data', label: 'Data' },
  { id: 'chrome', label: 'Chrome' },
] as const;

export type CatalogGroupId = (typeof catalogGroups)[number]['id'];

type CatalogItem = {
  id: string;
  label: string;
  group: CatalogGroupId;
  Section: ComponentType;
};

export const catalog = [
  {
    id: 'theme-provider',
    label: 'ThemeProvider',
    group: 'foundations',
    Section: ThemeProviderSection,
  },
  {
    id: 'density',
    label: 'ThemeProvider density',
    group: 'foundations',
    Section: DensitySection,
  },
  {
    id: 'canvas',
    label: 'Canvas',
    group: 'foundations',
    Section: CanvasSection,
  },
  {
    id: 'theme-frame',
    label: 'ThemeProvider frame',
    group: 'foundations',
    Section: ThemeFrameSection,
  },
  {
    id: 'display-face',
    label: 'ThemeProvider displayFace',
    group: 'foundations',
    Section: DisplayFaceSection,
  },
  {
    id: 'palettes',
    label: 'Palettes',
    group: 'foundations',
    Section: PalettesSection,
  },
  {
    id: 'foundations',
    label: 'Foundations',
    group: 'foundations',
    Section: FoundationsSection,
  },
  { id: 'layout', label: 'Layout', group: 'layout', Section: LayoutSection },
  { id: 'grid', label: 'Grid', group: 'layout', Section: GridSection },
  { id: 'split', label: 'Split', group: 'layout', Section: SplitSection },
  { id: 'text', label: 'Text', group: 'content', Section: TextSection },
  { id: 'card', label: 'Card', group: 'content', Section: CardSection },
  {
    id: 'accordion',
    label: 'Accordion',
    group: 'content',
    Section: AccordionSection,
  },
  { id: 'button', label: 'Button', group: 'controls', Section: ButtonSection },
  {
    id: 'button-link',
    label: 'ButtonLink',
    group: 'controls',
    Section: ButtonLinkSection,
  },
  {
    id: 'button-group',
    label: 'ButtonGroup',
    group: 'controls',
    Section: ButtonGroupSection,
  },
  {
    id: 'action-bar',
    label: 'ActionBar',
    group: 'controls',
    Section: ActionBarSection,
  },
  { id: 'badge', label: 'Badge', group: 'controls', Section: BadgeSection },
  {
    id: 'badge-appearance',
    label: 'Badge appearance',
    group: 'controls',
    Section: BadgeAppearanceSection,
  },
  {
    id: 'segmented-control',
    label: 'SegmentedControl',
    group: 'controls',
    Section: SegmentedControlSection,
  },
  { id: 'tabs', label: 'Tabs', group: 'controls', Section: TabsSection },
  { id: 'field', label: 'Field', group: 'controls', Section: FieldSection },
  {
    id: 'file-field',
    label: 'FileField',
    group: 'controls',
    Section: FileFieldSection,
  },
  {
    id: 'stepper',
    label: 'Stepper',
    group: 'controls',
    Section: StepperSection,
  },
  {
    id: 'pin-field',
    label: 'PinField',
    group: 'controls',
    Section: PinFieldSection,
  },
  {
    id: 'pin-step',
    label: 'PinStep',
    group: 'controls',
    Section: PinStepSection,
  },
  { id: 'steps', label: 'Steps', group: 'controls', Section: StepsSection },
  {
    id: 'steps-complete',
    label: 'Steps: complete',
    group: 'controls',
    Section: StepsCompleteSection,
  },
  { id: 'select', label: 'Select', group: 'controls', Section: SelectSection },
  {
    id: 'select-disabled',
    label: 'Select disabled',
    group: 'controls',
    Section: SelectDisabledSection,
  },
  {
    id: 'quiet-controls',
    label: 'Quiet controls and options with figures',
    group: 'controls',
    Section: QuietControlsSection,
  },
  {
    id: 'working-line',
    label: 'The working line',
    group: 'controls',
    Section: WorkingLineSection,
  },
  {
    id: 'combobox',
    label: 'Combobox',
    group: 'controls',
    Section: ComboboxSection,
  },
  {
    id: 'multi-select',
    label: 'MultiSelect',
    group: 'controls',
    Section: MultiSelectSection,
  },
  {
    id: 'action-menu',
    label: 'ActionMenu',
    group: 'controls',
    Section: ActionMenuSection,
  },
  {
    id: 'context-switcher',
    label: 'ContextSwitcher',
    group: 'controls',
    Section: ContextSwitcherSection,
  },
  {
    id: 'pick-list',
    label: 'PickList',
    group: 'controls',
    Section: PickListSection,
  },
  {
    id: 'command-palette',
    label: 'CommandPalette',
    group: 'controls',
    Section: CommandPaletteSection,
  },
  { id: 'switch', label: 'Switch', group: 'controls', Section: SwitchSection },
  {
    id: 'spinner',
    label: 'Spinner',
    group: 'controls',
    Section: SpinnerSection,
  },
  {
    id: 'skeleton',
    label: 'Skeleton',
    group: 'controls',
    Section: SkeletonSection,
  },
  {
    id: 'live-region',
    label: 'LiveRegion',
    group: 'controls',
    Section: LiveRegionSection,
  },
  {
    id: 'empty-state',
    label: 'EmptyState',
    group: 'controls',
    Section: EmptyStateSection,
  },
  {
    id: 'message-card',
    label: 'MessageCard',
    group: 'controls',
    Section: MessageCardSection,
  },
  {
    id: 'progress',
    label: 'Progress',
    group: 'controls',
    Section: ProgressSection,
  },
  {
    id: 'task-list',
    label: 'TaskList',
    group: 'controls',
    Section: TaskListSection,
  },
  {
    id: 'glyph-tile',
    label: 'GlyphTile',
    group: 'content',
    Section: GlyphTileSection,
  },
  {
    id: 'notice',
    label: 'Notice',
    group: 'content',
    Section: NoticeSection,
  },
  {
    id: 'filter-chips',
    label: 'FilterChips',
    group: 'controls',
    Section: FilterChipsSection,
  },
  {
    id: 'toolbar',
    label: 'Toolbar',
    group: 'controls',
    Section: ToolbarSection,
  },
  {
    id: 'period-picker',
    label: 'PeriodPicker',
    group: 'controls',
    Section: PeriodPickerSection,
  },
  {
    id: 'filter-chips-neutral',
    label: 'FilterChips neutral and size',
    group: 'controls',
    Section: FilterChipsNeutralSection,
  },
  {
    id: 'filter-chips-row',
    label: 'FilterChipsRow',
    group: 'controls',
    Section: FilterChipsRowSection,
  },
  { id: 'band', label: 'Band', group: 'layout', Section: BandSection },
  { id: 'hero', label: 'Hero', group: 'layout', Section: HeroSection },
  {
    id: 'page-header',
    label: 'PageHeader',
    group: 'layout',
    Section: PageHeaderSection,
  },
  {
    id: 'screen-preview',
    label: 'ScreenPreview',
    group: 'content',
    Section: ScreenPreviewSection,
  },
  {
    id: 'separator',
    label: 'Separator',
    group: 'content',
    Section: SeparatorSection,
  },
  {
    id: 'article',
    label: 'Article',
    group: 'content',
    Section: ArticleSection,
  },
  {
    id: 'markdown-view',
    label: 'MarkdownView',
    group: 'content',
    Section: MarkdownViewSection,
  },
  {
    id: 'responsive-visibility',
    label: 'Responsive visibility',
    group: 'layout',
    Section: ResponsiveVisibilitySection,
  },
  {
    id: 'tooltip',
    label: 'Tooltip',
    group: 'controls',
    Section: TooltipSection,
  },
  {
    id: 'info-tip',
    label: 'InfoTip',
    group: 'controls',
    Section: InfoTipSection,
  },
  {
    id: 'radio-group',
    label: 'RadioGroup',
    group: 'controls',
    Section: RadioGroupSection,
  },
  {
    id: 'choice-rows',
    label: 'Choice rows: focus and density',
    group: 'controls',
    Section: ChoiceDensitySection,
  },
  {
    id: 'current-row-marks',
    label: 'Current rows: one tint',
    group: 'controls',
    Section: CurrentRowMarksSection,
  },
  {
    id: 'field-numeric',
    label: 'Field: numeric and lg',
    group: 'controls',
    Section: FieldNumericSection,
  },
  {
    id: 'field-read-only-plain',
    label: 'Field: plain read-only value and tone',
    group: 'controls',
    Section: FieldReadOnlyPlainSection,
  },
  {
    id: 'dialog-top',
    label: 'Dialog: top placement and footer start',
    group: 'controls',
    Section: DialogTopSection,
  },
  {
    id: 'dialog-tabs',
    label: 'Dialog: tabs and fill height',
    group: 'controls',
    Section: DialogTabsSection,
  },
  {
    id: 'checkbox',
    label: 'Checkbox',
    group: 'controls',
    Section: CheckboxSection,
  },
  {
    id: 'date-field',
    label: 'DateField',
    group: 'controls',
    Section: DateFieldSection,
  },
  {
    id: 'date-time-field',
    label: 'DateTimeField',
    group: 'controls',
    Section: DateTimeFieldSection,
  },
  {
    id: 'calendar-button',
    label: 'CalendarButton',
    group: 'controls',
    Section: CalendarButtonSection,
  },
  {
    id: 'date-toggle-calendar',
    label: 'DateToggleCalendar',
    group: 'controls',
    Section: DateToggleCalendarSection,
  },
  {
    id: 'date-range-button',
    label: 'DateRangeButton',
    group: 'controls',
    Section: DateRangeButtonSection,
  },
  { id: 'dialog', label: 'Dialog', group: 'controls', Section: DialogSection },
  {
    id: 'dialog-end',
    label: 'Dialog side panel',
    group: 'controls',
    Section: DialogEndSection,
  },
  {
    id: 'paste-rows',
    label: 'PasteRows',
    group: 'controls',
    Section: PasteRowsSection,
  },
  { id: 'toast', label: 'Toast', group: 'controls', Section: ToastSection },
  {
    id: 'stat-tile',
    label: 'StatTile',
    group: 'data',
    Section: StatTileSection,
  },
  {
    id: 'list-group',
    label: 'ListGroup',
    group: 'data',
    Section: ListGroupSection,
  },
  {
    id: 'figure-strip',
    label: 'FigureStrip',
    group: 'data',
    Section: FigureStripSection,
  },
  {
    id: 'figure-change',
    label: 'FigureChange',
    group: 'data',
    Section: FigureChangeSection,
  },
  {
    id: 'list-row-facts',
    label: 'ListRow facts and columns',
    group: 'data',
    Section: ListRowFactsSection,
  },
  {
    id: 'person-picker',
    label: 'PersonPicker',
    group: 'data',
    Section: PersonPickerSection,
  },
  {
    id: 'fixture-row',
    label: 'FixtureRow',
    group: 'data',
    Section: FixtureRowSection,
  },
  {
    id: 'fixture-group-sides',
    label: 'FixtureGroup sides',
    group: 'data',
    Section: FixtureGroupSidesSection,
  },
  {
    id: 'fixture-row-score',
    label: 'FixtureRow score',
    group: 'data',
    Section: FixtureRowScoreSection,
  },
  {
    id: 'fixture-card',
    label: 'FixtureCard',
    group: 'data',
    Section: FixtureCardSection,
  },
  {
    id: 'schedule-grid',
    label: 'ScheduleGrid',
    group: 'data',
    Section: ScheduleGridSection,
  },
  {
    id: 'document-viewer',
    label: 'DocumentViewer',
    group: 'data',
    Section: DocumentViewerSection,
  },
  {
    id: 'description-list',
    label: 'DescriptionList',
    group: 'data',
    Section: DescriptionListSection,
  },
  {
    id: 'description-list-term-width',
    label: 'DescriptionList termWidth',
    group: 'data',
    Section: DescriptionListTermWidthSection,
  },
  { id: 'table', label: 'Table', group: 'data', Section: TableSection },
  {
    id: 'table-flush',
    label: 'Table flush and group headers',
    group: 'data',
    Section: TableFlushSection,
  },
  {
    id: 'data-table',
    label: 'DataTable',
    group: 'data',
    Section: DataTableSection,
  },
  {
    id: 'row-actions',
    label: 'Row actions and status',
    group: 'data',
    Section: RowActionsSection,
  },
  {
    id: 'table-selection',
    label: 'Table selection',
    group: 'data',
    Section: TableSelectionSection,
  },
  {
    id: 'table-row-notes',
    label: 'Table: row notes and nested rows',
    group: 'data',
    Section: TableRowNotesSection,
  },
  {
    id: 'data-table-selection',
    label: 'DataTable selection',
    group: 'data',
    Section: DataTableSelectionSection,
  },
  {
    id: 'shelf-label',
    label: 'ShelfLabel',
    group: 'data',
    Section: ShelfLabelSection,
  },
  {
    id: 'label-sheet',
    label: 'LabelSheet',
    group: 'data',
    Section: LabelSheetSection,
  },
  {
    id: 'paper-sheet',
    label: 'PaperSheet',
    group: 'data',
    Section: PaperSheetSection,
  },
  {
    id: 'pagination',
    label: 'Pagination',
    group: 'data',
    Section: PaginationSection,
  },
  {
    id: 'denomination-grid',
    label: 'DenominationGrid',
    group: 'data',
    Section: DenominationGridSection,
  },
  {
    id: 'bar-chart',
    label: 'BarChart',
    group: 'data',
    Section: BarChartSection,
  },
  {
    id: 'data-bar',
    label: 'DataBar',
    group: 'data',
    Section: DataBarSection,
  },
  {
    id: 'chart-legend',
    label: 'ChartLegend',
    group: 'data',
    Section: ChartLegendSection,
  },
  {
    id: 'level-grid',
    label: 'LevelGrid',
    group: 'data',
    Section: LevelGridSection,
  },
  {
    id: 'column-chart',
    label: 'ColumnChart',
    group: 'data',
    Section: ColumnChartSection,
  },
  {
    id: 'line-chart',
    label: 'LineChart',
    group: 'data',
    Section: LineChartSection,
  },
  {
    id: 'line-chart-fit',
    label: 'LineChart fitted axis',
    group: 'data',
    Section: LineChartFitSection,
  },
  {
    id: 'app-header',
    label: 'AppHeader',
    group: 'chrome',
    Section: AppHeaderSection,
  },
  {
    id: 'app-header-control-row',
    label: 'AppHeader control row',
    group: 'chrome',
    Section: AppHeaderControlRowSection,
  },
  { id: 'nav', label: 'Nav', group: 'chrome', Section: NavSection },
  {
    id: 'nav-menu',
    label: 'NavMenu',
    group: 'chrome',
    Section: NavMenuSection,
  },
  {
    id: 'section-nav',
    label: 'SectionNav',
    group: 'chrome',
    Section: SectionNavSection,
  },
  {
    id: 'site-header',
    label: 'SiteHeader',
    group: 'chrome',
    Section: SiteHeaderSection,
  },
  {
    id: 'site-header-search',
    label: 'SiteHeader search',
    group: 'chrome',
    Section: SiteHeaderSearchSection,
  },
  {
    id: 'site-footer',
    label: 'SiteFooter',
    group: 'chrome',
    Section: SiteFooterSection,
  },
  {
    id: 'docs-layout',
    label: 'DocsLayout',
    group: 'chrome',
    Section: DocsLayoutSection,
  },
  {
    id: 'app-shell',
    label: 'AppShell',
    group: 'chrome',
    Section: AppShellSection,
  },
  {
    id: 'workstation-frame',
    label: 'WorkstationFrame',
    group: 'chrome',
    Section: WorkstationFrameSection,
  },
  {
    id: 'page-frame',
    label: 'PageFrame',
    group: 'chrome',
    Section: PageFrameSection,
  },
  {
    id: 'item-grid',
    label: 'ItemGrid',
    group: 'chrome',
    Section: ItemGridSection,
  },
  {
    id: 'step-page',
    label: 'StepPage',
    group: 'chrome',
    Section: StepPageSection,
  },
  { id: 'link', label: 'Link', group: 'chrome', Section: LinkSection },
] as const satisfies ReadonlyArray<CatalogItem>;

export type CatalogEntry = (typeof catalog)[number];

export function groupedCatalog(): ReadonlyArray<{
  id: CatalogGroupId;
  label: string;
  entries: ReadonlyArray<CatalogEntry>;
}> {
  return catalogGroups.map((group) => ({
    id: group.id,
    label: group.label,
    entries: catalog.filter((entry) => entry.group === group.id),
  }));
}
