import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { ProjectMenu } from '../../components/menus';
import { ProjectPageLayout } from './project-page-layout';

const meta = {
  title: 'Layouts/Projects/ProjectPage',
  component: ProjectPageLayout,
  parameters: { layout: 'fullscreen' },
  args: {
    project: { id: 2, name: 'maison', path: '~/www/maison', branch: 'develop', git: true },
    proposals: 1,
    tab: 'sessions',
    menu: (
      <ProjectMenu
        variant="header"
        project={{ id: 2, name: 'maison', pinned: true }}
        proposals={1}
        groups={[]}
        onAddToGroup={fn()}
        onNewGroup={fn()}
        onPin={fn()}
        onRemove={fn()}
      />
    ),
    children: <p className="text-muted">Sessions du projet maison.</p>,
  },
} satisfies Meta<typeof ProjectPageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** L'onglet Sessions ouvert, une décision à valider dans le contexte. */
export const Default: Story = {};

/** Une décision ouverte depuis le contexte : le fil la nomme, sans les onglets. */
export const Decision: Story = {
  args: { tab: 'context', crumb: 'DEC-6', children: <p className="text-muted">Décision DEC-6.</p> },
};

export const Mobile: Story = { globals: { viewport: { value: 'mobile1' } } };
