'use client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useNotices } from '@/shared/hooks/use-notices';
import { groupsQuery } from '../api/groups';
import { addProjects, folderQuery, ProjectRefused } from '../api/projects';
import { useFolderBrowserPreferences } from '../lib/last-folder';
import { addLabel } from '../lib/selection';

/**
 * Lectures et ajout de la fenêtre « Ajouter des projets » : elle rouvre le dernier dossier ouvert, et propose les
 * groupes où ranger les nouveaux projets.
 */
export function useFolderBrowserActions(browsing: boolean) {
  const client = useQueryClient();
  const push = useNotices((state) => state.push);
  const { lastFolder, openFolder } = useFolderBrowserPreferences();
  // « Tous les projets » réunit déjà tout : seuls les groupes qu'on règle se proposent
  const { data: groups } = useQuery({ ...groupsQuery, enabled: browsing });
  const listing = useQuery({ ...folderQuery(lastFolder), enabled: browsing });
  // Un dernier dossier qui n'existe plus ramène au dossier personnel
  useEffect(() => {
    if (listing.isError && lastFolder) openFolder(null);
  }, [listing.isError, lastFolder, openFolder]);
  /** Ajoute les dossiers ; un échec rejette avec le texte à montrer sous la fenêtre. */
  const add = async (paths: string[], group: null | number) => {
    const projects = await addProjects(paths, group).catch((failure: unknown) => {
      throw new Error(failure instanceof ProjectRefused ? failure.message : `« ${addLabel(paths.length)} » a échoué.`);
    });
    push(projects.length > 1 ? `${projects.length} projets ajoutés` : 'Projet ajouté', 'success');
    // Les sessions déjà lues de ces dossiers quittent « Hors projet » partout
    void client.invalidateQueries();
    return projects;
  };
  return {
    groups: (groups ?? []).filter(({ system }) => !system).map(({ id, name }) => ({ id, name })),
    listing: listing.data ?? null,
    onAdd: add,
    onOpen: (path: string) => openFolder(path),
  };
}
