import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { PairingForm, type PairingResult } from './pairing-form';

const meta = {
  title: 'Features/Sessions/PairingForm',
  component: PairingForm,
  parameters: { layout: 'fullscreen' },
  args: { onClaim: fn((): Promise<PairingResult> => Promise.resolve('accepted')), scanned: null },
} satisfies Meta<typeof PairingForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const EnterTheCode: Story = {};

/** Le champ ne garde que 6 chiffres : l'espace d'un code collé et un septième chiffre sont écartés. */
export const SixDigitsOnly: Story = {
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Code à 6 chiffres');
    await userEvent.type(field, '482 9137');
    await expect(field).toHaveValue('482913');
    await expect(within(canvasElement).getByRole('button', { name: 'Appairer' })).toBeEnabled();
  },
};

/** Code refusé par le poste : le message se pose sur le champ, la saisie reste à la personne. */
export const WrongCode: Story = {
  args: { onClaim: fn((): Promise<PairingResult> => Promise.resolve('wrong')) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('Code à 6 chiffres'), '482913');
    await userEvent.click(canvas.getByRole('button', { name: 'Appairer' }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Code incorrect');
  },
};
