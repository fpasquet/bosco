import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SandboxSummary } from './sandbox-summary';

const meta = {
  title: 'Features/Sessions/SandboxSummary',
  component: SandboxSummary,
  parameters: { layout: 'padded' },
  args: { branch: 'feat/tarifs-ete', domains: 2, names: ['site-clubs'] },
  decorators: [
    (Story) => (
      <div className="flex max-w-sm flex-col gap-3 text-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SandboxSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Une copie du projet, sur la branche de la session. */
export const Default: Story = {};

/** Une copie de chaque projet, et les domaines de tous les projets réunis. */
export const SeveralProjects: Story = {
  args: { branch: 'sa propre branche', domains: 4, names: ['api-tarifs', 'creneaux', 'site-clubs'] },
};
