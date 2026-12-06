import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { STORY_CONVERSATION } from '../../fixtures';
import { UserTurn } from './user-turn';

const userTurn = STORY_CONVERSATION.turns.find((turn) => turn.role === 'user');
if (!userTurn) throw new Error('The story conversation has no user turn');

const meta = {
  title: 'Features/Sessions/UserTurn',
  component: UserTurn,
  parameters: { layout: 'padded' },
  args: { turn: userTurn },
  decorators: [
    (Story) => (
      <div className="flex max-w-2xl flex-col">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UserTurn>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Message écrit dans Bosco à une session ouverte dans un terminal, par le canal. */
export const ViaChannel: Story = { args: { turn: { ...userTurn, viaChannel: true } } };
