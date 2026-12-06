import { Check, Eye, X } from 'lucide-react';
import Link from 'next/link';
import type { SessionDto } from '@bosco/domain';
import { Button } from '@/shared/ui/button';

export interface WaitingActionsProps {
  /** Session dont la réponse part : ses boutons attendent */
  busyId: null | string;
  /** Bosco injoignable : une réponse n'arriverait pas à l'agent, elle se donne dans le terminal */
  offline?: boolean;
  onAllow: (session: SessionDto) => void;
}

export const detailOf = (session: SessionDto) => `/sessions/${encodeURIComponent(session.id)}`;

/**
 * « Autoriser » et « Refuser » pour une autorisation ; « Refuser » ouvre le détail pour écrire un motif. Un tour
 * terminé se répond dans le terminal : seulement « Voir la session ».
 */
export function WaitingActions({
  busyId,
  offline = false,
  onAllow,
  session,
}: WaitingActionsProps & { session: SessionDto }) {
  if (session.waiting?.kind !== 'permission') {
    return (
      <Button variant="outline" size="sm" asChild>
        <Link href={detailOf(session)}>
          <Eye aria-hidden className="size-3.5" />
          Voir la session
        </Link>
      </Button>
    );
  }
  const busy = busyId === session.id || offline;
  return (
    <div className="flex gap-2">
      {offline ? (
        <Button variant="outline" size="sm" className="max-md:btn-md" disabled>
          <X aria-hidden className="size-3.5" />
          Refuser
        </Button>
      ) : (
        <Button variant="outline" size="sm" className="max-md:btn-md" asChild>
          <Link href={detailOf(session)}>
            <X aria-hidden className="size-3.5" />
            Refuser
          </Link>
        </Button>
      )}
      <Button variant="primary" size="sm" className="max-md:btn-md" disabled={busy} onClick={() => onAllow(session)}>
        <Check aria-hidden className="size-3.5" />
        Autoriser
      </Button>
    </div>
  );
}
