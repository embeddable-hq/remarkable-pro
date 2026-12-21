import ColorType from '../editors/ColorEditor/Color.type.emb';
import { Granularity } from '../theme/defaults/defaults.GranularityOptions.constants';
import AlignType from './types/Align.type.emb';
import DisplayFormatType from './types/DisplayFormat.type.emb';
import TableCellStyleType from './types/TableCellStyle.type.emb';
import PivotAggregationType from './types/PivotAggregation.type.emb';

/* -------------------- */
/* ----- Generics ----- */
/* -------------------- */

const number = {
  name: 'number',
  type: 'number',
  label: 'Number',
} as const;

const string = {
  name: 'string',
  type: 'string',
  label: 'String',
} as const;

const boolean = {
  name: 'boolean',
  type: 'boolean',
  label: 'Boolean',
} as const;

const timeRange = {
  name: 'timeRange',
  type: 'timeRange',
  label: 'Time range',
} as const;

/* ------------------ */
/* ----- Common ----- */
/* ------------------ */

const width = {
  name: 'width',
  type: 'number',
  label: 'Width',
  description: 'You can input a number in pixels e.g. 400',
} as const;

const align = { name: 'align', type: AlignType, label: 'Align' } as const;

const prefix = { name: 'prefix', type: 'string', label: 'Prefix' } as const;

const suffix = { name: 'suffix', type: 'string', label: 'Suffix' } as const;

const displayName = {
  name: 'displayName',
  type: 'string',
  label: 'Display name',
} as const;

const maxCharacters = {
  name: 'maxCharacters',
  type: 'number',
  label: 'Maximum characters',
  description: undefined,
  supportedTypes: ['string'],
} as const;

const decimalPlaces = {
  name: 'decimalPlaces',
  type: 'number',
  label: 'Decimal places',
  supportedTypes: ['number'],
} as const;

const currency = {
  name: 'currency',
  type: 'string',
  label: 'Currency',
  description: 'e.g. EUR',
  supportedTypes: ['number'],
} as const;

const abbreviateLargeNumber = {
  name: 'abbreviateLargeNumber',
  type: 'boolean',
  label: 'Abbreviate large number',
  supportedTypes: ['number'],
} as const;

const dateBounds = {
  name: 'dateBounds',
  type: 'timeRange',
  label: 'Date bounds',
  description: 'Set the date range for the axis',
  supportedTypes: ['time'],
} as const;

const granularity = {
  name: 'granularity',
  type: 'granularity',
  label: 'Granularity',
  supportedTypes: ['time'],
  defaultValue: Granularity.day,
} as const;

const color = {
  type: ColorType,
  name: 'color',
  label: 'Color',
} as const;

const granularities = {
  name: 'granularities',
  type: 'granularity',
  label: 'Granularities',
  supportedTypes: ['time'],
  array: true,
  // Ignore seconds and minutes
  defaultValue: [
    Granularity.hour,
    Granularity.day,
    Granularity.week,
    Granularity.month,
    Granularity.quarter,
    Granularity.year,
  ],
} as const;

const displayFormat = {
  type: DisplayFormatType,
  name: 'displayFormat',
  label: 'Display format',
} as const;

const tableCellStyle = {
  type: TableCellStyleType,
  name: 'tableCellStyle',
  label: 'Table cell style',
} as const;

const showValueAsPercentage = {
  name: 'showValueAsPercentage',
  type: 'boolean',
  label: 'Show values as percentage',
  defaultValue: false,
} as const;

const columnAggregation = {
  name: 'columnAggregation',
  type: PivotAggregationType,
  label: 'Show column calculation',
  array: true,
} as const;

const rowAggregation = {
  name: 'rowAggregation',
  type: PivotAggregationType,
  label: 'Show row calculation',
  array: true,
} as const;

const showGranularityDropdown = {
  type: 'boolean',
  name: 'showGranularityDropdown',
  label: 'Show granularity dropdown',
  description:
    'Display a granularity selector inside the chart. The Granularity input above is used only as the default when this option is enabled.',
  supportedTypes: ['time'],
  defaultValue: false,
} as const;

const ignoreEmptyDate = {
  type: 'boolean',
  name: 'ignoreEmptyDate',
  label: 'Ignore empty dates',
  description: 'When enabled, dates with no data will be omitted instead of shown as empty.',
  supportedTypes: ['time'],
  defaultValue: false,
} as const;

const customOrder = {
  name: 'customOrder',
  type: 'string',
  array: true,
  label: 'Custom value order',
  description:
    'Data values in the order to show them, e.g. Low, Medium, High. Listed values are shown first. Other values follow. "Limit top" settings still pick the values by measure; this order only sorts them. With "max items", listed values are kept before the rest go into Other.',
  supportedTypes: ['string', 'number', 'boolean'],
} as const;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const dimensionMeasureSubInputs: any[] = [
  prefix,
  suffix,
  displayName,
  maxCharacters,
  decimalPlaces,
  currency,
  abbreviateLargeNumber,
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const timeDimensionSubInputs: any[] = [
  prefix,
  suffix,
  displayName,
  maxCharacters,
  decimalPlaces,
  currency,
  abbreviateLargeNumber,
  granularity,
  dateBounds,
  ignoreEmptyDate,
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const timeDimensionWithGranularitySelectFieldSubInputs: any[] = [
  prefix,
  suffix,
  displayName,
  maxCharacters,
  decimalPlaces,
  currency,
  abbreviateLargeNumber,
  granularity,
  showGranularityDropdown,
  // Not required for now - defaults to day, week, month, quarter, year
  // granularities,
  {
    ...dateBounds,
    description:
      'Set a date range or connect your primary date-range variable to define the x-axis min and max. If "Show granularity dropdown" is enabled, this also enables auto-selection of the most appropriate granularity',
  },
  ignoreEmptyDate,
];

export const subInputs = {
  boolean,
  timeRange,
  number,
  string,
  width,
  align,
  prefix,
  suffix,
  displayName,
  maxCharacters,
  decimalPlaces,
  currency,
  abbreviateLargeNumber,
  dateBounds,
  granularity,
  granularities,
  color,
  displayFormat,
  tableCellStyle,
  showGranularityDropdown,
  showValueAsPercentage,
  ignoreEmptyDate,
  columnAggregation,
  rowAggregation,
  customOrder,
};
