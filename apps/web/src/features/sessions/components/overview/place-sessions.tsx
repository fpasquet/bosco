import type { ReactNode } from 'react';
import type { SessionDto, SourceDto } from '@bosco/domain';
import { endedToday, indicatorsOf, openSessions, profileMark, sortSessions, waitingSessions } from '../../lib/overview';
import { SessionsTable } from '../sessions-table';
import { AllowDialog, WaitingBanner } from '../waiting';
import { EndedToday } from './ended-today';
import { OverviewIndicators } from './overview-indicators';

export interface PlaceSessionsProps {
  /** Sessions dont ce projet n'est qu'un projet ajouté (page d'un projet) ; vide pour un groupe */
  also: SessionDto[];
  /** Session dont la réponse part : ses boutons attendent */
  busyId: null | string;
  /** Session dont on confirme l'autorisation sur téléphone ; null : fenêtre fermée */
  confirming: null | SessionDto;
  /** Bandeau de coupure du lien avec Bosco */
  connection: ReactNode;
  kind: 'group' | 'project';
  now: Date;
  /** Bosco injoignable : les données sont figées et les réponses désactivées */
  offline: boolean;
  onAllow: (session: SessionDto) => void;
  onCancelAllow: () => void;
  onConfirmAllow: () => void;
  /** Sessions du projet ou du groupe */
  sessions: SessionDto[];
  /** Profils surveillés : marque de profil et suivi en direct */
  sources: SourceDto[];
}

/**
 * Onglet Sessions de la page d'un projet ou d'un groupe : le bandeau T'attend, les indicateurs et le tableau ne
 * comptent que les sessions de ses projets, avec les mêmes boutons et règles que la vue d'ensemble ; les terminées
 * du jour mènent à l'historique.
 */
export function PlaceSessions({
  also: alsoSessions,
  busyId,
  confirming,
  connection,
  kind,
  now,
  offline,
  onAllow,
  onCancelAllow,
  onConfirmAllow,
  sessions: all,
  sources,
}: PlaceSessionsProps) {
  const also = openSessions(alsoSessions, now);
  const open = openSessions(all, now);
  const indicators = indicatorsOf(open, all, now);
  const liveTracking = sources.some((source) => source.liveTracking);
  const ended = endedToday(all, now);
  const projectName = all[0]?.project?.name;
  const inProject = kind === 'project';
  return (
    <div className="flex flex-col gap-4">
      {connection}
      {liveTracking && (
        <WaitingBanner now={now} sessions={waitingSessions(open)} busyId={busyId} offline={offline} onAllow={onAllow} />
      )}
      <div className="hidden md:block">
        <OverviewIndicators indicators={indicators} now={now} />
      </div>
      {open.length > 0 && (
        <SessionsTable
          groups={[{ name: null, sessions: sortSessions(open) }]}
          column={inProject ? 'folder' : 'project'}
          markOf={(session) => profileMark(session, sources)}
          now={now}
          frozen={offline}
        />
      )}
      {open.length === 0 && (
        <p className="rounded-card border border-line bg-surface px-4 py-3 text-muted">
          {inProject ? 'Aucune session ouverte dans ce projet.' : 'Aucune session ouverte dans ce groupe.'}
        </p>
      )}
      {also.length > 0 && (
        <section aria-labelledby="also-in-project" className="flex flex-col gap-2">
          <h2 id="also-in-project" className="text-xs font-semibold text-muted">
            Aussi dans ce projet
          </h2>
          <SessionsTable
            groups={[{ name: null, sessions: sortSessions(also) }]}
            column="project"
            markOf={(session) => profileMark(session, sources)}
            now={now}
            frozen={offline}
          />
        </section>
      )}
      <EndedToday
        sessions={ended}
        scope={
          inProject && projectName
            ? { history: `/history?project=${encodeURIComponent(projectName)}`, label: 'dans ce projet' }
            : { history: '/history', label: 'dans ce groupe' }
        }
      />
      <AllowDialog session={confirming} onCancel={onCancelAllow} onConfirm={onConfirmAllow} />
    </div>
  );
}
