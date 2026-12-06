import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type { AboutDto } from '@bosco/domain';
import { AvailableRelease } from './available-release';

const ABOUT: AboutDto = {
  version: '0.2.0',
  commit: null,
  release: true,
  install: 'deb',
  updates: {
    enabled: true,
    channel: 'stable',
    checkedAt: '2026-11-24T12:40:00.000Z',
    error: null,
    available: {
      version: '0.3.0',
      publishedAt: '2026-11-24T10:00:00.000Z',
      notes: '### Nouveautés\n\n- **about** · Show the version and the changelog in the settings',
      url: 'https://github.com/fpasquet/bosco/releases/tag/v0.3.0',
      downloads: {
        apk: 'https://github.com/fpasquet/bosco/releases/download/v0.3.0/bosco.apk',
        appImage: 'https://github.com/fpasquet/bosco/releases/download/v0.3.0/Bosco.AppImage',
        deb: 'https://github.com/fpasquet/bosco/releases/download/v0.3.0/x.deb',
      },
    },
    dismissed: false,
  },
  installed: null,
};

const meta = {
  title: 'Features/About/AvailableRelease',
  component: AvailableRelease,
  parameters: { layout: 'padded' },
  args: { about: ABOUT, phone: false },
} satisfies Meta<typeof AvailableRelease>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Installée par le paquet .deb : ses notes et le nouveau paquet à télécharger. */
export const Deb: Story = {};

/** Installée en AppImage : elle se télécharge seule, rien à proposer que la page de la release. */
export const AppImage: Story = { args: { about: { ...ABOUT, install: 'appimage' } } };

/** Sur le téléphone : l'APK à télécharger. */
export const Phone: Story = {
  args: { phone: true },
  globals: { viewport: { value: 'mobile1' } },
};
