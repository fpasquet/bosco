'use client';
import type { ReactNode } from 'react';
import { useState } from 'react';
import type { GroupDto, ImportProgressDto, SessionDto, SourceDto } from '@bosco/domain';
import type { Grouping } from '../../lib/preferences';
import { formatCost } from '../../lib/format';
import {
  endedToday,
  filterSessions,
  groupByGroup,
  groupByProject,
  groupByState,
  indicatorsOf,
  openSessions,
  profileMark,
  waitingSessions,
} from '../../lib/overview';
import { SessionsTable } from '../sessions-table';
import { AllowDialog, WaitingActions, WaitingBanner } from '../waiting';
import { EndedToday } from './ended-today';
import { ImportProgressBanner } from './import-progress-banner';
import { LiveTrackingLine } from './live-tracking-line';
import { OverviewHeader } from './overview-header';
import { OverviewIndicators } from './overview-indicators';
import { StateBoard } from './state-board';

export interface LiveOverviewProps {
  /** Session dont la réponse part : ses boutons attendent */
  busyId: null | string;
  /** Session dont on confirme l'autorisation sur téléphone ; null : fenêtre fermée */
  confirming: null | SessionDto;
  /** Bandeau de coupure du lien avec Bosco */
  connection: ReactNode;
  grouping: Grouping;
  /** Groupes de la barre latérale, pour la vue regroupée par groupe */
  groups?: GroupDto[];
  hideInactive: boolean;
  now: Date;
  /** Bosco injoignable : les données sont figées et les réponses désactivées */
  offline: boolean;
  onAllow: (session: SessionDto) => void;
  onCancelAllow: () => void;
  onConfirmAllow: () => void;
  onGroupingChange: (grouping: Grouping) => void;
  onHideInactiveChange: () => void;
  /** Première lecture de l'historique en cours ; null hors lecture */
  progress: ImportProgressDto | null;
  /** Sessions connues ; undefined pendant le chargement */
  sessions?: SessionDto[];
  /** Profils surveillés : marque de profil et suivi en direct */
  sources: SourceDto[];
  title: string;
}

/** Lignes animées pendant un chargement : le premier affichage garde la forme de l'écran. */
const PENDING_ROWS = 4;

/** Vue d'ensemble en direct : les sessions ouvertes, regroupées par projet, par groupe ou par état. */
export function LiveOverview({
  busyId,
  confirming,
  connection,
  grouping,
  groups,
  hideInactive,
  now,
  offline,
  onAllow,
  onCancelAllow,
  onConfirmAllow,
  onGroupingChange,
  onHideInactiveChange,
  progress,
  sessions,
  sources,
  title,
}: LiveOverviewProps) {
  const [query, setQuery] = useState('');
  const all = sessions ?? [];
  const open = openSessions(all, now);
  const visible = filterSessions(open, { hideInactive: grouping !== 'state' && hideInactive, query });
  const indicators = indicatorsOf(open, all, now);
  const loading = sessions === undefined || progress !== null;
  const liveTracking = sources.some((source) => source.liveTracking);
  const actions = { busyId, offline, onAllow };
  const opened = `${open.length} ${open.length > 1 ? 'sessions ouvertes' : 'session ouverte'}`;
  const summary = `${opened} · ${indicators.sessionsToday} aujourd’hui · ${formatCost(indicators.costToday)} estimés`;
  return (
    <div className="flex flex-col gap-4 p-4 md:px-8 md:pt-6">
      <OverviewHeader
        title={title}
        now={now}
        grouping={grouping}
        onGroupingChange={onGroupingChange}
        hideInactive={hideInactive}
        onHideInactiveChange={onHideInactiveChange}
        query={query}
        onQueryChange={setQuery}
        costToday={formatCost(indicators.costToday)}
        summary={grouping === 'state' ? summary : undefined}
      />
      {connection}
      {progress && <ImportProgressBanner progress={progress} />}
      {!liveTracking && <LiveTrackingLine />}
      {grouping === 'state' ? (
        <StateBoard
          columns={groupByState(visible, liveTracking)}
          now={now}
          actionsOf={(session) => <WaitingActions session={session} {...actions} />}
        />
      ) : (
        <>
          {liveTracking && <WaitingBanner now={now} sessions={waitingSessions(open)} {...actions} />}
          {progress === null && sessions !== undefined && (
            <div className="hidden md:block">
              <OverviewIndicators indicators={indicators} now={now} />
            </div>
          )}
          <SessionsTable
            groups={grouping === 'group' ? groupByGroup(visible, groups ?? []) : groupByProject(visible)}
            headings
            markOf={(session) => profileMark(session, sources)}
            now={now}
            pendingRows={loading ? PENDING_ROWS : 0}
            frozen={offline}
          />
        </>
      )}
      {!loading && open.length === 0 && <p className="text-center text-muted">Aucune session ouverte aujourd’hui.</p>}
      {grouping === 'state' && <EndedToday sessions={endedToday(all, now)} />}
      <AllowDialog session={confirming} onCancel={onCancelAllow} onConfirm={onConfirmAllow} />
    </div>
  );
}
