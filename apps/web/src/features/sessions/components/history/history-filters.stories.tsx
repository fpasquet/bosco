import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { HistoryFilters } from './history-filters';

const meta = {
  title: 'Features/Sessions/HistoryFilters',
  component: HistoryFilters,
  parameters: { layout: 'padded' },
  args: {
    filters: { days: 7, group: null, profile: null, query: '', project: null, state: null },
    groups: [
      { id: 2, name: 'Perso' },
      { id: 3, name: 'Node.js' },
    ],
    onChange: fn(),
    profiles: [
      { id: 'pro', label: 'pro' },
      { id: 'perso', label: 'perso' },
    ],
    projects: ['maison', 'outils-node', 'site-perso'],
  },
} satisfies Meta<typeof HistoryFilters>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Une recherche et des filtres cumulés : projet, profil et état. */
export const Filtered: Story = {
  args: {
    filters: { days: 30, group: null, profile: 'perso', query: 'migration', project: 'maison', state: 'ended' },
  },
};
