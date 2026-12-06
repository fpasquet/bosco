import type { ReactNode } from 'react';
import { Folder, FolderGit2 } from 'lucide-react';
import type { FolderSuggestionDto } from '@bosco/domain';
import { displayPath, sinceNow } from '@/lib/format';
import { sessionsLabel } from '../../lib/selection';

/** Un dossier proposé ou ignoré : son nom, son chemin, ses sessions, puis ses boutons sur le poste. */
export function SuggestionRow({
  actions,
  home,
  now,
  suggestion,
}: {
  actions: ReactNode;
  home: string;
  now: Date;
  suggestion: FolderSuggestionDto;
}) {
  const Icon = suggestion.git ? FolderGit2 : Folder;
  return (
    <li className="flex items-center gap-3 px-4 py-2.5">
      <Icon aria-hidden className="size-4 shrink-0 text-muted" />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 font-medium">
          {suggestion.name}
          {!suggestion.git && <span className="badge badge-outline badge-sm">sans git</span>}
        </p>
        <p className="truncate font-mono text-xs text-muted">
          {displayPath(suggestion.path, home)} · {sessionsLabel(suggestion.sessions)} ·{' '}
          {sinceNow(new Date(suggestion.lastSessionAt), now)}
        </p>
      </div>
      <div className="hidden gap-2 md:flex">{actions}</div>
    </li>
  );
}
