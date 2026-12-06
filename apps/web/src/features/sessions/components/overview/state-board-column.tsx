import type { SessionDto, SessionStateDto } from '@bosco/domain';
import { STATE_LABELS } from '../../lib/overview';
import { StateBoardCard, type StateBoardCardProps } from './state-board-card';

export const COLUMN_TITLES: Record<SessionStateDto, string> = {
  ...STATE_LABELS,
  ended: 'Terminées',
  inactive: 'Inactives',
};

export interface StateBoardColumnProps extends Pick<StateBoardCardProps, 'actionsOf'> {
  now: Date;
  sessions: SessionDto[];
  state: SessionStateDto;
  /** Intitulé et nombre au-dessus de la colonne ; sur téléphone, les puces d'état les portent */
  titled: boolean;
}

/** Colonne d'un état : ses cartes, ou « Aucune session ». */
export function StateBoardColumn({ actionsOf, now, sessions, state, titled }: StateBoardColumnProps) {
  return (
    <section aria-label={COLUMN_TITLES[state]} className="flex min-w-0 flex-1 flex-col gap-3">
      {titled && (
        <h2 className="flex items-center gap-2 text-xs font-semibold text-muted">
          {COLUMN_TITLES[state]}
          <span className="badge badge-ghost font-mono badge-sm">{sessions.length}</span>
        </h2>
      )}
      {sessions.map((session) => (
        <StateBoardCard key={session.id} actionsOf={actionsOf} now={now} session={session} />
      ))}
      {sessions.length === 0 && (
        <p className="rounded-card border border-dashed border-line px-3 py-6 text-center text-xs text-muted">
          Aucune session
        </p>
      )}
    </section>
  );
}
