export interface SourceStatusBadgeProps {
  /** Suivi à mettre à jour ou format illisible : « À mettre à jour » */
  outdated: boolean;
  watched: boolean;
}

/** État d'une source à côté de son nom : à mettre à jour, active ou en pause. */
export function SourceStatusBadge({ outdated, watched }: SourceStatusBadgeProps) {
  if (outdated) return <span className="badge shrink-0 badge-soft badge-sm badge-warning">À mettre à jour</span>;
  if (watched) return <span className="badge shrink-0 badge-soft badge-sm badge-success">Actif</span>;
  return <span className="badge shrink-0 badge-ghost badge-sm">En pause</span>;
}
