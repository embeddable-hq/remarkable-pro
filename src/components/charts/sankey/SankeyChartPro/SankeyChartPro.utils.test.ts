import type { Dimension, Measure } from '@embeddable.com/core';
import type { ChartClickArgs } from '@embeddable.com/remarkable-ui';
import type { TooltipItem } from 'chart.js';
import type { SankeyScriptableContext } from 'chartjs-chart-sankey';
import { dispatchEventUserInteraction } from '../../../../utils/events.utils';
import {
  createSankeyClickHandler,
  getSankeyChartProData,
  getSankeyChartProOptions,
} from './SankeyChartPro.utils';

vi.mock('@embeddable.com/remarkable-ui', () => ({
  getChartColors: vi.fn(() => ['#111', '#222', '#333']),
}));

vi.mock('../../../../theme/styles/styles.utils', () => ({
  getDimensionMeasureColor: vi.fn(
    ({ value, index }: { value: string; index: number }) => `${value}@${index}`,
  ),
}));

vi.mock('../../../../utils/events.utils', () => ({
  dispatchEventUserInteraction: vi.fn(),
}));

vi.mock('../../../../theme/formatter/formatter.utils', () => ({
  getThemeFormatter: vi.fn(() => ({
    data: vi.fn((_dim: unknown, value: unknown) =>
      typeof value === 'number' ? `#${value}` : value,
    ),
  })),
}));

vi.mock('../../../../theme/i18n/i18n', () => ({
  i18n: { t: vi.fn((key: string) => `t(${key})`) },
}));

vi.mock('../../charts.utils', () => ({
  getDimensionWithoutTruncation: vi.fn((dimension: unknown) => dimension),
}));

const sourceDimension = { name: 'source', inputs: {} } as unknown as Dimension;
const targetDimension = { name: 'target', inputs: {} } as unknown as Dimension;
const timeDimension = {
  name: 'day',
  nativeType: 'time',
  inputs: { granularity: 'day' },
} as unknown as Dimension;
const flowMeasure = { name: 'count', inputs: {} } as unknown as Measure;

const getData = (data: Record<string, unknown>[]) =>
  getSankeyChartProData({ data, sourceDimension, targetDimension, flowMeasure });

describe('getSankeyChartProData', () => {
  it('maps rows to flows and sums duplicated pairs', () => {
    const result = getData([
      { source: 'A', target: 'B', count: 10 },
      { source: 'A', target: 'B', count: '5' },
      { source: 'A', target: 'C', count: 3 },
    ]);

    expect(result.datasets[0]?.data).toEqual([
      { from: 'source:A', to: 'target:B', flow: 15 },
      { from: 'source:A', to: 'target:C', flow: 3 },
    ]);
  });

  it('keeps a value that is both a source and a target as two nodes', () => {
    const result = getData([{ source: 'A', target: 'A', count: 1 }]);

    expect(result.datasets[0]?.data).toEqual([{ from: 'source:A', to: 'target:A', flow: 1 }]);
  });

  it('skips empty nodes and non positive flows', () => {
    const result = getData([
      { source: '', target: 'B', count: 1 },
      { source: 'A', target: null, count: 1 },
      { source: 'A', target: 'B', count: 0 },
      { source: 'A', target: 'C', count: -2 },
      { source: 'A', target: 'D', count: 'x' },
    ]);

    expect(result.datasets[0]?.data).toEqual([]);
    expect(result.datasets[0]?.labels).toEqual({});
  });

  it('translates node labels', () => {
    const result = getData([{ source: 'A', target: 'B', count: 1 }]);

    expect(result.datasets[0]?.labels).toEqual({ 'source:A': 't(A)', 'target:B': 't(B)' });
  });

  it('formats numeric node values as numbers', () => {
    const result = getData([{ source: 5, target: 0, count: 1 }]);

    expect(result.datasets[0]?.labels).toEqual({ 'source:5': '#5', 'target:0': '#0' });
  });

  it('colors each flow from its source and target node colors', () => {
    const dataset = getData([
      { source: 'A', target: 'B', count: 1 },
      { source: 'C', target: 'B', count: 1 },
    ]).datasets[0]!;
    const colorFrom = dataset.colorFrom as (ctx: SankeyScriptableContext) => string;
    const colorTo = dataset.colorTo as (ctx: SankeyScriptableContext) => string;
    const ctx = {
      raw: { from: 'source:C', to: 'target:B', flow: 1 },
    } as SankeyScriptableContext;

    expect(colorFrom(ctx)).toBe('source.C@2');
    expect(colorTo(ctx)).toBe('target.B@1');
  });

  it('handles undefined data', () => {
    expect(
      getSankeyChartProData({ data: undefined, sourceDimension, targetDimension, flowMeasure })
        .datasets[0]?.data,
    ).toEqual([]);
  });
});

