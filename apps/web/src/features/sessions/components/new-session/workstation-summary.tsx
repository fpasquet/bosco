import { MessageSquare, Monitor, SquareTerminal } from 'lucide-react';
import { namesList } from '../../lib/new-session';

export interface WorkstationSummaryProps {
  /** Branche ou worktree choisi pour le projet principal (« le worktree feat/tarifs ») ; null : sa branche active */
  checkout: null | string;
  others: string[];
  principal: string;
}

/** Récapitulatif d'une session sur le poste : le projet principal, et ceux qu'elle voit en plus. */
export function WorkstationSummary({ checkout, others, principal }: WorkstationSummaryProps) {
  const place = checkout ? `sur ${checkout}` : 'dans le dossier du projet';
  const principalPlace = checkout ? `${principal}, ${place}` : principal;
  return (
    <>
      <p className="flex gap-2">
        <Monitor aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
        {others.length === 0
          ? `Sur ce poste, ${place}, comme dans un terminal.`
          : `Sur ce poste, dans ${principalPlace} ; elle voit aussi ${namesList(others)}.`}
      </p>
      <p className="text-xs font-semibold text-muted">Ensuite</p>
      <p className="flex gap-2">
        <MessageSquare aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
        Elle s’ouvre dans Bosco : tu lui écris depuis le poste ou le téléphone.
      </p>
      <p className="flex gap-2">
        <SquareTerminal aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
        {others.length === 0
          ? 'Elle se reprend aussi dans un terminal entre deux tours.'
          : 'Elle se reprend aussi dans un terminal entre deux tours, avec les autres projets ajoutés à la commande.'}
      </p>
    </>
  );
}
