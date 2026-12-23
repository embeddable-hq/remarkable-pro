# @embeddable/remarkable-ui

## 0.18.0

### Minor Changes

- 41c81c6: Add SankeyChartPro component

## 0.17.1

### Patch Changes

- 50a05c2: Fix the empty `dist/embeddable-types-*.js` (empty since 0.12.2): declare the custom type files and the built types file as side effects, so the library's custom types and their options are in the types file again. Workspaces get them after updating remarkable-pro and pushing again.

## 0.17.0

### Minor Changes

- 827c46f: Add a "Custom value order" sub-input to the axis and group-by dimensions of all bar charts. The user lists data values; listed values are drawn first, in the given order, and unlisted values follow.

## 0.16.0

### Minor Changes

- 8ecee5a: Add `theme.components.ChartCardSkeleton` and `theme.components.ChartCardLoading` to replace the default ChartCard loaders (first-load skeleton and reload/export spinner). Each is a render function that receives the library's React instance, so themes can build loaders (including hooks) without importing React: `ChartCardLoading: ({ createElement: h }) => h('div', { className: 'my-spinner' })`.

### Patch Changes

- 1241a25: Fix comparison components crashing when the primary date range uses a relative preset not in `dateRangesOptions` (e.g. "Last 90 days"): the comparison period getter now receives the provided date range instead of `undefined`, so no comparison is shown when that range has no dates.

## 0.15.3

### Patch Changes

- 5b079dd: Fix npm audit vulnerabilities: upgrade i18next to v26, remove unused eslint-plugin-storybook (pulled vulnerable @vitest/mocker), and bump @embeddable.com/remarkable-ui to 3.10.1.

## 0.15.2

### Patch Changes

- 78b0420: Fix browser freeze on grouped line charts when the data contains an outlier date far in the future: gap filling is now skipped when it would generate more than 20,000 buckets, and per-group value lookups are indexed instead of scanned.

## 0.15.1

### Patch Changes

- f47189a: Week gaps now follow the database week start (e.g. Sunday with Snowflake `WEEK_START = 7`), so weekly charts no longer drop rows. Week click filters now cover 7 days from the clicked bucket.

## 0.15.0

### Minor Changes

- 41f8e7e: TableChartPaginated and TableScrollable: a new "Header align" column option overrides "Align" for the header. "Align" keeps its behavior. Markdown and JSON columns now also follow "Align".

## 0.14.2

### Patch Changes

- 60f0e68: Fix canvas overlay title color switching to dark in dark mode by using the new `--em-overlay-color` token from remarkable-ui 3.9.0.

## 0.14.1

### Patch Changes

- a1e444c: Update libs

## 0.14.0

### Minor Changes

- 1f9687a: Take `@embeddable.com/core` and `@embeddable.com/react` as peer dependencies.

  The package compiles with those imports left external, so they were never meant to be a second
  installed copy — but declaring them in `dependencies` let npm nest one whenever the host app's
  range and this package's range disagreed. The SDK keeps its React contexts as module singletons, so
  a nested copy hands the components a different context object: `useTheme()` falls back to its empty
  default (`Cannot read properties of undefined (reading 'chartMenuOptions')`), and
  `useEmbeddableLayout()` quietly reports `fixed` even on an auto-height dashboard. As peers they
  resolve to whatever the host installed, and a genuine mismatch is reported at install time instead.

  The ranges accept prereleases (`>=2.14.0-0`), so testing against an SDK `next` build no longer
  needs an `overrides` entry in the host app.

- 1f9687a: TableScrollable: render every loaded row when the dashboard asks for auto height.

  The component now declares `meta.autoHeight`, so a host rendering with
  `height-mode="auto"` lets its tile grow to the content instead of clipping it. In that mode the
  table drops its 50-row scroll paging for a single query with `countRows`, replaces its rows on each
  response rather than appending, turns off the infinite-scroll prefetch, and says "Showing N of M
  rows" when the allowance cut the query short. Fixed height is unchanged.

  How many rows it loads when expanded is a new input of its own, **Max rows when expanded**
  (`autoHeightMaxResults`, default 100). It is deliberately not the existing **Max results to
  download**: that one sizes the CSV/XLSX export, and the two are worth tuning separately — a
  reader will want far fewer rows on a page than in a spreadsheet.

