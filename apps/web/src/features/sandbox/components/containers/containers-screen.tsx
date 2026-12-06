'use client';
import { PageSkeleton } from '@/shared/components/page-skeleton';
import { useContainerActions } from '../../hooks/use-container-actions';
import { useLiveContainers } from '../../hooks/use-live-containers';
import { ContainersOverview } from './containers-overview';

/** Conteneurs en cours sur le téléphone : le flux en direct et ses actions, une ébauche tant qu'il n'a rien dit. */
export function ContainersScreen() {
  const view = useLiveContainers();
  const actions = useContainerActions();
  if (!view) return <PageSkeleton variant="list" rows={3} />;
  return (
    <ContainersOverview
      view={view}
      retrying={actions.retrying}
      onInterrupt={actions.interrupt}
      onRetry={actions.retry}
    />
  );
}
