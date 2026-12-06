import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { STORY_CONTAINERS, STORY_DOCKER_DOWN } from '../../fixtures';
import { ContainersSummary } from './containers-summary';

const meta = {
  title: 'Features/Sandbox/ContainersSummary',
  component: ContainersSummary,
  args: { view: STORY_CONTAINERS, open: false, onToggle: fn() },
  decorators: [
    (Story) => (
      <div className="w-60 bg-nav p-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ContainersSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

/** « Conteneurs · 2 agents · 5,7 Go » en bas de la barre latérale. */
export const Running: Story = {};

/** « Docker ne répond pas », en orange : Bosco ne sait plus si quelque chose tourne. */
export const DockerDown: Story = { args: { view: STORY_DOCKER_DOWN } };
