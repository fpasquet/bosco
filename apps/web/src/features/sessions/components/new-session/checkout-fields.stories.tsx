import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import type { ProjectCheckoutsDto } from '@bosco/domain';
import type { OptionProject } from '../../lib/new-session';
import { CheckoutFields } from './checkout-fields';

const project = (id: number, name: string, overrides: Partial<OptionProject> = {}): OptionProject => ({
  branch: 'main',
  changes: 0,
  domains: [],
  git: true,
  id,
  name,
  place: null,
  root: `/home/dev/www/${name}`,
  startBranch: null,
  ...overrides,
});

const SITE_CLUBS = project(5, 'site-clubs', { changes: 3 });
const API_TARIFS = project(3, 'api-tarifs');
const CRENEAUX = project(4, 'creneaux', { git: false, branch: null, changes: null });

const CHECKOUTS: Record<string, ProjectCheckoutsDto> = {
  [SITE_CLUBS.root]: {
    active: 'main',
    branches: ['develop', 'fix/creneaux'],
    worktrees: [{ branch: 'feat/tarifs', path: `${SITE_CLUBS.root}/.claude/worktrees/tarifs` }],
  },
  [API_TARIFS.root]: { active: 'main', branches: ['develop'], worktrees: [] },
};

const meta = {
  title: 'Features/Sessions/CheckoutFields',
  component: CheckoutFields,
  parameters: { layout: 'padded' },
  args: {
    checkoutsOf: (root) => CHECKOUTS[root],
    chosen: [SITE_CLUBS],
    onChange: fn(),
    sandboxed: false,
    values: {},
  },
} satisfies Meta<typeof CheckoutFields>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Un seul projet : son champ, et ce que fait le choix dessous. */
export const Default: Story = {};

/** Un worktree choisi : la session travaille dans son dossier. */
export const Worktree: Story = {
  args: { values: { [SITE_CLUBS.root]: `worktree:${SITE_CLUBS.root}/.claude/worktrees/tarifs` } },
};

/** En bac à sable : d'où part la copie, et les fichiers modifiés qu'elle ne prend pas. */
export const Sandbox: Story = { args: { sandboxed: true } };

/** Plusieurs projets : un tableau, un projet sans git garde son dossier. */
export const SeveralProjects: Story = { args: { chosen: [API_TARIFS, SITE_CLUBS, CRENEAUX] } };

/** Plusieurs projets en bac à sable : la colonne « Copie » dit ce qui n'est pas copié. */
export const SeveralProjectsSandbox: Story = { args: { chosen: [API_TARIFS, SITE_CLUBS], sandboxed: true } };
