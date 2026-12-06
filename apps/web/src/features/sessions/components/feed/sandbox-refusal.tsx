import { ShieldX } from 'lucide-react';
import type { RefusalLine } from '../../lib/refusals';
import type { SandboxRefusalsProps } from './sandbox-refusals';
import { clockOf } from '../../lib/detail';
import { AddToList } from './add-to-list';

/** Une sortie réseau refusée dans le fil, à son heure ; plusieurs refus du même domaine dans un tour en une ligne. */
export function SandboxRefusal({ at, count, host, project }: RefusalLine & Pick<SandboxRefusalsProps, 'project'>) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-card border border-warning bg-warning-soft px-3 py-2 text-sm">
      <ShieldX aria-hidden className="size-4 shrink-0 text-warning" />
      <span className="min-w-0 flex-1">
        <b className="font-semibold">Sortie réseau refusée</b> · <span className="font-mono">{host}</span> ·{' '}
        <time dateTime={at} className="font-mono tabular-nums">
          {clockOf(at)}
        </time>
        {count > 1 && <span className="text-muted"> · {count} tentatives</span>}
      </span>
      <AddToList host={host} project={project} />
    </div>
  );
}
