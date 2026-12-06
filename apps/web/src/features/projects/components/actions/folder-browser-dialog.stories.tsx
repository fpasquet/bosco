import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { wwwListing } from '../../fixtures';
import { FolderBrowserDialog } from './folder-browser-dialog';

const meta = {
  title: 'Features/Projects/FolderBrowserDialog',
  component: FolderBrowserDialog,
  parameters: { docs: { story: { inline: false, height: '640px' } } },
  args: {
    group: null,
    groups: [
      { id: 2, name: 'Club des Trois Lacs' },
      { id: 3, name: 'Gîtes du Haut-Vallon' },
    ],
    listing: wwwListing,
    onAdd: fn(() => Promise.resolve()),
    onClose: fn(),
    onOpen: fn(),
    open: true,
  },
} satisfies Meta<typeof FolderBrowserDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Dossier ~/www ouvert, rien de coché : la fenêtre garde la sélection et le groupe choisi. */
export const Default: Story = {};

/** Ouvert depuis les réglages du groupe Club des Trois Lacs : le groupe est choisi d'avance. */
export const FromGroup: Story = { args: { group: 2 } };
