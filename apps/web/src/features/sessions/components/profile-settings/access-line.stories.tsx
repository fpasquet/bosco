import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { AccessLine } from './access-line';

const meta = {
  title: 'Features/Sessions/AccessLine',
  component: AccessLine,
  parameters: { layout: 'padded' },
  args: {
    access: { kind: 'login', problem: null, tokenFile: null },
    busy: false,
    onRemoveToken: fn(),
    onUseToken: fn(),
    tokenPath: null,
  },
  decorators: [
    (Story) => (
      <div className="max-w-3xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AccessLine>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Connexion Claude du profil (/login). */
export const Default: Story = {};

/** Jeton longue durée déclaré : son fichier, à changer ou à retirer. */
export const Token: Story = {
  args: {
    access: { kind: 'token', problem: null, tokenFile: '/home/camille/.config/claude/token' },
    tokenPath: '~/.config/claude/token',
  },
};

/** Jeton illisible : le problème s'affiche sous l'accès. */
export const TokenProblem: Story = {
  args: {
    access: {
      kind: 'none',
      problem: 'Le fichier du jeton est introuvable.',
      tokenFile: '/home/camille/.config/claude/token',
    },
    tokenPath: '~/.config/claude/token',
  },
};

/** Sans accès : les deux voies. */
export const NoAccess: Story = { args: { access: { kind: 'none', problem: null, tokenFile: null } } };
