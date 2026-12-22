import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { useTheme } from '@embeddable.com/react';
import type { DataResponse, Dimension, Measure } from '@embeddable.com/core';
import SankeyChartPro from './index';
import type { SankeyChartProProps } from './index';

vi.mock('@embeddable.com/react', () => ({
  useTheme: vi.fn(() => ({ charts: {} })),
}));

vi.mock('../../../../theme/i18n/i18n', () => ({
  i18nSetup: vi.fn(),
}));

vi.mock('../../shared/ChartCard/ChartCard', () => ({
  ChartCard: ({
    children,
    dimensionsAndMeasures,
  }: {
    children: React.ReactNode;
    dimensionsAndMeasures?: unknown[];
  }) => (
    <div data-testid="chart-card" data-count={dimensionsAndMeasures?.length ?? 0}>
      {children}
    </div>
  ),
  asChartCardHeaderProps: (props: Record<string, unknown>) => props,
}));

vi.mock('@embeddable.com/remarkable-ui', () => ({
  SankeyChart: ({
    showTooltips,
    showValueLabels,
    options,
  }: {
    showTooltips?: boolean;
    showValueLabels?: boolean;
    options?: { plugins?: { tooltip?: { enabled?: boolean } } };
  }) => (
    <div
      data-testid="sankey-chart"
      data-show-tooltips={String(showTooltips)}
      data-show-value-labels={String(showValueLabels)}
      data-tooltip-enabled={String(options?.plugins?.tooltip?.enabled)}
    />
  ),
}));

vi.mock('./SankeyChartPro.utils', () => ({
  getSankeyChartProData: vi.fn(() => ({ datasets: [{ data: [] }] })),
  getSankeyChartProOptions: vi.fn(() => ({})),
  createSankeyClickHandler: vi.fn(() => vi.fn()),
}));

const defaultProps: SankeyChartProProps = {
  sourceDimension: { name: 'source', inputs: {} } as unknown as Dimension,
  targetDimension: { name: 'target', inputs: {} } as unknown as Dimension,
  flowMeasure: { name: 'count', inputs: {} } as unknown as Measure,
  results: { data: [], isLoading: false } as unknown as DataResponse,
};

describe('SankeyChartPro', () => {
  beforeEach(() => {
    vi.mocked(useTheme).mockReturnValue({ charts: {} } as never);
  });

  it('renders the chart inside ChartCard with both dimensions and the measure', () => {
    render(<SankeyChartPro {...defaultProps} showTooltips={false} showValueLabels />);

    expect(screen.getByTestId('chart-card')).toHaveAttribute('data-count', '3');
    const chart = screen.getByTestId('sankey-chart');
    expect(chart).toHaveAttribute('data-show-tooltips', 'false');
    expect(chart).toHaveAttribute('data-show-value-labels', 'true');
  });

  it('merges theme.charts.sankeyChartPro.options', () => {
    vi.mocked(useTheme).mockReturnValue({
      charts: { sankeyChartPro: { options: { plugins: { tooltip: { enabled: false } } } } },
    } as never);

    render(<SankeyChartPro {...defaultProps} />);

    expect(screen.getByTestId('sankey-chart')).toHaveAttribute('data-tooltip-enabled', 'false');
  });
});
