import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type { OptionProject } from '../../lib/new-session';
import { NewSessionSummary } from './new-session-summary';

const project = (id: number, name: string, domains: string[] = []): OptionProject => ({
  branch: 'develop',
  changes: 0,
  domains,
  git: true,
  id,
  name,
  place: null,
  root: `/home/dev/www/${name}`,
  startBranch: null,
});

const API_TARIFS = project(3, 'api-tarifs', ['api.stripe.com']);
const CRENEAUX = project(4, 'creneaux', ['maps.googleapis.com']);
const SITE_CLUBS = project(5, 'site-clubs');

const meta = {
  title: 'Features/Sessions/NewSessionSummary',
  component: NewSessionSummary,
  parameters: { layout: 'padded' },
  args: {
    branch: '',
    checkout: null,
    chosen: [SITE_CLUBS],
    general: ['registry.npmjs.org', 'github.com'],
    sandboxed: false,
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NewSessionSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Sur le poste, dans le dossier du projet. */
export const Default: Story = {};

/** Sur le poste, avec les autres projets du groupe. */
export const SeveralProjects: Story = {
  args: { chosen: [API_TARIFS, CRENEAUX, SITE_CLUBS], checkout: 'le worktree feat/tarifs' },
};

/** En bac à sable, une copie du projet sur la branche de la session. */
export const Sandbox: Story = { args: { sandboxed: true, branch: 'feat/tarifs-ete' } };

/** En bac à sable avec plusieurs projets : les domaines des projets s'ajoutent à la liste générale. */
export const SandboxSeveralProjects: Story = {
  args: { sandboxed: true, chosen: [API_TARIFS, CRENEAUX, SITE_CLUBS] },
};
