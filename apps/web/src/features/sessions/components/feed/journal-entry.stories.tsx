import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { STORY_JOURNAL } from '../../fixtures';
import { JournalEntry } from './journal-entry';

const entryOf = (kind: (typeof STORY_JOURNAL)[number]['kind']) => {
  const entry = STORY_JOURNAL.findLast((candidate) => candidate.kind === kind);
  if (!entry) throw new Error(`The story journal has no ${kind} entry`);
  return entry;
};

const meta = {
  title: 'Features/Sessions/JournalEntry',
  component: JournalEntry,
  parameters: { layout: 'padded' },
  args: { entry: entryOf('prompt'), current: false },
  decorators: [
    (Story) => (
      <ol className="flex max-w-2xl flex-col">
        <Story />
      </ol>
    ),
  ],
} satisfies Meta<typeof JournalEntry>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Ta demande. */
export const Prompt: Story = {};

/** Une réponse de l'agent. */
export const Reply: Story = { args: { entry: entryOf('reply') } };

/** Un outil terminé. */
export const Tool: Story = { args: { entry: entryOf('tool') } };

/** Le dernier outil d'une session qui tourne : il est en cours. */
export const Running: Story = { args: { entry: entryOf('tool'), current: true } };

/** « Approuver pour moi » suspendu par Claude Code. */
export const AutoModeSuspended: Story = {
  args: { entry: { at: entryOf('tool').at, count: 3, kind: 'autoModeSuspended', seq: 9, total: false } },
};
