'use client';
import { useQuery } from '@tanstack/react-query';
import { SectionSkeleton } from '@/shared/components/section-skeleton';
import { useNow } from '@/shared/hooks/use-now';
import { groupQuery } from '../../api/groups';
import { sessionsQuery } from '../../api/sessions';
import { sourcesQuery } from '../../api/sources';
import { useLiveEvents } from '../../hooks/use-live-events';
import { usePermissionAnswers } from '../../hooks/use-permission-answers';
import { useOffline } from '../../lib/connection';
import { alsoIn, sessionsIn } from '../../lib/overview';
import { ConnectionStatus } from '../connection';
import { PlaceSessions } from './place-sessions';

/** Page d'un projet ou d'un groupe, dont l'onglet Sessions réunit les sessions. */
export type SessionsPlace = { id: number; kind: 'group' } | { id: number; kind: 'project' };

/** Onglet Sessions que les routes d'un projet et d'un groupe placent dans leur page. */
export function PlaceSessionsSlot({ place }: { place: SessionsPlace }) {
  const now = useNow();
  const { data: sources } = useQuery(sourcesQuery);
  useLiveEvents((sources?.sources.length ?? 0) > 0);
  const { data: sessions } = useQuery(sessionsQuery);
  const { data: group } = useQuery({ ...groupQuery(place.id), enabled: place.kind === 'group' });
  const answers = usePermissionAnswers();
  const offline = useOffline();
  const projects = place.kind === 'project' ? [place.id] : group?.projects.map(({ id }) => id);
  if (!sessions || !sources || !projects) return <SectionSkeleton rows={4} />;
  return (
    <PlaceSessions
      kind={place.kind}
      // Un groupe réunit aussi les sessions qui voient l'un de ses projets ; un projet, celles dont il est le principal
      sessions={sessionsIn(sessions, projects, place.kind === 'group' ? 'also' : 'principal')}
      also={place.kind === 'project' ? alsoIn(sessions, place.id) : []}
      sources={sources.sources}
      now={now}
      offline={offline}
      connection={<ConnectionStatus />}
      busyId={answers.busyId}
      confirming={answers.confirming}
      onAllow={answers.onAllow}
      onCancelAllow={answers.cancel}
      onConfirmAllow={answers.confirm}
    />
  );
}
