import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { STORY_RUNNING, STORY_SESSIONS, STORY_SOURCES, STORY_WAITING } from '../../fixtures';
import { PlaceSessions } from './place-sessions';

const inMaison = STORY_SESSIONS.filter((session) => session.project?.name === 'maison');

const meta = {
  title: 'Features/Sessions/PlaceSessions',
  component: PlaceSessions,
  parameters: { layout: 'padded' },
  args: {
    kind: 'project',
    sessions: inMaison,
    also: [],
    sources: STORY_SOURCES,
    now: new Date(),
    offline: false,
    connection: null,
    busyId: null,
    confirming: null,
    onAllow: fn(),
    onCancelAllow: fn(),
    onConfirmAllow: fn(),
  },
} satisfies Meta<typeof PlaceSessions>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Page du projet maison : la colonne « Dossier » situe chaque session. */
export const InAProject: Story = {};

/** Une session d'outils-node voit aussi maison : elle compte dans son projet principal. */
export const AlsoInTheProject: Story = {
  args: {
    also: [
      {
        ...(STORY_SESSIONS[2] ?? STORY_RUNNING),
        addedProjects: [{ id: 1, name: 'maison', root: '/home/dev/www/maison' }],
      },
    ],
  },
};

/** Page d'un groupe : la colonne « Projet » ouvre la page de chaque projet. */
export const InAGroup: Story = { args: { kind: 'group', sessions: STORY_SESSIONS } };

/** Suivi en direct : les sessions du projet qui t'attendent passent en tête. */
export const WithLiveTracking: Story = {
  args: {
    sessions: [...STORY_WAITING, ...inMaison.slice(1)],
    sources: STORY_SOURCES.map((source) => ({ ...source, liveTracking: true })),
  },
};

export const Empty: Story = { args: { sessions: [] } };
