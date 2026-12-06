'use client';
import { useContainersPanel } from '../../hooks/use-containers-panel';
import { useLiveContainers } from '../../hooks/use-live-containers';
import { ContainersSummary } from './containers-summary';

/** Résumé des conteneurs placé dans la barre latérale : le flux en direct, et le panneau qu'il déplie. */
export function ContainersSummarySlot() {
  const view = useLiveContainers();
  const { open, toggle } = useContainersPanel();
  if (!view) return null;
  return <ContainersSummary view={view} open={open} onToggle={toggle} />;
}
