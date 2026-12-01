import { TimeRange } from '@embeddable.com/core';
import { Theme } from '../../theme/theme.types';
import { resolveI18nString } from '../component.utils';
import { getTimeRangeFromPresets } from '../editors/dates/dates.utils';

export const getComparisonPeriodDateRange = (
  primaryDateRange: TimeRange,
  comparisonPeriod: string | undefined,
  theme: Theme,
): TimeRange => {
  if (!primaryDateRange || !comparisonPeriod) {
    return undefined;
  }

  // Falls back to the received from/to when the relativeTimeString isn't a theme preset
  const primaryDateRangeRange = getTimeRangeFromPresets(
    primaryDateRange,
    theme.defaults.dateRangesOptions,
    theme.clientContext?.timezone,
  );

  const comparisonPeriodOption = theme.defaults.comparisonPeriodsOptions.find(
    (option) => option.value === comparisonPeriod,
  );

  return comparisonPeriodOption?.getRange(primaryDateRangeRange);
};

export const getComparisonPeriodLabel = (
  comparisonPeriod: string | undefined,
  theme: Theme,
): string => {
  const option = theme.defaults.comparisonPeriodsOptions.find(
    (option) => option.value === comparisonPeriod,
  );
  return option ? resolveI18nString(option.label) : '';
};
