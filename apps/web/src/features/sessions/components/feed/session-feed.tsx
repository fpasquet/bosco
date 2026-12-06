'use client';
import type { ReactNode } from 'react';
import { ArrowDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { JournalEntryDto, SessionConversationDto, SessionDto } from '@bosco/domain';
import { Button } from '@/shared/ui/button';
import type { ConversationViewProps } from './conversation-view';
import { clockOf } from '../../lib/detail';
import { elapsed } from '../../lib/format';
import { FeedContent } from './feed-content';

export interface SessionFeedProps {
  /** Fil complet lu dans le transcript ; sans lui (transcript effacé, encore en chargement), le journal */
  conversation?: null | SessionConversationDto;
  journal: JournalEntryDto[];
  /** Le fil complet se lit encore : des lignes animées plutôt que le journal, remplacé ensuite */
  loading?: boolean;
  now: Date;
  session: SessionDto;
  /** Sorties réseau refusées d'un bac à sable : à leur heure dans le fil complet, à la fin du journal */
  refusals?: NonNullable<ConversationViewProps['refusals']>;
  /** Carte affichée à la fin du fil, quand l'agent attend une autorisation */
  tail?: ReactNode;
  /** Sous le fil, hors du défilement : la zone de message d'une session pilotée */
  footer?: ReactNode;
}

/** Écart sous lequel on est encore « en bas » du fil : le fil suit alors les nouveaux événements. */
const BOTTOM_SLACK_PX = 48;

/**
 * Fil d'une session : le plus récent en bas, mis à jour sans recharger. Il suit les nouveaux événements tant
 * qu'on est en bas ; si on remonte, « Revenir au direct » ramène au dernier.
 */
export function SessionFeed({
  conversation,
  footer,
  journal,
  loading = false,
  now,
  refusals,
  session,
  tail,
}: SessionFeedProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [following, setFollowing] = useState(true);
  const last = journal.at(-1);
  const size = conversation ? conversation.turns.reduce((count, turn) => count + turn.parts.length, 0) : journal.length;
  useEffect(() => {
    const element = scroller.current;
    if (element && following) element.scrollTop = element.scrollHeight;
  }, [following, size, tail, journal.length, refusals?.list.length]);
  const live = session.state === 'running';
  const open = session.state !== 'ended';
  const status =
    session.state === 'waiting'
      ? 'en pause, l’agent attend ta réponse'
      : `dernier événement il y a ${elapsed(new Date(session.lastEventAt), now)}`;
  return (
    <section
      aria-labelledby="feed-title"
      className="relative flex min-h-0 flex-col rounded-card border border-line bg-surface shadow-card"
    >
      <h2 id="feed-title" className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-xs text-muted">
        <b className="font-semibold text-ink">{open ? 'Fil en direct' : 'Fil'}</b>· {status}
        {journal[0] && last && (
          <span className="ml-auto font-mono tabular-nums">
            {clockOf(journal[0].at)} → {clockOf(last.at)}
          </span>
        )}
      </h2>
      <div
        ref={scroller}
        role="log"
        aria-labelledby="feed-title"
        tabIndex={0}
        className="min-h-0 flex-1 overflow-y-auto px-4 py-3"
        onScroll={(event) => {
          const element = event.currentTarget;
          setFollowing(element.scrollHeight - element.scrollTop - element.clientHeight < BOTTOM_SLACK_PX);
        }}
      >
        <FeedContent conversation={conversation} journal={journal} live={live} loading={loading} refusals={refusals} />
        {tail}
      </div>
      {!following && (
        <Button
          size="sm"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 shadow-overlay"
          onClick={() => setFollowing(true)}
        >
          <ArrowDown aria-hidden className="size-3.5" />
          Revenir au direct
        </Button>
      )}
      {footer}
    </section>
  );
}
