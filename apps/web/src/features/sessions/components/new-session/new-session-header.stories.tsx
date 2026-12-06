import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NewSessionHeader } from './new-session-header';

const meta = {
  title: 'Features/Sessions/NewSessionHeader',
  component: NewSessionHeader,
  parameters: { layout: 'padded' },
  args: { group: null, principal: 'site-clubs', start: { back: '/', crumbs: [] } },
} satisfies Meta<typeof NewSessionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Partie de la vue d'ensemble : « Annuler » y revient. */
export const Default: Story = {};

/** Partie de la page d'un projet : le fil d'Ariane y mène. */
export const FromProject: Story = {
  args: {
    start: {
      back: '/projects/5/sessions',
      crumbs: [
        { href: '/projects', label: 'Projets' },
        { href: '/projects/5/sessions', label: 'site-clubs' },
      ],
    },
  },
};

/** Partie d'un groupe : le groupe et le projet principal sous le titre. */
export const FromGroup: Story = {
  args: {
    group: 'Club des Trois Lacs',
    principal: 'api-tarifs',
    start: {
      back: '/groups/2/sessions',
      crumbs: [
        { href: '/projects', label: 'Groupes' },
        { href: '/groups/2/sessions', label: 'Club des Trois Lacs' },
      ],
    },
  },
};
