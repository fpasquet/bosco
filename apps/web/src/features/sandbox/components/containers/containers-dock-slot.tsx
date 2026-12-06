'use client';
import { useContainerActions } from '../../hooks/use-container-actions';
import { useContainersPanel } from '../../hooks/use-containers-panel';
import { useLiveContainers } from '../../hooks/use-live-containers';
import { ContainersDock } from './containers-dock';

/** Panneau des conteneurs placé dans la coquille : le flux en direct, ses actions, et déplié seulement si demandé. */
export function ContainersDockSlot() {
  const view = useLiveContainers();
  const { open, setOpen } = useContainersPanel();
  const actions = useContainerActions();
  if (!open || !view) return null;
  return (
    <ContainersDock
      view={view}
      retrying={actions.retrying}
      onClose={() => setOpen(false)}
      onInterrupt={actions.interrupt}
      onRetry={actions.retry}
    />
  );
}