## 0.13.1

### Patch Changes

- a0bfbca: Unique color assign for charts that have more than 1 measure

## 0.13.0

### Minor Changes

- 8c7609f: PNG export supports `options.captureFullCard` to export the whole card (title and description included) instead of just the chart body. The chart menu and loading controls are excluded from the image.

  Chart menu option `options` are now typed (`ChartCardMenuOptionSettings`), and the PNG background color option is named `pngBackgroundColor`.

## 0.12.3

### Patch Changes

- e340969: Fix numeric values in CSV and XLSX exports. Numeric measures and number dimensions are now exported as numbers (previously everything was a string, so Excel treated numbers as text), and CSV cells are only quoted when needed instead of always.

## 0.12.2

### Patch Changes

- 44d8b60: Declare the package is side-effect-free (except CSS)

## 0.12.1

### Patch Changes

- ec2c909: Export PNGs at 2x resolution and fix KPI value alignment in exported images

## 0.12.0

### Minor Changes

- dae6656: Chart menu options can now carry an `options` object, passed to `onClick` as `options`. PNG export supports `options.backgroundColor` to override the default transparent background.

## 0.11.1

### Patch Changes

- 85415e7: Only show the "Other" group in the grouped line chart and grouped/stacked bar charts when there are more groups than the configured limit. Previously "Other" always appeared (as an all-zero series when nothing was left to bucket), and exactly-at-limit data bucketed a single group into "Other" instead of showing it.
- 85415e7: Order grouped series alphabetically with the "Other" bucket last in the grouped line chart and grouped/stacked bar charts, so tooltips and legends no longer show "Other" mid-list.

## 0.11.0

### Minor Changes

- dd9fac1: FunnelChartPro: add "Taper from" and "Taper amount" options to control how funnel sections taper, and hide sections when clicking their legend labels. Breaking: renamed the `stageDimension` input to `sectionDimension` and `showStageLabels` to `showSectionLabels`; existing funnel charts must set these inputs again

## 0.10.0

### Minor Changes

- 59d4f14: Add an "Auto apply" input (default off) to the Multi Select Field, Measure Multi Select Field and Dimension and Measure Multi Select Field. When enabled, the apply button is hidden and ticking a value applies the selection immediately through the existing onChange event and variable.

## 0.9.2

### Patch Changes

- dd98d8a: Review and update component with no timezone usage

## 0.9.1

### Patch Changes

- 5e77cf6: Translate the dropdown search placeholder and Apply button. Adds common.search and common.apply theme i18n keys (en/de) and wires them into every searchable select and multi-select, which previously always showed the English "Search…" and "Apply" defaults.

## 0.9.0

### Minor Changes

- bd537dc: Add "Limit top group by" bucketing (server-ranked, with an "Other" bucket) to BarChartGroupedPro, BarChartGroupedHorizontalPro, BarChartStackedPro, BarChartStackedHorizontalPro, and LineChartGroupedPro. Ranks the groupBy dimension by total measure contribution and folds everything past the limit into a single "Other" series, independent of any x/y-axis limiting. Limited to sum/count measures.

## 0.8.0

### Minor Changes

- 8c219ed: FunnelChartPro: add showStageLabels option to display stage names (and optionally values or percentages) on slices, use theme colors for legend labels, and fix a console error when toggling legend items

## 0.7.0

### Minor Changes

- da40bd4: Add a Maximize option to the chart card menu. The chart expands into a full-viewport Lightbox (close via button, Escape, or backdrop click). 'maximize' is selectable per chart in the builder's menu options input and is off by default.

## 0.6.1

### Patch Changes

- 66aabba: allow reverse trend direction, separated from the reverse trend colors

## 0.6.0

### Minor Changes

- ed3d313: Add FunnelChartPro component

### Patch Changes

- df764d7: Improves time zone handling in chart fillGaps function

## 0.5.0

