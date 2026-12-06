import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import type { OptionProject } from '../../lib/new-session';
import { SandboxFields } from './sandbox-fields';

const project = (id: number, name: string): OptionProject => ({
  branch: 'develop',
  changes: 0,
  domains: [],
  git: true,
  id,
  name,
  place: 'sandbox',
  root: `/home/dev/www/${name}`,
  startBranch: null,
});

const meta = {
  title: 'Features/Sessions/SandboxFields',
  component: SandboxFields,
  parameters: { layout: 'padded' },
  args: { branch: '', chosen: [project(5, 'site-clubs')], onBranch: fn() },
} satisfies Meta<typeof SandboxFields>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Sans nom : Bosco en propose un d'après le premier message. */
export const Default: Story = {};

/** Un nom choisi, créé dans chacun des projets. */
export const SeveralProjects: Story = {
  args: { branch: 'feat/tarifs-ete', chosen: [project(3, 'api-tarifs'), project(4, 'creneaux')] },
};
