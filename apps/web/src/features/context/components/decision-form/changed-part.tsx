import { changedPart } from '../../lib/decisions';

export interface ChangedPartProps {
  /** Texte saisi */
  after: string;
  /** Texte de la version modifiée */
  before: string;
  id: string;
}

/** La partie changée d'un champ, surlignée tant qu'elle n'est pas enregistrée, pour relire ce qui bouge. */
export function ChangedPart({ after, before, id }: ChangedPartProps) {
  const part = changedPart(before, after);
  if (!part) return null;
  return (
    <p id={id} className="text-xs text-muted">
      <span className="font-medium">Changé : </span>
      {part.prefix}
      {part.changed ? (
        <mark className="rounded-control bg-warning-soft text-ink">{part.changed}</mark>
      ) : (
        <span className="italic"> (texte retiré) </span>
      )}
      {part.suffix}
    </p>
  );
}
