'use client';
import { useQuery } from '@tanstack/react-query';
import { PageSkeleton } from '@/shared/components/page-skeleton';
import { useNow } from '@/shared/hooks/use-now';
import { groupsQuery } from '../../api/groups';
import { importProgressQuery, sessionsQuery } from '../../api/sessions';
import { sourcesQuery } from '../../api/sources';
import { useLiveEvents } from '../../hooks/use-live-events';
import { usePermissionAnswers } from '../../hooks/use-permission-answers';
import { useProfileChoiceActions } from '../../hooks/use-profile-choice-actions';
import { useOffline } from '../../lib/connection';
import { useOverviewPreferences } from '../../lib/preferences';
import { ConnectionStatus } from '../connection';
import { LiveOverview } from './live-overview';
import { LiveTrackingHint } from './live-tracking-hint';
import { ProfileChoice } from './profile-choice';
import { Welcome } from './welcome';

/**
 * Vue d'ensemble : premier lancement tant qu'aucun profil n'est choisi (la dernière source retirée comprise ; la
 * source des bacs à sable ne compte pas), puis les sessions en direct.
 */
export function OverviewScreen({ title }: { title: string }) {
  const now = useNow();
  const { data } = useQuery(sourcesQuery);
  const watching = data?.sources.some(({ managed }) => !managed) ?? false;
  useLiveEvents(watching);
  // Les sessions et les groupes ne se lisent qu'une fois un profil surveillé
  const { data: sessions } = useQuery({ ...sessionsQuery, enabled: watching });
  const { data: groups } = useQuery({ ...groupsQuery, enabled: watching });
  const { data: progress } = useQuery(importProgressQuery);
  const { grouping, hideInactive, setGrouping, toggleHideInactive } = useOverviewPreferences();
  const answers = usePermissionAnswers();
  const offline = useOffline();
  const { onWatch } = useProfileChoiceActions();
  if (!data) return <PageSkeleton variant="list" indicators />;
  if (!watching) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-6 md:px-8">
        <Welcome />
        <ProfileChoice candidates={data.candidates} home={data.home} onWatch={onWatch} />
        <LiveTrackingHint />
      </div>
    );
  }
  return (
    <LiveOverview
      title={title}
      now={now}
      connection={<ConnectionStatus />}
      sources={data.sources}
      sessions={sessions}
      groups={groups}
      progress={progress}
      grouping={grouping}
      hideInactive={hideInactive}
      onGroupingChange={setGrouping}
      onHideInactiveChange={toggleHideInactive}
      offline={offline}
      busyId={answers.busyId}
      confirming={answers.confirming}
      onAllow={answers.onAllow}
      onCancelAllow={answers.cancel}
      onConfirmAllow={answers.confirm}
    />
  );
}
