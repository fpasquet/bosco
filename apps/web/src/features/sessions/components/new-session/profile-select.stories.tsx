import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { ProfileSelect } from './profile-select';

const meta = {
  title: 'Features/Sessions/ProfileSelect',
  component: ProfileSelect,
  parameters: { layout: 'padded' },
  args: {
    defaults: {
      effort: { origin: { level: 'none' }, value: null },
      model: { origin: { level: 'none' }, value: null },
      permissionMode: { origin: { level: 'none' }, value: 'ask' },
      profile: { origin: { level: 'defaultProfile' }, value: '/home/dev/.claude' },
    },
    onChange: fn(),
    profile: '/home/dev/.claude',
    profiles: [
      { access: 'login', account: 'dev@trois-lacs.fr', label: 'pro', path: '/home/dev/.claude' },
      { access: 'token', account: null, label: 'perso', path: '/home/dev/.claude-perso' },
    ],
    unavailable: [],
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProfileSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Le profil par défaut choisi, avec son origine et son compte. */
export const Default: Story = {};

/** Un profil surveillé sans accès : grisé, avec le chemin vers ses réglages. */
export const UnavailableProfile: Story = {
  args: {
    unavailable: [{ label: 'ultra', path: '/home/dev/.claude-ultra', problem: 'Connexion expirée', sourceId: 'ultra' }],
  },
};

/** Aucun profil avec un accès Claude. */
export const NoProfile: Story = {
  args: {
    defaults: undefined,
    profile: null,
    profiles: [],
    unavailable: [{ label: 'pro', path: '/home/dev/.claude', problem: null, sourceId: 'pro' }],
  },
};
