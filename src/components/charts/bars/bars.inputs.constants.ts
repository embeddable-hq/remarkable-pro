import { inputs } from '../../component.inputs.constants';
import { subInputs } from '../../component.subinputs.constants';

export const barAxis = {
  ...inputs.dimensionWithGranularitySelectField,
  inputs: [...inputs.dimensionWithGranularitySelectField.inputs, subInputs.customOrder],
};

export const barGroupBy = {
  ...inputs.groupBy,
  inputs: [...inputs.groupBy.inputs, subInputs.customOrder],
};
