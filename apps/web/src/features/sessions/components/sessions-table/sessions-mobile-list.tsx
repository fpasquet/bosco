import Link from 'next/link';
import type { SessionsTableProps } from './sessions-table';
import { elapsed } from '../../lib/format';
import { projectLabel } from '../../lib/overview';
import { SandboxMark } from './sandbox-mark';
import { lastActionOf, projectsLabel, titleOf } from './session-labels';
import { SessionStateBadge } from './session-state-badge';

/** Sur téléphone, le tableau devient une liste par groupe. */
export function SessionsMobileList({ column, groups, headings, now, pendingRows }: Omit<SessionsTableProps, 'markOf'>) {
  return (
    <div className="flex flex-col gap-4 md:hidden">
      {groups.map((group) => (
        <section key={group.name ?? ''} aria-label={group.name ?? 'Hors projet'}>
          {headings && (
            <h2 className="px-1 pb-1.5 text-xs font-semibold text-muted">
              {group.name ?? 'Hors projet'}
              {group.group && ` · ${projectsLabel(group.group.projects)}`}
            </h2>
          )}
          <ul className="divide-y divide-line rounded-card border border-line bg-surface">
            {group.sessions.map((session) => (
              <li key={session.id} className="relative flex items-center gap-3 px-3 py-2.5">
                <SessionStateBadge state={session.state} />
                <span className="min-w-0 flex-1">
                  <Link
                    href={`/sessions/${encodeURIComponent(session.id)}`}
                    className="block truncate font-medium after:absolute after:inset-0"
                  >
                    {titleOf(session)}
                  </Link>
                  {session.pilot?.sandbox && <SandboxMark />}
                  <span className="block truncate font-mono text-xs text-muted">
                    {column === 'project' && `${projectLabel(session) ?? 'Hors projet'} · `}
                    {column !== 'project' && group.labels?.[session.id] && `${group.labels[session.id]} · `}
                    {group.also?.[session.id] && `${group.also[session.id]} · `}
                    {column === 'folder' && session.project?.folder && `${session.project.folder} · `}
                    {session.branch ?? '—'} · {lastActionOf(session, now)}
                  </span>
                </span>
                <span className="text-xs text-muted tabular-nums">{elapsed(new Date(session.lastEventAt), now)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {Array.from({ length: pendingRows ?? 0 }, (_, index) => (
        <span key={index} aria-hidden className="block h-12 skeleton" />
      ))}
    </div>
  );
}
