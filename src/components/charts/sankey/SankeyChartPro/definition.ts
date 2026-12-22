import { DataResponse, LoadDataRequest, Value, loadData } from '@embeddable.com/core';
import { definePreview, EmbeddedComponentMeta, Inputs } from '@embeddable.com/react';
import Component from './index';
import { SankeyChartClickArg } from './SankeyChartPro.utils';
import { inputs } from '../../../component.inputs.constants';
import { previewData } from '../../../preview.data.constants';
import { ThemeClientContext } from '../../../../theme/theme.types';
import { getClientContextTimezone } from '../../../../theme/utils/clientContext.utils';

const meta = {
  name: 'SankeyChartPro',
  label: 'Sankey Chart',
  description: 'Sankey chart that shows how a measure flows from source values to target values.',
  category: 'Charts',
  defaultHeight: 442,
  defaultWidth: 630,
  inputs: [
    inputs.dataset,
    {
      ...inputs.dimension,
      name: 'sourceDimension',
      label: 'Source',
      description: 'The column where each flow starts, e.g. traffic_source',
    },
    {
      ...inputs.dimension,
      name: 'targetDimension',
      label: 'Target',
      description: 'The column where each flow ends, e.g. landing_page',
    },
    {
      ...inputs.measure,
      name: 'flowMeasure',
      label: 'Flow',
      description: 'The measure that sets the width of each flow',
    },
    inputs.title,
    inputs.description,
    inputs.tooltip,
    inputs.maxResults,
    inputs.showTooltips,
    { ...inputs.showValueLabels, defaultValue: false },
    inputs.menuOptions,
    inputs.trackingId,
  ],
  events: [
    {
      name: 'onFlowClicked',
      label: 'A flow is clicked',
      properties: [
        {
          name: 'sourceDimensionValue',
          label: 'Clicked source dimension value',
          type: 'string',
        },
        {
          name: 'sourceDimensionTimeRange',
          label: 'Clicked source dimension time range',
          type: 'timeRange',
        },
        {
          name: 'targetDimensionValue',
          label: 'Clicked target dimension value',
          type: 'string',
        },
        {
          name: 'targetDimensionTimeRange',
          label: 'Clicked target dimension time range',
          type: 'timeRange',
        },
      ],
    },
  ],
} as const satisfies EmbeddedComponentMeta;

const previewConfig = {
  sourceDimension: previewData.dimension,
  targetDimension: previewData.dimensionGroup,
  flowMeasure: previewData.measure,
  results: previewData.results1Measure2Dimensions,
  hideMenu: true,
};

const preview = definePreview(Component, previewConfig);

const loadDataResultsArgs = (
  inputs: Inputs<typeof meta>,
  clientContext?: ThemeClientContext,
): LoadDataRequest => ({
  from: inputs.dataset,
  select: [inputs.sourceDimension, inputs.targetDimension, inputs.flowMeasure],
  orderBy: [{ property: inputs.flowMeasure, direction: 'desc' }],
  limit: inputs.maxResults,
  timezone: getClientContextTimezone(clientContext?.timezone),
});

const loadDataResults = (
  inputs: Inputs<typeof meta>,
  clientContext?: ThemeClientContext,
): DataResponse => loadData(loadDataResultsArgs(inputs, clientContext));

const events = {
  onFlowClicked: (value: SankeyChartClickArg) => ({
    sourceDimensionValue: value.sourceDimensionValue ?? Value.noFilter(),
    sourceDimensionTimeRange: value.sourceDimensionTimeRange ?? Value.noFilter(),
    targetDimensionValue: value.targetDimensionValue ?? Value.noFilter(),
    targetDimensionTimeRange: value.targetDimensionTimeRange ?? Value.noFilter(),
  }),
};

const props = (
  inputs: Inputs<typeof meta>,
  _state: unknown,
  clientContext?: ThemeClientContext,
) => ({
  ...inputs,
  results: loadDataResults(inputs, clientContext),
  componentName: meta.name,
});

export const sankeyChartPro = {
  Component,
  meta,
  preview,
  previewConfig,
  config: {
    props,
    events,
  },
  results: {
    loadDataArgs: loadDataResultsArgs,
    loadData: loadDataResults,
  },
} as const;
