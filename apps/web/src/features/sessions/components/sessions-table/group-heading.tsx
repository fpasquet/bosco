import { FolderGit2, Layers } from 'lucide-react';
import Link from 'next/link';
import type { ProjectGroup } from '../../lib/overview';
import { sessions as sessionsLabel } from '../../lib/format';
import { projectsLabel } from './session-labels';

function groupLabel(group: ProjectGroup, pending: boolean): string {
  const count = sessionsLabel(group.sessions.length);
  const projects = group.group ? `${projectsLabel(group.group.projects)} · ` : '';
  return pending ? `${projects}${count} pour l’instant` : `${projects}${count}`;
}

/** Intertitre d'un groupe de lignes : son nom et ce qu'il compte ; pour un groupe, « Réglages du groupe ». */
export function GroupHeading({ group, pending }: { group: ProjectGroup; pending: boolean }) {
  const Icon = group.group ? Layers : FolderGit2;
  return (
    <span className="flex items-center gap-2">
      <Icon aria-hidden className="size-3.5" />
      <b className="font-semibold text-ink">{group.name ?? 'Hors projet'}</b>
      {groupLabel(group, pending)}
      {group.group && (
        <Link href={`/groups/${group.group.id}/settings`} className="ml-auto link pr-4 link-hover">
          Réglages du groupe<span className="sr-only"> {group.name}</span>
        </Link>
      )}
    </span>
  );
}
