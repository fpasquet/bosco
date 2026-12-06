'use client';
import { Box, PanelBottom, TriangleAlert } from 'lucide-react';
import type { ContainersDto } from '@bosco/domain';
import { cn } from '@/lib/cn';
import { countsOf, memoryOf, somethingRuns } from '../../lib/containers';

/**
 * « Conteneurs » en bas de la barre latérale : seulement si quelque chose tourne, avec le nombre
 * de bacs à sable et de tours, et la mémoire au total ; en orange quand Docker ne répond pas. Un clic déplie le panneau.
 */
export function ContainersSummary({
  onToggle,
  open,
  view,
}: {
  onToggle: () => void;
  open: boolean;
  view: ContainersDto;
}) {
  if (!somethingRuns(view)) return null;
  const down = view.unreachableSince !== null;
  return (
    <button
      type="button"
      aria-expanded={open}
      className={cn(
        'flex w-full items-center gap-2.5 rounded-control p-2 text-left text-xs',
        down ? 'border border-warning bg-warning-soft text-ink' : 'hover:bg-nav-active',
      )}
      onClick={onToggle}
    >
      {down ? (
        <TriangleAlert aria-hidden className="size-4 shrink-0 text-warning" />
      ) : (
        <Box aria-hidden className="size-4 shrink-0 text-primary" />
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-nav-ink">Conteneurs</span>
        <span className="block truncate text-nav-muted">
          {down ? 'Docker ne répond pas' : `${countsOf(view)} · ${memoryOf(view.totals.memory)}`}
        </span>
      </span>
      <PanelBottom aria-hidden className="size-4 shrink-0 text-nav-muted" />
    </button>
  );
}
