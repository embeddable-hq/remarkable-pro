import { defineComponent } from '@embeddable.com/react';
import { sankeyChartPro } from './definition';

export const preview = sankeyChartPro.preview;

export const meta = sankeyChartPro.meta;

export default defineComponent(sankeyChartPro.Component, meta, sankeyChartPro.config);