### Minor Changes

- df437dd: Fix timezone in date component

## 0.4.2

### Patch Changes

- 36459a7: fix DateRange picker computing UTC day boundaries instead of clientContext.timezone

## 0.4.1

### Patch Changes

- cdd3b78: Fix DateRangePickerPresetsPro not syncing when `selectedValue` changes to a custom `{from, to}` range, and discard unapplied date range edits when the picker closes without pressing Apply

## 0.4.0

### Minor Changes

- 94c0897: MultiSelectFieldPro: add an opt-in select all / deselect all option, controlled by a new 'Display "select / deselect all"' input (off by default). Even when enabled it only appears when the loaded values are fewer than the maximum options limit, so the full list is known to be complete

## 0.3.27

### Patch Changes

- 67eb200: Sync presets and date range selection

## 0.3.26

### Patch Changes

- 944c858: Receive overlay css variables

## 0.3.25

### Patch Changes

- fecb78f: FilterBuilderPro and FilterBuilderWithGroupingPro: fix `syncDefaultFilters` not re-applying a previously adopted `defaultFilters` value after the filter list was cleared. Deleting the last filter emits `null`, which was leaving stale adoption state behind — so pushing the same clause back in from the host was silently ignored. The host can now revert to or re-push a filter set after it's been cleared, and it will be re-applied as expected.

## 0.3.24

### Patch Changes

- 4e7df09: FilterBuilderWithGroupingPro now dispatches `embeddable-user-interaction` events on user-driven edits (top-level and group-level), matching FilterBuilderPro. Adds `trackingId` input and `componentName` for consistency with other trackable components.

## 0.3.23

### Patch Changes

- bd87b52: FilterBuilderPro and FilterBuilderWithGroupingPro get a new opt-in **Track default filters** (`syncDefaultFilters`) setting. When enabled, the filter tracks host-driven changes to its bound `defaultFilters` after mount — so the host can update or reset it at runtime (e.g. switching between or reverting to saved filter sets) without remounting the embed. The component's own onChange echo and null/undefined values are ignored so in-progress edits are preserved, and a well-formed empty clause resets the filters. When disabled (the default), behaviour is unchanged: `defaultFilters` only seeds the initial value.

## 0.3.22

### Patch Changes

- 4fd4f70: Introduce embeddable-user-interaction event

## 0.3.21

### Patch Changes

- 1468e1c: remove lowercase transformation in KPI comparison label

## 0.3.20

### Patch Changes

- 7c4bd9b: Introduice FilterBuilder with grouping component

## 0.3.19

### Patch Changes

- 19896fe: Disable shadow for editor card

## 0.3.18

### Patch Changes

- 82b6ec6: Increase Remarkable Ui

## 0.3.17

### Patch Changes

- 6c3f976: Add "can be cleared" field to the Single and Multi select field component

## 0.3.16

### Patch Changes

- 8f1bb3c: Fallback string value when the i18n is not initialized

## 0.3.15

### Patch Changes

- 2bfc752: Pivot table: renamed the "Show row/column aggregation" inputs to "Show row/column calculation", and the Sum/Min/Max/Average total labels shown in the rendered table are now translatable via the theme i18n (`charts.pivotTable.sum|min|max|average`).

## 0.3.14

### Patch Changes

- 043fb0d: Discard border style on the EditorCard

## 0.3.13

### Patch Changes

- adad13e: Increase Remarkable-Ui version

## 0.3.12

### Patch Changes

- e153b5b: Include Timezone on the kpi chart

## 0.3.11

### Patch Changes

- 6d8ed63: feat: add ignoreEmptyDate subinput to time dimension to skip gap-filling in charts

## 0.3.9

### Patch Changes

- 00f75b3: Add support for or operator

## 0.3.8

### Patch Changes

- 423bcd2: Add support for custom canvas overlay customization

## 0.3.7

### Patch Changes

- 8569541: Add export options input to component builder settings

## 0.3.6

### Patch Changes

- 3186e5e: Fix tooltip positioning
- b472382: Pass color for labels in pie chart

## 0.3.5

### Patch Changes

