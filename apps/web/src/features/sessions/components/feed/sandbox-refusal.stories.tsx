import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SandboxRefusal } from './sandbox-refusal';

const meta = {
  title: 'Features/Sessions/SandboxRefusal',
  component: SandboxRefusal,
  parameters: { layout: 'padded', nextjs: { appDirectory: true } },
  args: {
    at: '2026-11-06T15:07:00.000Z',
    count: 1,
    host: 'raw.githubusercontent.com',
    project: { id: 1, name: 'maison' },
  },
} satisfies Meta<typeof SandboxRefusal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Plusieurs refus du même domaine dans un tour : une seule ligne, avec le nombre de tentatives. */
export const Repeated: Story = { args: { count: 3 } };

/** Session hors projet : seule la liste générale reçoit le domaine. */
export const WithoutProject: Story = { args: { project: null } };
