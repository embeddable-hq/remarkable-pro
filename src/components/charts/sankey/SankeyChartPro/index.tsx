import { useTheme } from '@embeddable.com/react';
import { SankeyChart } from '@embeddable.com/remarkable-ui';
import { DataResponse, Dimension, Measure } from '@embeddable.com/core';
import { mergician } from 'mergician';
import { Theme } from '../../../../theme/theme.types';
import {
  SankeyChartClickArg,
  createSankeyClickHandler,
  getSankeyChartProData,
  getSankeyChartProOptions,
} from './SankeyChartPro.utils';
import { i18nSetup } from '../../../../theme/i18n/i18n';
import {
  ChartCard,
  ChartCardHeaderProps,
  asChartCardHeaderProps,
} from '../../shared/ChartCard/ChartCard';

export type SankeyChartProProps = {
  sourceDimension: Dimension;
  targetDimension: Dimension;
  flowMeasure: Measure;
  results: DataResponse;
  showTooltips?: boolean;
  showValueLabels?: boolean;
  onFlowClicked?: (args: SankeyChartClickArg) => void;
  componentName?: string;
  trackingId?: string;
} & ChartCardHeaderProps;

const SankeyChartPro = (props: SankeyChartProProps) => {
  const theme = useTheme() as Theme;
  i18nSetup(theme);

  const {
    sourceDimension,
    targetDimension,
    flowMeasure,
    results,
    showTooltips,
    showValueLabels,
    componentName,
    trackingId,
    onFlowClicked,
  } = props;

  const data = getSankeyChartProData(
    { data: results.data, sourceDimension, targetDimension, flowMeasure },
    theme,
  );

  const options = mergician(
    getSankeyChartProOptions(flowMeasure, theme),
    theme.charts.sankeyChartPro?.options ?? {},
  );

  const handleClick = createSankeyClickHandler({
    data,
    sourceDimension,
    targetDimension,
    flowMeasure,
    componentName,
    trackingId,
    onClicked: onFlowClicked,
  });

  return (
    <ChartCard
      data={data.datasets[0]?.data.length ? results : { ...results, data: [] }}
      dimensionsAndMeasures={[sourceDimension, targetDimension, flowMeasure]}
      errorMessage={results.error}
      {...asChartCardHeaderProps(props)}
    >
      <SankeyChart
        data={data}
        options={options}
        showTooltips={showTooltips}
        showValueLabels={showValueLabels}
        onClick={handleClick}
      />
    </ChartCard>
  );
};

export default SankeyChartPro;
