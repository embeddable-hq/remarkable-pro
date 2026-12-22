import { DataResponse, Dimension, Measure, TimeRange } from '@embeddable.com/core';
import { ChartClickArgs, getChartColors } from '@embeddable.com/remarkable-ui';
import { ChartData, ChartOptions } from 'chart.js';
import type { SankeyDataPoint, SankeyNode, SankeyScriptableContext } from 'chartjs-chart-sankey';
import { getThemeFormatter } from '../../../../theme/formatter/formatter.utils';
import { i18n } from '../../../../theme/i18n/i18n';
import { remarkableTheme } from '../../../../theme/theme.constants';
import { Theme } from '../../../../theme/theme.types';
import { getDimensionMeasureColor } from '../../../../theme/styles/styles.utils';
import { dispatchEventUserInteraction } from '../../../../utils/events.utils';
import { getTimeRangeFromDimensionValue } from '../../../utils/dimension.utils';
import { getDimensionFieldName } from '../../../../utils/data.utils';
import { getDimensionWithoutTruncation } from '../../charts.utils';

export type SankeyChartClickArg = {
  sourceDimensionValue: string | undefined;
  sourceDimensionTimeRange: TimeRange | undefined;
  targetDimensionValue: string | undefined;
  targetDimensionTimeRange: TimeRange | undefined;
};

type SankeyNodeSide = 'source' | 'target';

const getSankeyNodeKey = (side: SankeyNodeSide, value: string) => `${side}:${value}`;

const getSankeyNodeValue = (key: string) => key.slice(key.indexOf(':') + 1);

export const getSankeyChartProData = (
  props: {
    data: DataResponse['data'];
    sourceDimension: Dimension;
    targetDimension: Dimension;
    flowMeasure: Measure;
  },
  theme: Theme = remarkableTheme,
): ChartData<'sankey'> => {
  const themeFormatter = getThemeFormatter(theme);
  const chartColors = getChartColors();
  const flows = new Map<string, SankeyDataPoint>();
  const labels: Record<string, string> = {};
  const colors: Record<string, string> = {};
  let nodeCount = 0;

  const addNode = (side: SankeyNodeSide, rawValue: unknown, dimension: Dimension) => {
    const value = String(rawValue);
    const key = getSankeyNodeKey(side, value);
    if (key in labels) return key;
    const formattedValue = themeFormatter.data(getDimensionWithoutTruncation(dimension), rawValue);
    labels[key] = value === formattedValue ? i18n.t(value) : formattedValue;
    colors[key] = getDimensionMeasureColor({
      dimensionOrMeasure: dimension,
      theme,
      color: 'background',
      value: `${dimension.name}.${value}`,
      chartColors,
      index: nodeCount++,
    });
    return key;
  };

  for (const row of props.data ?? []) {
    const sourceValue = row[getDimensionFieldName(props.sourceDimension)] ?? '';
    const targetValue = row[getDimensionFieldName(props.targetDimension)] ?? '';
    const flow = Number(row[props.flowMeasure.name] ?? 0);
    if (sourceValue === '' || targetValue === '' || !(flow > 0)) continue;

    const from = addNode('source', sourceValue, props.sourceDimension);
    const to = addNode('target', targetValue, props.targetDimension);
    const flowKey = JSON.stringify([from, to]);
    const existing = flows.get(flowKey);
    if (existing) existing.flow += flow;
    else flows.set(flowKey, { from, to, flow });
  }

  return {
    datasets: [
      {
        data: [...flows.values()],
        labels,
        colorFrom: (ctx: SankeyScriptableContext) => colors[ctx.raw?.from],
        colorTo: (ctx: SankeyScriptableContext) => colors[ctx.raw?.to],
      },
    ],
  };
};

const getClickedDimensionValue = (key: string, dimension: Dimension) => {
  const value = getSankeyNodeValue(key);
  const timeRange = getTimeRangeFromDimensionValue({ value, dimension });
  return timeRange ? { value: undefined, timeRange } : { value, timeRange: undefined };
};

export const createSankeyClickHandler = ({
  data,
  sourceDimension,
  targetDimension,
  flowMeasure,
  componentName,
  trackingId,
  onClicked,
}: {
  data: ChartData<'sankey'>;
  sourceDimension: Dimension;
  targetDimension: Dimension;
  flowMeasure: Measure;
  componentName?: string;
  trackingId?: string;
  onClicked?: (args: SankeyChartClickArg) => void;
}): ((args: ChartClickArgs) => void) => {
  return ({ elementAtEvent }) => {
    const element = elementAtEvent[0];
    const flow = element && data.datasets[0]?.data[element.index];
    if (!flow) return;

    const source = getClickedDimensionValue(flow.from, sourceDimension);
    const target = getClickedDimensionValue(flow.to, targetDimension);

    dispatchEventUserInteraction({
      componentName,
      trackingId,
      sourceDimension,
      targetDimension,
      sourceDimensionValue: source.timeRange ?? source.value,
      targetDimensionValue: target.timeRange ?? target.value,
      measure: flowMeasure,
      measureValue: flow.flow,
    });

    onClicked?.({
      sourceDimensionValue: source.value,
      sourceDimensionTimeRange: source.timeRange,
      targetDimensionValue: target.value,
      targetDimensionTimeRange: target.timeRange,
    });
  };
};

export const getSankeyChartProOptions = (
  flowMeasure: Measure,
  theme: Theme = remarkableTheme,
): Partial<ChartOptions<'sankey'>> => {
  const themeFormatter = getThemeFormatter(theme);
  const formatFlow = (value: number) => themeFormatter.data(flowMeasure, value);

  return {
    plugins: {
      tooltip: {
        callbacks: {
          label: (context) => {
            const labels = context.dataset.labels ?? {};
            const node = (context.element as { node?: SankeyNode }).node;
            if (node) return `${labels[node.key] ?? node.key}: ${formatFlow(node.in || node.out)}`;
            const { from, to, flow } = context.raw as SankeyDataPoint;
            return `${labels[from] ?? from} → ${labels[to] ?? to}: ${formatFlow(flow)}`;
          },
        },
      },
      datalabels: {
        formatter: (value: SankeyDataPoint) => formatFlow(value.flow),
      },
    },
  };
};