- 8502805: Extend filter builder to allow cascading filtering

## 0.3.4

### Patch Changes

- ccdeca9: Consider decimal places in the percentage values
- b4fd408: Fixes minor pie chart percentage bug, adds measureValue to comparison line chart click handler, upgrades Remarkable UI

## 0.3.3

### Patch Changes

- 00d3785: FilterBuilderPro improvements

## 0.3.2

### Patch Changes

- b4501a7: Introduce aggType on meta object for proper data aggregation
- a5596bb: Add AreaChartPro chart

## 0.3.1

### Patch Changes

- 9d328fb: Sort index file
- d6db69b: Export FilterBuilderPro

## 0.3.0

### Minor Changes

- a789d87: Add description to component meta

## 0.2.13

### Patch Changes

- 3323405: Allow timeRange click event on kpi tabs chart

## 0.2.12

### Patch Changes

- 8ded9e0: Add BarLineChartPro component

## 0.2.11

### Patch Changes

- d6d7475: Avoid empty event interactions

## 0.2.10

### Patch Changes

- 2dbfc8f: Add BubbleChart component

## 0.2.9

### Patch Changes

- 0ffa82f: Add ComparisonLineChartWithKpiTabs

## 0.2.8

### Patch Changes

- ab57224: Allow dimension changes of type timeRange

## 0.2.7

### Patch Changes

- ba3dcc4: Avoid formatting in tooltips and export

## 0.2.6

### Patch Changes

- 2f4b329: Hide sort button on table charts. Default sort is now provided by specific input fields.

## 0.2.5

### Patch Changes

- 03707bf: Add Scatter plot chart component

## 0.2.4

### Patch Changes

- 72ae402: Add LineChartTabbedPro component

## 0.2.3

### Patch Changes

- df0a7be: Bug fix: Scrollable table fails to display a dimension column when the first data row is missing that key

## 0.2.2

### Patch Changes

- b556933: Improve FilterBuilder by allowing default values

## 0.2.1

### Patch Changes

- 7a8dc59: Fix ScrollableTable markdown scroll

## 0.2.0

### Minor Changes

- 9c324bd: Timezone support via client context

## 0.1.32

### Patch Changes

- b6108d3: Added sort and limit functionality for Bar chart components

## 0.1.31

### Patch Changes

- 0fe4f9d: New FilterBuilder component

## 0.1.30

### Patch Changes

- c80d4f9: Update sdk versions

## 0.1.29

### Patch Changes

- 2b0e76c: Release new Remarkable UI version

## 0.1.28

### Patch Changes

- 769b2fd: Inject fonts via theme

## 0.1.27

### Patch Changes

- d501f7f: Introduce drilldown modal css variables

## 0.1.26

### Patch Changes

- cdcf9bc: Fix tooltip on pies

## 0.1.25

### Patch Changes

- 355b2b2: Increase Remarkable UI version

## 0.1.24

### Patch Changes

- 458f030: Extend date ranges component with fromDate, toDate props; upgrade sdk versions

## 0.1.23

### Patch Changes

- 87af76a: Rename BarChartStackedHorizontalPro and type

## 0.1.22

### Patch Changes

- e1b48d7: Selects categories cleanup, MeasureMultiSelect and MeasureDimensionMultiSelect logic updates

## 0.1.21

### Patch Changes

- 28f1365: Support all per-type subinputs in data model meta

## 0.1.20

### Patch Changes

- b1ff7d0: Added MeasureMultiSelectFieldPro and DimensionMeasureMultiSelectFieldPro components

## 0.1.19

### Patch Changes

- 864c0e6: Added TextFieldPro component

## 0.1.18

### Patch Changes

- 03040d3: Update Markdown category and export layout components

## 0.1.17

### Patch Changes

- 676ba0d: MarkdownPro component, MarkdownEditor and markdown type

## 0.1.16

### Patch Changes

- 2c4e1f5: Include display value as percentage for pie charts and simple bar charts

## 0.1.15

### Patch Changes

- 2c94ac8: Fix dataOtherFormatter namespace parsing for raw string values

