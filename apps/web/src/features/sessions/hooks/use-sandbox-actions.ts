'use client';
import { useMutation, useQuery } from '@tanstack/react-query';
import type { SessionDto } from '@bosco/domain';
import { useNotices } from '@/shared/hooks/use-notices';
import { removeSandbox, retrieveBranches, sandboxUsageQuery, stopSandbox } from '../api/pilot';

/**
 * Bac à sable d'une session : la consommation du conteneur démarré, lue tant que sa carte est affichée, la
 * récupération de la branche, l'arrêt et la suppression. Un échec se dit par un message bref.
 */
export function useSandboxActions(session: SessionDto | undefined, shown: boolean) {
  const sessionId = session?.id ?? '';
  const sandbox = session?.pilot?.sandbox;
  const notify = useNotices((state) => state.push);
  const { data: usage } = useQuery({
    ...sandboxUsageQuery(sessionId),
    enabled: shown && sandbox?.state === 'running',
  });
  const failed = (error: unknown) =>
    notify(error instanceof Error ? error.message : 'Le bac à sable n’a pas répondu.', 'warning');
  const retrieve = useMutation({
    mutationFn: async () => {
      const { branch } = await retrieveBranches(sessionId);
      return branch ?? '';
    },
    onSuccess: (branch) => {
      notify(
        branch === sandbox?.branch
          ? `Branche récupérée : ${branch}`
          : `Branche modifiée sur le poste : récupérée sous ${branch}`,
        'success',
      );
    },
    onError: failed,
  });
  const stop = useMutation({ mutationFn: () => stopSandbox(sessionId), onError: failed });
  const remove = useMutation({ mutationFn: () => removeSandbox(sessionId), onError: failed });
  return {
    usage,
    /** Une action est en cours, ou un tour : la copie s'écrit encore */
    busy: Boolean(session?.pilot?.running) || retrieve.isPending || stop.isPending || remove.isPending,
    retrieve: () => retrieve.mutate(),
    stop: () => stop.mutate(),
    remove: () => remove.mutate(),
  };
}
