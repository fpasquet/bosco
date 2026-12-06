import { Radio, TriangleAlert } from 'lucide-react';

export interface LiveTrackingStateProps {
  liveTracking: boolean;
  outdated: boolean;
}

/** État du suivi en direct d'une source : installé, non installé, ou à mettre à jour. */
export function LiveTrackingState({ liveTracking, outdated }: LiveTrackingStateProps) {
  if (outdated)
    return (
      <p className="flex items-center gap-1.5 font-medium">
        <TriangleAlert aria-hidden className="size-3.5 shrink-0 text-warning" />
        Suivi en direct à mettre à jour
      </p>
    );
  return (
    <p className="flex items-center gap-1.5 font-medium">
      <Radio aria-hidden className={liveTracking ? 'size-3.5 shrink-0 text-success' : 'size-3.5 shrink-0 text-muted'} />
      {liveTracking ? 'Suivi en direct installé' : 'Suivi en direct non installé'}
    </p>
  );
}
