import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { clubsGroup } from '../../fixtures';
import { GroupChangeDialog } from './group-change-dialog';

const meta = {
  title: 'Features/Projects/GroupChangeDialog',
  component: GroupChangeDialog,
  parameters: { docs: { story: { inline: false, height: '320px' } } },
  args: {
    busy: false,
    group: clubsGroup,
    pending: { kind: 'instructions', text: clubsGroup.instructions },
    onCancel: fn(),
    onConfirm: fn(),
  },
} satisfies Meta<typeof GroupChangeDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Instructions enregistrées : elles arrivent aux prochains agents de tous les projets du groupe. */
export const Instructions: Story = {};

/** Un projet retiré du groupe : seuls les projets touchés se comptent. */
export const Projects: Story = {
  args: { pending: { kind: 'projects', projects: clubsGroup.projects.slice(0, 2), touched: ['site-clubs'] } },
};

/** Supprimer le groupe ne retire aucun projet. */
export const Delete: Story = { args: { pending: { kind: 'delete' } } };
