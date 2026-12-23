import { Measure } from '@embeddable.com/core';
import { EditorCard } from '../shared/EditorCard/EditorCard';
import { resolveI18nProps } from '../../component.utils';
import { ChartCardHeaderProps } from '../../charts/shared/ChartCard/ChartCard';
import { Theme } from '../../../theme/theme.types';
import { useTheme } from '@embeddable.com/react';
import { i18nSetup } from '../../../theme/i18n/i18n';
import { DimensionAndMeasureSingleSelectField } from '../shared/DimensionAndMeasureSingleSelectField/DimensionAndMeasureSingleSelectField';
import { dispatchEventUserInteraction } from '../../../utils/events.utils';

export type MeasureSingleSelectFieldProProps = {
  selectedMeasure?: Measure;
  measureOptions: Measure[];
  placeholder?: string;
  clearable?: boolean;
  componentName?: string;
  trackingId?: string;
  onChange: (value: Measure | undefined) => void;
} & ChartCardHeaderProps;

const MeasureSingleSelectFieldPro = (props: MeasureSingleSelectFieldProProps) => {
  const theme = useTheme() as Theme;
  i18nSetup(theme);

  const { selectedMeasure, measureOptions, clearable, componentName, trackingId, onChange } = props;
  const { title, description, tooltip, placeholder } = resolveI18nProps(props);

  const handleChange = (value: Measure | undefined, isUserAction?: boolean) => {
    if (isUserAction) {
      dispatchEventUserInteraction({ componentName, trackingId, value });
    }
    onChange(value);
  };

  return (
    <EditorCard title={title} description={description} tooltip={tooltip}>
      <DimensionAndMeasureSingleSelectField<Measure>
        ariaLabel={title}
        selectedValue={selectedMeasure}
        options={measureOptions}
        placeholder={placeholder}
        clearable={clearable}
        onChange={handleChange}
      />
    </EditorCard>
  );
};

export default MeasureSingleSelectFieldPro;