## 0.1.14

### Patch Changes

- cb6037e: Extend components with dedicated export object

## 0.1.13

### Patch Changes

- d2d458a: Update SDK

## 0.1.12

### Patch Changes

- 40e0a94: BarChart dataLabel alignment fix

## 0.1.11

### Patch Changes

- 22d4d32: Release

## 0.1.10

### Patch Changes

- 73344f6: HorizontalDivider component

## 0.1.9

### Patch Changes

- b8ffd29: Export all

## 0.1.8

### Patch Changes

- d80c7e7: PivotTable with subrows

## 0.1.7

### Patch Changes

- 8f0f472: New EmptyBlockPro component

## 0.1.6

### Patch Changes

- cb74128: Improve KPI chart with displayNullAs

## 0.1.5

### Patch Changes

- c11a28b: Increase Rui Version

## 0.1.4

### Patch Changes

- 8b84b95: Increase Remarkable UI version

## 0.1.3

### Patch Changes

- 252f230: Introduce tooltips

## 0.1.2

### Patch Changes

- 3b1f127: Fix deprecation warning of SDKs

## 0.1.1

### Patch Changes

- d82bdfa: Fix xlsx high severity vulnerabilities

## 0.1.0

### Minor Changes

- 25225dd: Update to latest SDK to fix critical vulnerabilities

## 0.0.27

### Patch Changes

- 329a38f: New MeasureSingleSelectField and DimensionSingleSelectField

## 0.0.26

### Patch Changes

- d2acebc: Introduce built in granularity selector for bar and line charts

## 0.0.25

### Patch Changes

- 1de7c20: Add color input for measures on single dimensions BarCharts + Introduce theme backgroundbackgroundColorMap and borderColorMap

## 0.0.24

### Patch Changes

- 72a8200: Introduce dropdown collisions

## 0.0.23

### Patch Changes

- 4f343f1: Check model meta for number formatting
- 6e3ce2b: Fix type Meta
- 5d70636: Fix meta type

## 0.0.22

### Patch Changes

- 6e51c28: Create previews

## 0.0.21

### Patch Changes

- 6268be8: Improve GranularitySelectField

## 0.0.20

### Patch Changes

- 903df7a: Improve getBarStackedChartProData function

## 0.0.19

### Patch Changes

- 7d60d94: GranularitySelectField
- 64ab1a2: Sync dependencies

## 0.0.18

### Patch Changes

- 22fde8a: ScrollableTable

## 0.0.17

### Patch Changes

- 748a696: Improve HeatMap emb.ts

## 0.0.16

### Patch Changes

- 7a25509: Update Remarkable UI and export component subinputs

## 0.0.15

### Patch Changes

- 16d239d: Improve inputs and subInputs providing reusability

## 0.0.14

### Patch Changes

- a479984: Add new default comparison periods (same period last X)

## 0.0.13

### Patch Changes

- cd35dd1: Improve fillgaps hook

## 0.0.12

### Patch Changes

- e2fe260: DateRangePickerCustom and DateRangePickerPresets new components

## 0.0.11

### Patch Changes

- a2c1b5b: Update Remarkable UI version

## 0.0.10

### Patch Changes

- 097797d: Improve KPI resize behavior
- d17fe43: Improve KPI chart emb.ts file

## 0.0.9

### Patch Changes

- 26d5596: Update Remarkable-UI library

## 0.0.8

### Patch Changes

- 117188c: Separate loadData for PaginatedTable totals

## 0.0.7

### Patch Changes

- 6a41460: Improve useFillGaps to return empty if results are empty

## 0.0.6

### Patch Changes

- d3d25fb: Export table utils

## 0.0.5

### Patch Changes

- 31c3cd8: Fix HeatMap sorting results

## 0.0.4

### Patch Changes

- b90df89: Fix sorting on Pivot Table

## 0.0.3

### Patch Changes

- d9befb4: Cleanup package.json

## 0.0.2

### Patch Changes

- 38f17cc: Release the new Remarkable PRO

## 1.0.5

### Patch Changes

- 87ff966: Chartjs config as functions

