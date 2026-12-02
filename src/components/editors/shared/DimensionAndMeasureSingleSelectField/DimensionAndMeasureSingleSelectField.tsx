import { useTheme } from '@embeddable.com/react';
import { Theme } from '../../../../theme/theme.types';
import { useEffect, useState } from 'react';
import { SingleSelectField } from '@embeddable.com/remarkable-ui';
import { getDimensionAndMeasureOptions } from '../../utils/dimensionsAndMeasures.utils';
import { Dimension, Measure } from '@embeddable.com/core';
import { i18n } from '../../../../theme/i18n/i18n';

export type DimensionAndMeasureSingleSelectFieldProps<T> = {
  selectedValue?: T;
  options: T[];
  placeholder?: string;
  clearable?: boolean;
  ariaLabel?: string;
  onChange: (value: T | undefined, isUserAction?: boolean) => void;
};

export const DimensionAndMeasureSingleSelectField = <T extends Dimension | Measure>(
  props: DimensionAndMeasureSingleSelectFieldProps<T>,
) => {
  const theme = useTheme() as Theme;

  const [searchValue, setSearchValue] = useState<string>('');

  const { selectedValue, options, clearable, placeholder, ariaLabel, onChange } = props;

  const handleChange = (newValue: string | null) => {
    const newSelection = options.find((option) => option.name === newValue);
    onChange(newSelection, true);
  };

  // Auto-select first dimensionOrMeasure when is not clearable and there is no selection
  useEffect(() => {
    const autoSelectActive = !clearable && !selectedValue;

    if (!autoSelectActive) return;

    const firstDimension = options?.[0];

    if (firstDimension) {
      onChange(firstDimension);
    }
  }, [clearable, selectedValue, options, onChange]);

  return (
    <SingleSelectField
      ariaLabel={ariaLabel}
      searchable
      clearable={clearable}
      placeholder={placeholder}
      searchPlaceholder={i18n.t('common.search')}
      value={selectedValue?.name}
      onChange={handleChange}
      onSearch={setSearchValue}
      options={getDimensionAndMeasureOptions({
        dimensionsAndMeasures: options,
        searchValue,
        theme,
      })}
      avoidCollisions={false}
    />
  );
};
