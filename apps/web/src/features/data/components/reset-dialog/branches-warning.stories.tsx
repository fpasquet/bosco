import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { BranchesWarning } from './branches-warning';

const meta = {
  title: 'Features/Data/BranchesWarning',
  component: BranchesWarning,
  parameters: { layout: 'padded' },
  args: { branches: ['bosco/s-bloc-tarifs'] },
  // L'avertissement est un élément de la liste de la fenêtre de réinitialisation
  decorators: [
    (Story) => (
      <ul className="flex flex-col gap-2.5 text-sm">
        <Story />
      </ul>
    ),
  ],
} satisfies Meta<typeof BranchesWarning>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Une branche de bac à sable pas encore récupérée. */
export const OneBranch: Story = {};

/** Plusieurs branches, perdues ensemble. */
export const SeveralBranches: Story = {
  args: { branches: ['bosco/s-bloc-tarifs', 'bosco/s-creneaux-export'] },
};
