import { describe, it, expect, vi } from 'vitest';
import { Value } from '@embeddable.com/core';

vi.mock('@embeddable.com/react', () => ({
  useTheme: vi.fn(() => ({})),
  definePreview: vi.fn(() => ({})),
}));

vi.mock('./index', () => ({ default: () => null }));

const { sankeyChartPro } = await import('./definition');

/* eslint-disable @typescript-eslint/no-explicit-any */
const sourceDimension = { name: 'source' };
const targetDimension = { name: 'target' };
const flowMeasure = { name: 'count' };
const inputs = {
  dataset: { name: 'ds' },
  sourceDimension,
  targetDimension,
  flowMeasure,
  maxResults: 500,
} as any;

describe('SankeyChartPro definition', () => {
  it('hides value labels by default', () => {
    const input = sankeyChartPro.meta.inputs.find(({ name }) => name === 'showValueLabels');

    expect((input as any).defaultValue).toBe(false);
  });

  it('loads the largest flows up to the max results', () => {
    const args = sankeyChartPro.results.loadDataArgs(inputs, { timezone: 'Europe/Madrid' });

    expect(args).toMatchObject({
      from: inputs.dataset,
      select: [sourceDimension, targetDimension, flowMeasure],
      orderBy: [{ property: flowMeasure, direction: 'desc' }],
      limit: 500,
      timezone: 'Europe/Madrid',
    });
  });

  it('maps the clicked flow to the event properties', () => {
    const timeRange = { from: new Date(), to: new Date() } as any;

    expect(
      sankeyChartPro.config.events.onFlowClicked({
        sourceDimensionValue: 'A',
        sourceDimensionTimeRange: undefined,
        targetDimensionValue: undefined,
        targetDimensionTimeRange: timeRange,
      }),
    ).toEqual({
      sourceDimensionValue: 'A',
      sourceDimensionTimeRange: Value.noFilter(),
      targetDimensionValue: Value.noFilter(),
      targetDimensionTimeRange: timeRange,
    });
  });
});
