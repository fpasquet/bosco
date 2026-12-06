import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import type { PilotDto, SessionDto } from '@bosco/domain';
import { STORY_RUNNING } from '../../fixtures';
import { PilotPanel } from './pilot-panel';

const PILOT: PilotDto = {
  pending: null,
  projects: [],
  running: false,
  sandbox: null,
  settings: { effort: null, model: 'claude-sonnet-5-5', permissionMode: 'ask' },
  since: '2026-11-06T14:02:00.000Z',
};

/** La session S3 pilotée dans Bosco depuis le début de l'après-midi. */
const PILOTED: SessionDto = { ...STORY_RUNNING, pilot: PILOT };

const meta = {
  title: 'Features/Sessions/PilotPanel',
  component: PilotPanel,
  parameters: { layout: 'padded', nextjs: { appDirectory: true } },
  args: {
    session: PILOTED,
    onSend: fn(() => Promise.resolve()),
    onSettingsSave: fn(() => Promise.resolve()),
    onStop: fn(),
    suggest: fn(() => Promise.resolve([])),
  },
  decorators: [
    (Story) => (
      <div className="max-w-2xl rounded-card border border-line bg-surface">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PilotPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Session pilotée entre deux tours : la zone de message et ses réglages. */
export const Piloted: Story = {};

/** Un tour est en cours : le message attendra sa fin, le tour peut s'arrêter. */
export const Running: Story = { args: { session: { ...PILOTED, pilot: { ...PILOT, running: true } } } };

/** L'agent pose une question : la zone reste fermée jusqu'à la réponse. */
export const Asking: Story = {
  args: {
    session: {
      ...PILOTED,
      state: 'waiting',
      waiting: {
        kind: 'question',
        questions: [],
        requestId: 'q-1',
        since: '2026-11-06T15:10:00.000Z',
      },
    },
  },
};

/** Session close : le message la reprend dans Bosco, dans son projet. */
export const Closed: Story = { args: { session: { ...STORY_RUNNING, pilot: null, state: 'ended' } } };

/** Ouverte dans un terminal sans le canal de Bosco : on y répond là-bas. */
export const InTerminal: Story = { args: { session: { ...STORY_RUNNING, openInTerminal: true, channel: false } } };

/** Ouverte dans un terminal avec le canal de Bosco : un message en texte seulement. */
export const ViaChannel: Story = { args: { session: { ...STORY_RUNNING, openInTerminal: true, channel: true } } };

/** Transcript effacé par Claude Code : la session se lit encore, mais ne se reprend plus. */
export const Erased: Story = { args: { erased: true, session: { ...STORY_RUNNING, pilot: null, state: 'ended' } } };
