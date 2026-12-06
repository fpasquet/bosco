import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { ChannelPanel } from './channel-panel';

const profile = {
  command: 'CLAUDE_CONFIG_DIR=~/.claude-perso claude --dangerously-load-development-channels server:bosco-channel',
  installed: false,
  label: 'perso',
  path: '/home/dev/.claude-perso',
};

const meta = {
  title: 'Features/Sessions/ChannelPanel',
  component: ChannelPanel,
  parameters: { layout: 'fullscreen', docs: { story: { inline: false } } },
  args: {
    busy: false,
    onClose: fn(),
    onCopy: fn(),
    onInstall: fn(),
    onUninstall: fn(),
    profile,
    shownPath: '~/.claude-perso',
  },
} satisfies Meta<typeof ChannelPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Canal pas encore installé dans le profil. */
export const NotInstalled: Story = {};

/** Canal installé : la commande qui lance une session avec lui, et son alias. */
export const Installed: Story = { args: { profile: { ...profile, installed: true } } };
