import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { WorkstationSummary } from './workstation-summary';

const meta = {
  title: 'Features/Sessions/WorkstationSummary',
  component: WorkstationSummary,
  parameters: { layout: 'padded' },
  args: { checkout: null, others: [], principal: 'site-clubs' },
  decorators: [
    (Story) => (
      <div className="flex max-w-sm flex-col gap-3 text-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkstationSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Dans le dossier du projet, comme dans un terminal. */
export const Default: Story = {};

/** Sur un worktree choisi. */
export const Worktree: Story = { args: { checkout: 'le worktree feat/tarifs' } };

/** Avec d'autres projets, que la session voit en plus du principal. */
export const SeveralProjects: Story = {
  args: { principal: 'api-tarifs', others: ['creneaux', 'site-clubs'], checkout: 'la branche develop' },
};
