import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { NotificationBell } from './notification-bell';

const meta = {
  title: 'Features/Notifications/NotificationBell',
  component: NotificationBell,
  decorators: [
    (Story) => (
      <div className="flex bg-nav p-3">
        <Story />
      </div>
    ),
  ],
  args: { unread: 2, onClick: fn() },
} satisfies Meta<typeof NotificationBell>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Deux notifications non lues dans la coquille. */
export const Unread: Story = {};

/** Tout est lu : la cloche seule. */
export const AllRead: Story = { args: { unread: 0 } };
