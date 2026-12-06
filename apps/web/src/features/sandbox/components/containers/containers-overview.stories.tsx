import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { STORY_CONTAINERS, STORY_DOCKER_DOWN } from '../../fixtures';
import { ContainersOverview } from './containers-overview';

const meta = {
  title: 'Features/Sandbox/ContainersOverview',
  component: ContainersOverview,
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'mobile1' } },
  args: {
    view: STORY_CONTAINERS,
    retrying: false,
    onInterrupt: fn(),
    onRetry: fn(),
  },
} satisfies Meta<typeof ContainersOverview>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Le total en tête, deux bacs à sable (l'un avec ses services de données) et un tour piloté sur le poste. */
export const Running: Story = {};

/** Docker ne répond plus : les dernières mesures restent, datées, et « Voir la session » est désactivé. */
export const DockerDown: Story = { args: { view: STORY_DOCKER_DOWN } };

/** Rien ne tourne en ce moment. */
export const Idle: Story = {
  args: {
    view: {
      ...STORY_CONTAINERS,
      piloted: [],
      sandboxes: [],
      totals: { cpu: 0, memory: 0, piloted: 0, sandboxes: 0 },
    },
  },
};