## 1.0.4

### Patch Changes

- 198f526: HeatMap and PivotTable full width when no column width is provided + Remove scroll auto from CharCard content

## 1.0.3

### Patch Changes

- ede42eb: Separate font-weight from figma exports (wrong context)

## 1.0.2

### Patch Changes

- cd281db: Allow false values on Line and Bar charts

## 1.0.1

### Patch Changes

- 75f0194: Improve process-css-variable script

## 1.0.0

### Major Changes

- 1de8226: New Css Variables + Restructure + Storybook Complete

## 0.1.52

### Patch Changes

- 3cf56c8: Fix line chart color update

## 0.1.51

### Patch Changes

- 316be9f: Update exports

## 0.1.50

### Patch Changes

- 8a9915f: Add heatmap component

## 0.1.49

### Patch Changes

- 310dcc1: Revert pushing the styles to host

## 0.1.48

### Patch Changes

- 836b410: Push to root and host

## 0.1.47

### Patch Changes

- d4423d8: Support sticky category labels in Select field

## 0.1.46

### Patch Changes

- 34ed504: Generate CSS vars host file

## 0.1.45

### Patch Changes

- d60f59c: Fix Minor styling issues

## 0.1.44

### Patch Changes

- 868af87: Fix SelectListOption on selected state color

## 0.1.43

### Patch Changes

- 5af1227: Fix Select List items color
- 5af1227: Remove switch hover effect

## 0.1.42

### Patch Changes

- 9f3acd7: Max results input not required

## 0.1.41

### Patch Changes

- 36badf0: Fix NaN on KPI + increase number of rows for line charts

## 0.1.40

### Patch Changes

- 0c8abc2: Fix max width for select field

## 0.1.39

### Patch Changes

- 696ba64: PivotTablePro component

## 0.1.38

### Patch Changes

- 04f14b3: Fix line comparison first load

## 0.1.37

### Patch Changes

- 8daf412: Window guard on remarkable pro styles utils

## 0.1.36

### Patch Changes

- 424886e: Enable Grouping on Select Fields

## 0.1.35

### Patch Changes

- 18fb3bd: Fix an issue with MultiSelect No Options message

## 0.1.34

### Patch Changes

- 11f6269: Table Paginated Pro

## 0.1.33

### Patch Changes

- 3a2646b: Add error state to input fields

## 0.1.32

### Patch Changes

- 38aea79: Hide comparison if chart is still loading

## 0.1.31

### Patch Changes

- d7e0a62: Fix kpi, useeFillGaps and dateRangeSelect update

## 0.1.30

### Patch Changes

- 6b0bb08: Add Ghost Button

## 0.1.29

### Patch Changes

- eb68631: Include Kpi css variables

## 0.1.28

### Patch Changes

- 404ee38: Improve interactions on the Line Charts

## 0.1.27

### Patch Changes

- d20e289: Improve LineChartComparison

## 0.1.26

### Patch Changes

- f368997: Bugfix

## 0.1.25

### Patch Changes

- 9721c02: Improve LineChartComparison

## 0.1.24

### Patch Changes

- dafdc94: LineChartComparison should shows compared data even if theres none

## 0.1.23

### Patch Changes

- f46143c: Inject Inter font

## 0.1.22

### Patch Changes

- 7f6dc64: Prevent getComputedStyle from running during SSR

## 0.1.21

### Patch Changes

- 9c3eccb: New line charts

## 0.1.20

### Patch Changes

- 8ca3dc7: New LineChartDefaultPro

## 0.1.19

### Patch Changes

- 24dc39e: Make the custom type ComparisonPeriodType available

## 0.1.18

### Patch Changes

- 7210814: Fix data number formatting issue when decimal places is 0

## 0.1.17

### Patch Changes

- 5de21e4: Fix barchart interactions + Number formatter with currency

## 0.1.16

### Patch Changes

- 7b57065: Fix BarStacked formatting, allow define decimal places for percentage kpi changes

## 0.1.15

### Patch Changes

- 93a89e7: Hide granularity for dimensionTime

## 0.1.14

### Patch Changes

