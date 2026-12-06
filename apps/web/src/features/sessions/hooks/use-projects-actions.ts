'use client';
import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query';
import type { RetrievedBranchesDto, SessionDto } from '@bosco/domain';
import { useNotices } from '@/shared/hooks/use-notices';
import type { CardProject } from '../components/session-detail';
import { projectDetailQuery, retrieveBranches, sandboxBranchesQuery } from '../api/pilot';
import { filesIn } from '../lib/detail';

/** Ce que dit la récupération : la branche reçue dans chaque projet, ou qu'aucune n'avait de travail. */
function retrievedMessage(retrieved: RetrievedBranchesDto, names: Map<string, string>): string {
  if (retrieved.branches.length === 0) return 'Aucune branche n’a de travail à récupérer.';
  return `Récupérée dans ${retrieved.branches
    .map(({ branch, project }) => `${names.get(project) ?? project} (${branch})`)
    .join(', ')}`;
}

/**
 * Projets d'une session à plusieurs projets, lus tant que leur carte est affichée : sur le poste, la branche
 * courante et les fichiers modifiés de chacun ; en bac à sable, la branche de chaque copie, ce qu'elle a changé et
 * sa récupération.
 */
export function useProjectsActions(session: SessionDto | undefined, shown: boolean) {
  const client = useQueryClient();
  const notify = useNotices((state) => state.push);
  const sessionId = session?.id ?? '';
  const sandbox = session?.pilot?.sandbox ?? null;
  const added = session?.addedProjects ?? [];
  const principal = {
    id: session?.project?.id ?? null,
    name: session?.project?.name ?? '',
    root: session?.project?.root ?? '',
  };
  const all = [principal, ...added];
  const names = new Map(all.map(({ name, root }) => [root, name]));
  const details = useQueries({
    queries: added.map(({ id }) => ({
      ...projectDetailQuery(id ?? 0),
      enabled: shown && !sandbox && id !== null,
    })),
  });
  const { data: branches } = useQuery({
    ...sandboxBranchesQuery(sessionId),
    enabled: shown && Boolean(sandbox),
  });
  const retrieve = useMutation({
    mutationFn: (root: null | string) => retrieveBranches(sessionId, root),
    onSuccess: async (retrieved) => {
      notify(retrievedMessage(retrieved, names), retrieved.branches.length > 0 ? 'success' : 'info');
      await client.invalidateQueries({ queryKey: sandboxBranchesQuery(sessionId).queryKey });
    },
    onError: (error) => notify(error instanceof Error ? error.message : 'Le bac à sable n’a pas répondu.', 'warning'),
  });
  const projects: CardProject[] = sandbox
    ? all.map(({ name, root }) => {
        const found = branches?.branches.find(({ project }) => project === root);
        return {
          branch: sandbox.branch,
          files: found?.files ?? null,
          from: found?.from,
          name,
          retrievedAt: found?.retrievedAt ?? null,
          root,
        };
      })
    : all.map(({ name, root }, index) => ({
        branch: index === 0 ? (session?.branch ?? null) : (details[index - 1]?.data?.branch ?? null),
        files: session ? filesIn(session, root).length : 0,
        name,
        root,
      }));
  return {
    projects,
    /** Une récupération est en cours, ou un tour : la copie s'écrit encore */
    busy: Boolean(session?.pilot?.running) || retrieve.isPending,
    /** Récupère la branche d'un projet (sa racine), ou toutes celles qui ont du travail ; absent hors bac à sable */
    retrieve: sandbox && !sandbox.removed ? (root: null | string) => retrieve.mutate(root) : undefined,
  };
}
