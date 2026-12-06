import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { STORY_GROUPS, STORY_SESSIONS, STORY_SOURCES, STORY_WAITING } from '../../fixtures';
import { LiveOverview } from './live-overview';

/** Profils avec le suivi en direct : le bandeau T'attend s'affiche. */
const LIVE_SOURCES = STORY_SOURCES.map((source) => ({ ...source, liveTracking: true }));

const meta = {
  title: 'Features/Sessions/LiveOverview',
  component: LiveOverview,
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Vue d’ensemble',
    now: new Date(),
    connection: null,
    sources: STORY_SOURCES,
    sessions: STORY_SESSIONS,
    groups: STORY_GROUPS,
    progress: null,
    grouping: 'project',
    hideInactive: false,
    offline: false,
    busyId: null,
    confirming: null,
    onAllow: fn(),
    onCancelAllow: fn(),
    onConfirmAllow: fn(),
    onGroupingChange: fn(),
    onHideInactiveChange: fn(),
  },
} satisfies Meta<typeof LiveOverview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ByProject: Story = {};

export const ByGroup: Story = { args: { grouping: 'group' } };

export const ByState: Story = {
  args: { grouping: 'state', sessions: [...STORY_WAITING, ...STORY_SESSIONS.slice(2)], sources: LIVE_SOURCES },
};

/** Suivi en direct : les sessions qui t'attendent passent en tête. */
export const WithLiveTracking: Story = {
  args: { sessions: [...STORY_WAITING, ...STORY_SESSIONS.slice(2)], sources: LIVE_SOURCES },
};

export const Loading: Story = { args: { sessions: undefined } };

/** Première lecture de l'historique : les sessions arrivent au fil de la lecture. */
export const Importing: Story = {
  args: { sessions: STORY_SESSIONS.slice(0, 2), progress: { read: 1240, total: 3180 } },
};

export const Empty: Story = { args: { sessions: [] } };