- 61a76d8: Single source of truth for the date editor options
- 61a76d8: Change naming of the Kpi to KpiChart

## 0.1.13

### Patch Changes

- 129568d: Change naming of the Kpi to KpiChart

## 0.1.12

### Patch Changes

- efb395f: Add the css variables after build package script

## 0.1.11

### Patch Changes

- cb7e09b: New Kpi Remarkable UI component

## 0.1.10

### Patch Changes

- 88bb6dc: Fix css injection pattern

## 0.1.9

### Patch Changes

- 1436839: Fix script path

## 0.1.8

### Patch Changes

- eb52f2a: Add css variables to a css file
- 595b4a6: Add fill gap and date bounds functionalities to bar charts
- eb52f2a: Include css variables in the NPM package

## 0.1.7

### Patch Changes

- 819f60e: Fix Card css props

## 0.1.6

### Patch Changes

- 2d8df85: Replace css variables with component specific variables

## 0.1.5

### Patch Changes

- d34c536: Add ButtonIcon component
- 9859ce7: Add confirm cancel modal
- 6d8107e: Add empty state skeleton

## 0.1.4

### Patch Changes

- 5797a63: Fix display name of measure in BarChartPro

## 0.1.3

### Patch Changes

- 71de854: Add PageOverlay component

## 0.1.2

### Patch Changes

- c0fa8ec: Bug fix on the DateRangeSelectorField

## 0.1.1

### Patch Changes

- 3458726: Add the embeddable sdks to NPM bundle

## 0.1.0

### Minor Changes

- 020c651: Support react 19

## 0.0.17

### Patch Changes

- 5e97242: BarChartPro
- 5e97242: Color assign on sessionStorage with theme uniqueId

## 0.0.16

### Patch Changes

- 771f886: New BarHorizontalChartPro

## 0.0.15

### Patch Changes

- fba9565: BarChartPro

## 0.0.14

### Patch Changes

- cac6f9f: Create new BarChart component
- be3d931: Fix the select field with Icon layout

## 0.0.13

### Patch Changes

- 2da2edd: Fix select content width behavior. Export the getThemeFormatter. Make stringFormatter available from the getThemeFormatter.
- 2da2edd: Fix session storage bug (store assigned colors)

## 0.0.12

### Patch Changes

- d9da59e: Fix select content width behavior. Export the getThemeFormatter. Make stringFormatter available from the getThemeFormatter.

## 0.0.11

### Patch Changes

- bee2bee: Handle chart size inside ChartCard

## 0.0.10

### Patch Changes

- 8e1290e: Improve chart card content display

## 0.0.9

### Patch Changes

- 39aea73: Fix unique theme id for color assign

## 0.0.8

### Patch Changes

- 1e8d600: Select content width rules

## 0.0.7

### Patch Changes

- 421ac0e: Include embeddable.config file

## 0.0.6

### Patch Changes

- eac79f6: Export DeepPartial

## 0.0.5

### Patch Changes

- 4aeadb6: DateRangeSelectorField

## 0.0.4

### Patch Changes

- ede432e: Update exports

## 0.0.3

### Patch Changes

- 96a12f0: Export emb input constants

## 0.0.2

### Patch Changes

- 628c97f: Update package name

## 0.0.1

### Patch Changes

- 3baeb33: Add SWC as optional dependency
- 3baeb33: Add Swc

## 0.0.1

### Patch Changes

- a921c30: Add SWC as optional dependency
- a921c30: Add Swc

## 0.0.1

### Patch Changes

- ec1aa31: Add Swc

## 0.0.1

### Patch Changes

- 398dc2a: Add SWC dependency

## 0.0.2

### Patch Changes

- b5d4cb9: Add swc to dev deps

## 0.0.1

### Patch Changes

- 6175964: Fix release

## 0.0.1

### Patch Changes

- e7d80d0: Release fix

## 0.0.1

### Patch Changes

- 16952bf: Release with stable sdk package

## 0.0.1

### Patch Changes

- ddc466e: Remove story book addon

## 0.0.1

### Patch Changes

- 71ec128: Initial version
