import { Skeleton } from '@/shared/ui/skeleton';
import type { SessionFeedProps } from './session-feed';
import { ConversationView } from './conversation-view';
import { JournalEntry } from './journal-entry';
import { SandboxRefusals } from './sandbox-refusals';

export type FeedContentProps = Pick<SessionFeedProps, 'conversation' | 'journal' | 'loading' | 'refusals'> & {
  live: boolean;
};

/** Le fil complet quand le transcript se lit, sinon le journal, ou « rien à montrer ». */
export function FeedContent({ conversation, journal, live, loading, refusals }: FeedContentProps) {
  if (loading)
    return (
      <div role="status" aria-busy className="flex flex-col gap-3">
        <span className="sr-only">Chargement du fil…</span>
        <Skeleton className="ml-auto h-12 w-2/3" />
        {['w-1/3', 'w-5/6', 'w-1/2', 'w-4/6', 'w-2/5'].map((width) => (
          <Skeleton key={width} className={`h-4 ${width}`} />
        ))}
      </div>
    );
  if (conversation && conversation.turns.length > 0) {
    const notices = journal.filter((entry) => entry.kind === 'autoModeSuspended');
    return <ConversationView conversation={conversation} live={live} notices={notices} refusals={refusals} />;
  }
  const refused = refusals && <SandboxRefusals refusals={[...refusals.list]} project={refusals.project} />;
  if (journal.length === 0)
    return (
      <>
        <p className="text-muted">Rien à montrer pour l’instant.</p>
        {refused}
      </>
    );
  const last = journal.at(-1);
  return (
    <>
      <ol className="flex flex-col gap-3">
        {journal.map((entry) => (
          <JournalEntry key={entry.seq} entry={entry} current={live && entry === last && entry.kind === 'tool'} />
        ))}
      </ol>
      {refused}
    </>
  );
}
