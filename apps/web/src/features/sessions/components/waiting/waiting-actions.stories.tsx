import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { STORY_RUNNING, STORY_WAITING } from '../../fixtures';
import { WaitingActions } from './waiting-actions';

const [turn = STORY_RUNNING, permission = STORY_RUNNING] = STORY_WAITING;

const meta = {
  title: 'Features/Sessions/WaitingActions',
  component: WaitingActions,
  parameters: { layout: 'padded' },
  args: { session: permission, busyId: null, onAllow: fn() },
} satisfies Meta<typeof WaitingActions>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Autorisation demandée : « Refuser » ouvre le détail, « Autoriser » répond aussitôt. */
export const Permission: Story = {};

export const Answering: Story = { args: { busyId: 'c41e9a07' } };

/** Bosco injoignable : la réponse se donne dans le terminal. */
export const Offline: Story = { args: { offline: true } };

/** Tour terminé : il se répond dans le terminal. */
export const TurnEnded: Story = { args: { session: turn } };
