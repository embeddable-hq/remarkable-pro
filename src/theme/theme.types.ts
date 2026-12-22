import type React from 'react';
import { Resource } from 'i18next';
import { ThemeFormatter } from './formatter/formatter.types';
import { ThemeStyles } from './styles/styles.types';
import { ThemeFonts } from './fonts/fonts.types';
import { ChartOptions } from 'chart.js';
import { ComparisonPeriodOption } from './defaults/defaults.ComparisonPeriods.constants';
import { DateRangeOption } from './defaults/defaults.DateRanges.constants';
import { ChartCardMenuOption } from './defaults/defaults.ChartCardMenu.constants';
import { TableCellStyleOption } from './defaults/defaults.TableCellStyle.constants';

export type ThemeI18n = { language: string; translations: Resource };

export type ThemeChartsLegendPosition = 'top' | 'right' | 'bottom' | 'left';

export type ThemeChartsColors = {
  borderColor: string;
  backgroundColor: string;
};

export type ThemeChartsColorMap = {
  dimensionValue?: Record<string, string>;
  measure?: Record<string, string>;
};

export type ThemeCharts = {
  // Color mapping
  backgroundColorMap?: ThemeChartsColorMap;
  borderColorMap?: ThemeChartsColorMap;

  backgroundColors?: string[];
  borderColors?: string[];
  legendPosition: ThemeChartsLegendPosition;

  // Charts overrides
  pieChartPro?: { options: Partial<ChartOptions<'pie'>> };
  donutChartPro?: { options: Partial<ChartOptions<'pie'>> };
  donutLabelChartPro?: { options: Partial<ChartOptions<'pie'>> };
  barChartDefaultPro?: { options: Partial<ChartOptions<'bar'>> };
  barChartDefaultHorizontalPro?: { options: Partial<ChartOptions<'bar'>> };
  barChartGroupedPro?: { options: Partial<ChartOptions<'bar'>> };
  barChartGroupedHorizontalPro?: { options: Partial<ChartOptions<'bar'>> };
  barChartStackedPro?: { options: Partial<ChartOptions<'bar'>> };
  barChartStackedHorizontalPro?: { options: Partial<ChartOptions<'bar'>> };
  lineChartDefaultPro?: { options: Partial<ChartOptions<'line'>> };
  lineChartGroupedPro?: { options: Partial<ChartOptions<'line'>> };
  lineChartComparisonDefaultPro?: { options: Partial<ChartOptions<'line'>> };
  barLineChartPro?: { options: Partial<ChartOptions<'bar'>> };
  areaChartPro?: { options: Partial<ChartOptions<'line'>> };
  scatterChartPro?: { options: Partial<ChartOptions<'scatter'>> };
  bubbleChartPro?: { options: Partial<ChartOptions<'bubble'>> };
  funnelChartPro?: { options: Partial<ChartOptions<'funnel'>> };
  sankeyChartPro?: { options: Partial<ChartOptions<'sankey'>> };
};

export type ThemeDefaults = {
  comparisonPeriodsOptions: ComparisonPeriodOption[];
  dateRangesOptions: DateRangeOption[];
  chartMenuOptions: ChartCardMenuOption[];
  tableCellStyleOptions?: TableCellStyleOption[];
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ThemeClientContext = Record<string, any> & { timezone?: string };

export type ThemeComponentRender = (react: typeof React) => React.ReactNode;

export type ThemeComponents = {
  ChartCardSkeleton?: ThemeComponentRender;
  ChartCardLoading?: ThemeComponentRender;
};

export type Theme = {
  i18n: ThemeI18n;
  charts: ThemeCharts;
  styles: ThemeStyles;
  formatter: ThemeFormatter;
  defaults: ThemeDefaults;
  fonts?: ThemeFonts;
  clientContext: ThemeClientContext;
  components?: ThemeComponents;
};