describe('getSankeyChartProOptions', () => {
  const options = getSankeyChartProOptions(flowMeasure);
  const label = options.plugins!.tooltip!.callbacks!.label as (
    context: TooltipItem<'sankey'>,
  ) => string;
  const labels = { 'source:A': 'Alpha' };

  it('formats flow tooltips with node labels and the measure value', () => {
    const context = {
      element: {},
      raw: { from: 'source:A', to: 'target:B', flow: 7 },
      dataset: { labels },
    } as unknown as TooltipItem<'sankey'>;

    expect(label(context)).toBe('Alpha → target:B: #7');
  });

  it('formats node tooltips with the node label and total', () => {
    const context = {
      element: { node: { key: 'source:A', in: 0, out: 9 } },
      dataset: { labels },
    } as unknown as TooltipItem<'sankey'>;

    expect(label(context)).toBe('Alpha: #9');
  });

  it('formats value labels with the measure', () => {
    const formatter = options.plugins!.datalabels!.formatter as (value: unknown) => string;

    expect(formatter({ from: 'source:A', to: 'target:B', flow: 7 })).toBe('#7');
  });
});

describe('createSankeyClickHandler', () => {
  const click = (
    index: number | undefined,
    rows: Record<string, unknown>[],
    dimensions = { sourceDimension, targetDimension },
  ) => {
    const onClicked = vi.fn();
    const data = getSankeyChartProData({ data: rows, ...dimensions, flowMeasure });
    createSankeyClickHandler({ data, ...dimensions, flowMeasure, onClicked })({
      elementAtEvent: index === undefined ? [] : [{ index }],
    } as unknown as ChartClickArgs);
    return onClicked;
  };

  const rows = [
    { source: 'A', target: 'B', count: 3 },
    { source: 'A', target: 'C', count: 4 },
  ];

  it('emits the source and target values of the clicked flow', () => {
    expect(click(1, rows)).toHaveBeenCalledWith({
      sourceDimensionValue: 'A',
      sourceDimensionTimeRange: undefined,
      targetDimensionValue: 'C',
      targetDimensionTimeRange: undefined,
    });
    expect(dispatchEventUserInteraction).toHaveBeenCalledWith(
      expect.objectContaining({
        sourceDimensionValue: 'A',
        targetDimensionValue: 'C',
        measureValue: 4,
      }),
    );
  });

  it('keeps colons in the clicked values', () => {
    expect(click(0, [{ source: 'A:1', target: 'B:2', count: 1 }])).toHaveBeenCalledWith(
      expect.objectContaining({ sourceDimensionValue: 'A:1', targetDimensionValue: 'B:2' }),
    );
  });

  it('emits a time range for a time dimension', () => {
    const onClicked = click(0, [{ 'day.day': '2024-01-15T00:00:00.000', target: 'B', count: 1 }], {
      sourceDimension: timeDimension,
      targetDimension,
    });

    const args = onClicked.mock.calls[0]?.[0];
    expect(args.sourceDimensionValue).toBeUndefined();
    expect(args.sourceDimensionTimeRange).toEqual({
      from: expect.any(Date),
      to: expect.any(Date),
    });
    expect(args.targetDimensionValue).toBe('B');
  });

  it('ignores clicks outside a flow', () => {
    expect(click(undefined, rows)).not.toHaveBeenCalled();
    expect(click(5, rows)).not.toHaveBeenCalled();
  });
});
