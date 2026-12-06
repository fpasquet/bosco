'use client';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { JournalEntryDto, SessionDto } from '@bosco/domain';
import { cn } from '@/lib/cn';
import { PageSkeleton } from '@/shared/components/page-skeleton';
import { useIsPhone } from '@/shared/hooks/use-is-phone';
import { useNow } from '@/shared/hooks/use-now';
import { answerQuestion, cancelPending, sandboxRefusalsQuery } from '../../api/pilot';
import { sessionConversationQuery, sessionDetailQuery, sessionsQuery } from '../../api/sessions';
import { sourcesQuery } from '../../api/sources';
import { useCopy } from '../../hooks/use-copy';
import { useLiveEvents } from '../../hooks/use-live-events';
import { usePermissionAnswers } from '../../hooks/use-permission-answers';
import { usePilotActions } from '../../hooks/use-pilot-actions';
import { useProjectsActions } from '../../hooks/use-projects-actions';
import { useSandboxActions } from '../../hooks/use-sandbox-actions';
import { useOffline } from '../../lib/connection';
import { missingLiveTracking, profileOf, resumeCommand } from '../../lib/detail';
import { profileMark, waitingSessions } from '../../lib/overview';
import { useSettlements } from '../../lib/settlements';
import { ConnectionStatus } from '../connection';
import { SessionFeed } from '../feed';
import { AllowDialog } from '../waiting';
import { LiveTrackingOffer } from './live-tracking-offer';
import { PendingMessage } from './pending-message';
import { PermissionCard } from './permission-card';
import { detailPanels, type PhoneTab, PhoneTabs, tabPanel } from './phone-tabs';
import { PilotPanel } from './pilot-panel';
import { ProjectsCard } from './projects-card';
import { QuestionCard } from './question-card';
import { ResumeCard } from './resume-card';
import { SandboxCard } from './sandbox-card';
import { SessionHeader } from './session-header';
import { SessionSide } from './session-side';

/** Relecture du fil d'une session qui tourne : seules les lignes ajoutées au transcript sont lues. */
const CONVERSATION_REFRESH_MS = 5000;

/** Ce que l'agent a dit juste avant de demander l'autorisation. */
function agentSays(journal: JournalEntryDto[], session: SessionDto): null | string {
  const since = session.waiting?.since;
  if (!since) return null;
  const replies = journal.filter((entry) => entry.kind === 'reply' && entry.at <= since);
  const last = replies.at(-1);
  return last && 'text' in last ? last.text : null;
}

/**
 * Détail d'une session : le fil en direct, et la carte d'autorisation quand l'agent attend. Après une
 * réponse, retour à la vue d'ensemble s'il reste d'autres sessions en attente ; sinon le fil repart.
 */
