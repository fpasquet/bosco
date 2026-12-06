'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { HistoryPeriodDto } from '@bosco/domain';
import { sourcesQuery, watchProfiles } from '../api/sources';

/** Premier lancement : surveiller les profils choisis, puis relire les sources pour passer à la vue d'ensemble. */
export function useProfileChoiceActions() {
  const queryClient = useQueryClient();
  const watch = useMutation({
    mutationFn: ({ history, paths }: { history: HistoryPeriodDto; paths: string[] }) => watchProfiles(paths, history),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: sourcesQuery.queryKey }),
  });
  return {
    onWatch: (paths: string[], history: HistoryPeriodDto) => watch.mutateAsync({ history, paths }),
  };
}
