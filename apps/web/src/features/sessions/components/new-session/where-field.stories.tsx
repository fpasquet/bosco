import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { WhereField } from './where-field';

const meta = {
  title: 'Features/Sessions/WhereField',
  component: WhereField,
  parameters: { layout: 'padded' },
  args: { onChoose: fn(), unavailable: null, where: 'workstation' },
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WhereField>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Sur le poste. */
export const Default: Story = {};

/** Dans un bac à sable. */
export const Sandbox: Story = { args: { where: 'sandbox' } };

/** Bac à sable grisé, avec sa raison. */
export const SandboxUnavailable: Story = { args: { unavailable: 'Docker ne répond pas' } };