export function SessionDetailScreen({ id }: { id: string }) {
  const now = useNow();
  const router = useRouter();
  const copy = useCopy();
  const phone = useIsPhone();
  const [tab, setTab] = useState<PhoneTab>('feed');
  useLiveEvents(true);
  const { data: sources } = useQuery(sourcesQuery);
  const { data: sessions } = useQuery(sessionsQuery);
  const { data, isError } = useQuery(sessionDetailQuery(id));
  // Un sous-agent de fond avance sans que la session change : le fil se relit tant qu'elle tourne
  const running = data?.session.state === 'running';
  const { data: conversation, isPending: conversationPending } = useQuery({
    ...sessionConversationQuery(id),
    refetchInterval: running ? CONVERSATION_REFRESH_MS : false,
  });
  const { several, sandboxed, tabs, shown, projectsShown, sandboxShown } = detailPanels(
    data?.session,
    Boolean(sources),
    phone,
    tab,
  );
  const { data: refusals } = useQuery({
    ...sandboxRefusalsQuery(id),
    enabled: sandboxed,
    refetchInterval: running ? CONVERSATION_REFRESH_MS : false,
  });
  const settlement = useSettlements((state) => state.settlements[id] ?? null);
  const offline = useOffline();
  const answers = usePermissionAnswers({
    onAnswered: (answered) => {
      if (waitingSessions(sessions ?? []).some((session) => session.id !== answered.id)) router.push('/');
    },
  });
  const pilot = usePilotActions(data?.session.id ?? id);
  // Les cartes du bac à sable et des projets ne se lisent que quand elles sont affichées
  const sandboxActions = useSandboxActions(data?.session, sandboxShown);
  const projectsActions = useProjectsActions(data?.session, projectsShown);
  if (isError) {
    return (
      <div className="flex flex-col items-start gap-3 p-4 md:px-8 md:pt-6">
        <h1 className="font-display text-xl font-semibold">Session introuvable</h1>
        <Link href="/" className="link link-primary">
          Revenir à la vue d’ensemble
        </Link>
      </div>
    );
  }
  if (!data || !sources) return <PageSkeleton variant="detail" rows={8} />;
  const { journal, session } = data;
  // Effacée par Claude Code, la session ne se reprend plus ; en bac à sable, elle ne se reprend que dans Bosco
  const erased = !conversationPending && conversation === null;
  const resume = session.pilot?.sandbox || erased ? null : resumeCommand(session, sources.sources, sources.home);
  const untracked = missingLiveTracking(session, sources.sources);
  const panel = (name: PhoneTab) => tabPanel(shown, name);
  const sandboxCard = session.pilot?.sandbox && (
    <SandboxCard
      sandbox={session.pilot.sandbox}
      usage={sandboxActions.usage}
      busy={sandboxActions.busy}
      // Une session à plusieurs projets récupère ses branches dans la carte « Branches »
      onRetrieve={several ? undefined : sandboxActions.retrieve}
      onStop={sandboxActions.stop}
      onRemove={sandboxActions.remove}
    />
  );
  const projects = several ? (
    <ProjectsCard
      projects={projectsActions.projects}
      busy={projectsActions.busy}
      onRetrieve={projectsActions.retrieve}
    />
  ) : undefined;
  return (
    <div className="flex min-h-full flex-col gap-4 p-4 md:h-full md:px-8 md:pt-6">
      <ConnectionStatus />
      <SessionHeader
        session={session}
        now={now}
        mark={profileMark(session, sources.sources)}
        profile={profileOf(session, sources.sources)}
        resume={resume}
        onCopy={copy}
      />
      {shown && <PhoneTabs current={shown} tabs={tabs} onChange={setTab} />}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-3">
        <div
          {...panel('feed')}
          className={cn('flex min-h-0 min-w-0 flex-col md:col-span-2', shown && shown !== 'feed' && 'hidden')}
        >
          <SessionFeed
            session={session}
            journal={journal}
            conversation={conversation}
            loading={conversationPending}
            now={now}
            refusals={
              refusals && {
                list: refusals.refusals,
                project: session.project ? { id: session.project.id, name: session.project.name } : null,
              }
            }
            tail={
              <>
                {untracked && <LiveTrackingOffer profile={untracked.label} sourceId={untracked.id} />}
                <PermissionCard
                  session={session}
                  now={now}
                  agentSays={agentSays(journal, session)}
                  settlement={settlement}
                  busy={answers.busyId === session.id || offline}
                  onAllow={() => answers.onAllow(session)}
                  onDeny={(reason) => answers.deny(session, reason)}
                />
                {session.waiting?.kind === 'question' && (
                  <QuestionCard
                    key={session.waiting.requestId}
                    questions={session.waiting.questions}
                    since={session.waiting.since}
                    now={now}
                    busy={offline}
                    onAnswer={(answers) => {
                      if (session.waiting?.kind !== 'question') return;
                      answerQuestion(session.id, session.waiting.requestId, answers).catch(() => undefined);
                    }}
                  />
                )}
                {session.pilot?.pending && (
                  <PendingMessage
                    {...session.pilot.pending}
                    busy={offline}
                    onCancel={() => void cancelPending(session.id).catch(() => undefined)}
                  />
                )}
              </>
            }
            footer={
              <PilotPanel
                key={session.id}
                session={session}
                erased={erased}
                onSend={pilot.send}
                onSettingsSave={pilot.saveSettings}
                onStop={pilot.stop}
                suggest={pilot.suggest}
              />
            }
          />
        </div>
        {shown === 'projects' && (
          <div {...panel('projects')} className="flex flex-col gap-4">
            {projects}
            {!session.pilot?.sandbox && <ResumeCard resume={resume} onCopy={copy} />}
          </div>
        )}
        {shown === 'sandbox' && <div {...panel('sandbox')}>{sandboxCard}</div>}
        {/* Le fil reste monté sous les autres onglets, pour garder le message en cours ; l'usage se rend à la demande */}
        {(!shown || shown === 'usage') && (
          <div {...panel('usage')}>
            <SessionSide
              session={session}
              now={now}
              resume={resume}
              onCopy={copy}
              // Sur le téléphone, les projets ont leur onglet : l'usage ne montre pas non plus la branche du seul principal
              projects={shown && several ? false : projects}
              // Sur le téléphone, le bac à sable a son onglet
              sandbox={shown ? undefined : sandboxCard}
            />
          </div>
        )}
      </div>
      <AllowDialog session={answers.confirming} onCancel={answers.cancel} onConfirm={answers.confirm} />
    </div>
  );
}
