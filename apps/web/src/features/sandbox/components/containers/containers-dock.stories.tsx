import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { STORY_CONTAINERS, STORY_DOCKER_DOWN } from '../../fixtures';
import { ContainersDock } from './containers-dock';

const meta = {
  title: 'Features/Sandbox/ContainersDock',
  component: ContainersDock,
  parameters: { layout: 'fullscreen' },
  args: {
    view: STORY_CONTAINERS,
    retrying: false,
    onClose: fn(),
    onInterrupt: fn(),
    onRetry: fn(),
  },
  decorators: [
    (Story) => (
      <div className="relative h-screen bg-canvas">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ContainersDock>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Un bac à sable près de son plafond, un autre, et un tour piloté sur le poste. */
export const Running: Story = {};

/** Docker ne répond plus, la dernière mesure reste, datée, actions désactivées. */
export const DockerDown: Story = { args: { view: STORY_DOCKER_DOWN } };
