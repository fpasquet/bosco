import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { PhoneAccess } from './phone-access';

const enabled = { enabled: true, fingerprint: null, urls: ['https://192.168.1.24:4871'] };

const meta = {
  title: 'Features/Sessions/PhoneAccess',
  component: PhoneAccess,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <section
        aria-label="Accès depuis le téléphone"
        className="rounded-card border border-line bg-surface shadow-card"
      >
        <Story />
      </section>
    ),
  ],
  args: {
    access: { enabled: false, fingerprint: null, urls: [] },
    code: null,
    devices: [],
    issuing: false,
    now: new Date(),
    onCancelCode: fn(),
    onCopy: fn(),
    onEnabledChange: fn(),
    onNewCode: fn(),
    onPair: fn(),
    onRevoke: fn(),
    switching: false,
  },
} satisfies Meta<typeof PhoneAccess>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Désactivé par défaut : aucun accès en dehors du poste. */
export const Disabled: Story = {};

/** Activé sur le réseau local, avec un téléphone appairé. */
export const Enabled: Story = {
  args: {
    access: enabled,
    devices: [{ id: 'pixel', name: 'Pixel 8', pairedAt: new Date(Date.now() - 3 * 86_400_000).toISOString() }],
  },
};

/** « Appairer un téléphone » : la fenêtre montre le code et le QR code. */
export const Pairing: Story = {
  parameters: { docs: { story: { inline: false } } },
  args: {
    access: enabled,
    code: { code: '482913', attempts: 5, expiresAt: new Date(Date.now() + 272_000).toISOString() },
  },
};
