import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { STORY_DAYS } from '../../fixtures';
import { UsageTable } from './usage-table';

const meta = {
  title: 'Features/Usage/Charts/UsageTable',
  component: UsageTable,
  parameters: { layout: 'padded' },
  args: { days: STORY_DAYS.slice(-7), today: '2026-11-17' },
} satisfies Meta<typeof UsageTable>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Vue en tableau du graphique : les mêmes données, une ligne par jour, le jour en cours en tête. */
export const Default: Story = {};
