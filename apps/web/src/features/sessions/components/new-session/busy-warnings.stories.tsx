import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type { SessionDto } from '@bosco/domain';
import type { OptionProject } from '../../lib/new-session';
import { STORY_SESSIONS } from '../../fixtures';
import { BusyWarnings } from './busy-warnings';

const project = (id: number, name: string): OptionProject => ({
  branch: 'develop',
  changes: 0,
  domains: [],
  git: true,
  id,
  name,
  place: null,
  root: `/home/dev/www/${name}`,
  startBranch: null,
});

const SESSION = { ...(STORY_SESSIONS[0] as SessionDto), openInTerminal: true };

const meta = {
  title: 'Features/Sessions/BusyWarnings',
  component: BusyWarnings,
  parameters: { layout: 'padded' },
  args: { busy: [{ project: project(5, 'site-clubs'), session: SESSION }], named: false },
  decorators: [
    (Story) => (
      <div className="flex max-w-xl flex-col gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BusyWarnings>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Une session du terminal encore ouverte dans le dossier du projet. */
export const Default: Story = {};

/** Plusieurs projets : chaque avertissement nomme le sien. */
export const SeveralProjects: Story = {
  args: {
    busy: [
      { project: project(3, 'api-tarifs'), session: SESSION },
      { project: project(4, 'creneaux'), session: { ...SESSION, id: '1f4c7b20' } },
    ],
    named: true,
  },
};
