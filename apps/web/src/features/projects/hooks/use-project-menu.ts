'use client';
import { useQuery } from '@tanstack/react-query';
import { groupsQuery } from '../api/groups';
import { proposalsQuery } from '../api/projects';
import { useProjectActions } from './use-project-actions';

type MenuProject = { id: number; name: string; pinned: boolean };

/**
 * Menu ⋯ d'un projet relié à Bosco : ses groupes, ses décisions à valider, et les actions partagées. Rend les props du
 * menu de chaque projet, pour la barre latérale comme pour l'en-tête de sa page.
 */
export function useProjectMenu() {
  const actions = useProjectActions();
  const { data: groups } = useQuery(groupsQuery);
  const { data: proposals } = useQuery(proposalsQuery);
  return (project: MenuProject) => {
    const others = (groups ?? []).filter(
      (group) => !group.system && !group.projects.some(({ id }) => id === project.id),
    );
    return {
      project,
      proposals: (proposals ?? []).filter((decision) => decision.target.name === project.name).length,
      groups: others.map(({ id, name }) => ({ id, name })),
      onAddToGroup: ({ id }: { id: number }) => {
        const group = others.find((candidate) => candidate.id === id);
        if (group) actions.addToGroup(project, group);
      },
      onNewGroup: () => actions.newGroup([project.id]),
      onPin: (pinned: boolean) => actions.pin(project, pinned),
      onRemove: () => actions.remove(project),
    };
  };
}
