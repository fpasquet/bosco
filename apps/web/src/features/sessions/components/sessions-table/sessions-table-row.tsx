import Link from 'next/link';
import type { SessionDto } from '@bosco/domain';
import { cn } from '@/lib/cn';
import type { SessionsTableProps } from './sessions-table';
import { clockOf } from '../../lib/detail';
import { elapsed, formatCost, formatTokens } from '../../lib/format';
import { totalTokens } from '../../lib/overview';
import { ProjectLink } from './project-link';
import { SandboxMark } from './sandbox-mark';
import { lastActionOf, titleOf } from './session-labels';
import { SessionStateBadge } from './session-state-badge';

export function SessionsTableRow({
  also,
  column,
  frozen,
  label,
  markOf,
  now,
  session,
}: {
  also: null | string;
  column: SessionsTableProps['column'];
  frozen: boolean;
  label: null | string;
  markOf: SessionsTableProps['markOf'];
  now: Date;
  session: SessionDto;
}) {
  const inactive = session.state === 'inactive';
  const mark = markOf(session);
  return (
    <tr className={cn('relative h-row border-b border-line hover:bg-surface-alt', inactive && 'text-muted')}>
      <td className="pl-4">
        <SessionStateBadge state={session.state} still={frozen} />
      </td>
      <td>
        <span className="flex items-center gap-2">
          {/* Toute la ligne ouvre le détail de la session */}
          <Link
            href={`/sessions/${encodeURIComponent(session.id)}`}
            className={cn('truncate after:absolute after:inset-0', !inactive && 'font-medium')}
          >
            {titleOf(session)}
          </Link>
          {session.pilot?.sandbox && <SandboxMark />}
          {mark && (
            <span className="shrink-0 rounded-sm border border-line px-1 font-mono text-xs text-muted">{mark}</span>
          )}
          {label && <span className="shrink-0 font-mono text-xs text-muted">{label}</span>}
          {also && <span className="shrink-0 text-xs text-muted">{also}</span>}
        </span>
      </td>
      {column === 'folder' && (
        <td className="truncate font-mono text-xs text-muted">
          {session.project ? session.project.folder || 'racine' : '—'}
        </td>
      )}
      {column === 'project' && (
        <td className="truncate">
          <ProjectLink session={session} />
        </td>
      )}
      <td className="truncate font-mono text-xs text-muted">{session.branch ?? '—'}</td>
      <td className="truncate pr-3 text-muted">{lastActionOf(session, now)}</td>
      <td className="font-mono text-xs tabular-nums">
        {formatCost(session.cost)} · {formatTokens(totalTokens(session.usage))}
      </td>
      <td className="pr-4 text-right text-xs text-muted tabular-nums">
        {frozen ? clockOf(session.lastEventAt) : elapsed(new Date(session.lastEventAt), now)}
      </td>
    </tr>
  );
}
