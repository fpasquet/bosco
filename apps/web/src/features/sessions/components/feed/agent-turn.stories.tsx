import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { STORY_CONVERSATION } from '../../fixtures';
import { AgentTurn } from './agent-turn';

const agentTurn = STORY_CONVERSATION.turns.find((turn) => turn.role === 'assistant');
if (!agentTurn) throw new Error('The story conversation has no agent turn');
const minutesAfter = (minutes: number) => new Date(Date.parse(agentTurn.at) + minutes * 60_000).toISOString();

const meta = {
  title: 'Features/Sessions/AgentTurn',
  component: AgentTurn,
  parameters: { layout: 'padded', nextjs: { appDirectory: true } },
  args: { turn: agentTurn, live: true, current: true },
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AgentTurn>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Le tour en cours : l'agent y travaille encore. */
export const Running: Story = {};

export const Ended: Story = { args: { live: false, current: false } };

/** Bac à sable : une sortie réseau refusée à l'endroit du tour où l'agent l'a tentée. */
export const SandboxRefusal: Story = {
  args: {
    live: false,
    current: false,
    refusals: [{ at: minutesAfter(1), count: 2, host: 'raw.githubusercontent.com' }],
    refusalsProject: { id: 1, name: 'api-tarifs' },
  },
};
