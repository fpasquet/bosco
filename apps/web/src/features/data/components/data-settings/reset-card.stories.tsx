import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { ResetCard } from './reset-card';

const meta = {
  title: 'Features/Data/ResetCard',
  component: ResetCard,
  parameters: { layout: 'padded' },
  args: { onReset: fn() },
} satisfies Meta<typeof ResetCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Ce que la réinitialisation efface, retire des profils et arrête, avant d'ouvrir la confirmation. */
export const Default: Story = {};

export const Mobile: Story = { globals: { viewport: { value: 'mobile1' } } };
