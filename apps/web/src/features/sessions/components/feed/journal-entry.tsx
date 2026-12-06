import type { JournalEntryDto } from '@bosco/domain';
import { cn } from '@/lib/cn';
import { clockOf } from '../../lib/detail';
import { actionLabel } from '../../lib/format';
import { AutoModeSuspended } from './auto-mode-suspended';

/** Une ligne du journal : ta demande, une réponse de l'agent, un outil (en cours s'il est le dernier) ou une suspension. */
export function JournalEntry({ current, entry }: { current: boolean; entry: JournalEntryDto }) {
  if (entry.kind === 'autoModeSuspended')
    return (
      <li>
        <AutoModeSuspended suspended={entry} />
      </li>
    );
  if (entry.kind === 'tool') {
    return (
      <li className="flex items-center gap-3 font-mono text-xs text-muted">
        <time dateTime={entry.at} className="w-10 shrink-0 tabular-nums">
          {clockOf(entry.at)}
        </time>
        <span className="min-w-0 truncate" title={entry.text}>
          {actionLabel(entry.text)}
        </span>
        {current && (
          <span className="flex shrink-0 items-center gap-1.5 text-info">
            <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-info" />
            en cours
          </span>
        )}
      </li>
    );
  }
  const yours = entry.kind === 'prompt';
  return (
    <li className="flex gap-3">
      <time dateTime={entry.at} className="w-10 shrink-0 pt-0.5 font-mono text-xs text-muted tabular-nums">
        {clockOf(entry.at)}
      </time>
      <div className={cn('min-w-0 flex-1 rounded-card px-3 py-2', yours ? 'bg-primary-soft' : 'bg-surface-alt')}>
        <p className="text-xs font-semibold text-muted">{yours ? 'Toi' : 'Agent'}</p>
        <p className="wrap-break-word whitespace-pre-line">{yours ? `« ${entry.text} »` : entry.text}</p>
      </div>
    </li>
  );
}
