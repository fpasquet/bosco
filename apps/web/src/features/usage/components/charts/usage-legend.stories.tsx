import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { UsageLegend } from './usage-legend';

const meta = {
  title: 'Features/Usage/Charts/UsageLegend',
  component: UsageLegend,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof UsageLegend>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Les quatre séries du graphique, dans leur ordre fixe, chacune avec sa couleur et son nom. */
export const Default: Story = {};
