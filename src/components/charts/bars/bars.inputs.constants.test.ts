import { barAxis, barGroupBy } from './bars.inputs.constants';
import { inputs } from '../../component.inputs.constants';
import { subInputs } from '../../component.subinputs.constants';

describe('bar inputs', () => {
  it('adds the custom value order to the axis input', () => {
    expect(barAxis.name).toBe(inputs.dimensionWithGranularitySelectField.name);
    expect(barAxis.inputs).toEqual([
      ...inputs.dimensionWithGranularitySelectField.inputs,
      subInputs.customOrder,
    ]);
  });

  it('adds the custom value order to the group-by input', () => {
    expect(barGroupBy.name).toBe(inputs.groupBy.name);
    expect(barGroupBy.inputs).toEqual([...inputs.groupBy.inputs, subInputs.customOrder]);
  });
});
