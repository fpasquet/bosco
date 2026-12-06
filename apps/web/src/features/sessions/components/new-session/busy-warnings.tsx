import { TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import type { SessionDto } from '@bosco/domain';
import type { OptionProject } from '../../lib/new-session';

export interface BusyWarningsProps {
  busy: { project: OptionProject; session: SessionDto }[];
  named: boolean;
}

/**
 * Avertissement non bloquant, pour chaque projet où une session du terminal est encore ouverte, nommé quand la session
 * a plusieurs projets ; « Voir la session » ouvre l'autre session.
 */
export function BusyWarnings({ busy, named }: BusyWarningsProps) {
  return busy.map(({ project, session }) => (
    <div key={project.root} role="alert" className="alert alert-soft alert-warning">
      <TriangleAlert aria-hidden className="size-4" />
      <span>
        {named ? (
          <>
            <b className="font-semibold">{project.name}</b> : une session est déjà ouverte dans ce dossier
          </>
        ) : (
          'Une session est déjà ouverte dans ce dossier'
        )}
        , dans un terminal : les deux agents modifieraient les mêmes fichiers.{' '}
        <Link href={`/sessions/${session.id}`} className="link font-medium">
          Voir la session
        </Link>
      </span>
    </div>
  ));
}
