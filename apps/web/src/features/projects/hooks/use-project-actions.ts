'use client';
import { createContext, useContext } from 'react';
import type { GroupDto } from '@bosco/domain';

type Named = { id: number; name: string };

/** Actions des menus ⋯ et des ＋ de la barre latérale, offertes à toute page : les fenêtres s'ouvrent par-dessus. */
export interface ProjectActions {
  addToGroup: (project: Named, group: GroupDto) => void;
  /** Navigateur de dossiers ; ouvert depuis un groupe, il y range les nouveaux projets */
  browse: (group?: number) => void;
  deleteGroup: (group: GroupDto) => void;
  newGroup: (projects?: number[]) => void;
  pin: (project: Named, pinned: boolean) => void;
  remove: (project: Named) => void;
  showGroup: (group: GroupDto, shown: boolean) => void;
}

const NO_ACTIONS: ProjectActions = {
  addToGroup: () => undefined,
  browse: () => undefined,
  deleteGroup: () => undefined,
  newGroup: () => undefined,
  pin: () => undefined,
  remove: () => undefined,
  showGroup: () => undefined,
};

/** Actions fournies par `ProjectActionsProvider`, placé autour de toutes les pages. */
export const ProjectActionsContext = createContext<ProjectActions>(NO_ACTIONS);

export function useProjectActions(): ProjectActions {
  return useContext(ProjectActionsContext);
}
