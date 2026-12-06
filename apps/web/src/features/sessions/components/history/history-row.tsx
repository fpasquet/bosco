import Link from 'next/link';
import type { SessionDto } from '@bosco/domain';
import { clockOf, durationEnd } from '../../lib/detail';
import { elapsed, formatCost } from '../../lib/format';
import { whereOf } from '../../lib/history';
import { SandboxMark } from '../sessions-table';
import { SessionStateBadge } from '../sessions-table';
import { titleOf } from '../sessions-table';

export interface HistoryRowProps {
  now: Date;
  /** Libellé du profil de la session ; null : profil inconnu */
  profile: null | string;
  session: SessionDto;
}

/** Une session de l'historique : son état, son titre (lien vers son détail), son profil, sa durée, son coût et son heure. */
export function HistoryRow({ now, profile, session }: HistoryRowProps) {
  return (
    <tr className="relative h-row border-b border-line hover:bg-surface-alt">
      <td className="pl-4">
        <SessionStateBadge state={session.state} />
      </td>
      <td className="min-w-0">
        <span className="flex min-w-0 items-center gap-2">
          <Link
            href={`/sessions/${encodeURIComponent(session.id)}`}
            className="truncate font-medium after:absolute after:inset-0"
          >
            {titleOf(session)}
          </Link>
          {session.pilot?.sandbox && <SandboxMark />}
        </span>
        <span className="block truncate font-mono text-xs text-muted">{whereOf(session)}</span>
      </td>
      <td className="text-xs text-muted">{profile ?? '—'}</td>
      <td className="text-xs text-muted tabular-nums">
        {elapsed(new Date(session.startedAt), durationEnd(session, now))}
      </td>
      <td className="font-mono text-xs tabular-nums">{formatCost(session.cost)}</td>
      <td className="pr-4 text-right font-mono text-xs text-muted tabular-nums">{clockOf(session.startedAt)}</td>
    </tr>
  );
}
