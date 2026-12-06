import type { ReactNode } from 'react';
import Link from 'next/link';
import type { SessionDto } from '@bosco/domain';
import { actionLabel, elapsed, formatCost, formatTokens } from '../../lib/format';
import { totalTokens } from '../../lib/overview';
import { lastActionOf, titleOf } from '../sessions-table';
import { WaitingSummary } from '../waiting';

/** « maison/recettes » : le projet, et le dernier dossier quand la session tourne dans un sous-dossier. */
function placeOf(session: SessionDto): string {
  if (!session.project) return 'Hors projet';
  const { folder, name } = session.project;
  return folder ? `${name}/${folder.split('/').at(-1) ?? folder}` : name;
}

export interface StateBoardCardProps {
  /** Boutons d'une session qui t'attend : les mêmes que dans le bandeau T'attend */
  actionsOf?: (session: SessionDto) => ReactNode;
  now: Date;
  session: SessionDto;
}

/** Carte d'une session dans sa colonne d'état ; toute la carte ouvre son détail. */
export function StateBoardCard({ actionsOf, now, session }: StateBoardCardProps) {
  const running = session.state === 'running';
  const waiting = session.state === 'waiting';
  return (
    <article className="relative flex flex-col gap-2 rounded-card border border-line bg-surface p-3 shadow-card hover:border-line-strong">
      <p className="flex items-center gap-2 font-mono text-xs text-muted">
        <span className="truncate">{placeOf(session)}</span>
        <span className="truncate">{session.branch ?? '—'}</span>
        <span className="ml-auto tabular-nums">{elapsed(new Date(session.lastEventAt), now)}</span>
      </p>
      <h3 className="font-medium">
        {/* La carte entière ouvre le détail de la session ; ses boutons restent au-dessus */}
        <Link href={`/sessions/${encodeURIComponent(session.id)}`} className="after:absolute after:inset-0">
          {titleOf(session)}
        </Link>
      </h3>
      {waiting && (
        <>
          <WaitingSummary session={session} />
          <div className="relative z-10 flex">{actionsOf?.(session)}</div>
        </>
      )}
      {running ? (
        <ol aria-label="Dernières actions" className="flex flex-col gap-0.5 font-mono text-xs text-muted">
          {(session.recentActions.length > 0 ? session.recentActions : [lastActionOf(session, now)]).map(
            (action, index) => (
              <li key={`${index}-${action}`} className="truncate">
                <span aria-hidden>▸ </span>
                {actionLabel(action)}
              </li>
            ),
          )}
        </ol>
      ) : null}
      <p className="flex items-center gap-3 text-xs text-muted">
        <span>{running || waiting ? `depuis ${elapsed(new Date(session.startedAt), now)}` : 'sans événement'}</span>
        <span className="ml-auto font-mono tabular-nums">{formatTokens(totalTokens(session.usage))}</span>
        <span className="font-mono tabular-nums">{formatCost(session.cost)}</span>
      </p>
    </article>
  );
}
