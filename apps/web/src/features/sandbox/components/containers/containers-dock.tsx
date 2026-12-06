'use client';
import { Box, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ContainersDto } from '@bosco/domain';
import { cn } from '@/lib/cn';
import { Button } from '@/shared/ui/button';
import { agoOf, coresOf, countsOf, memoryOf, somethingRuns } from '../../lib/containers';
import { DockBody } from './dock-body';

/** « il y a 2 s », relu chaque seconde */
function useNow(): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

/**
 * Panneau des conteneurs en cours, par-dessus le bas de la page, qui reste utilisable : les bacs à sable
 * démarrés avec leurs services de données, et les tours pilotés sur le poste. Il s'ouvre depuis le résumé de la barre latérale, et reste déplié d'une
 * page à l'autre ; un bac à sable s'arrête depuis sa session.
 */
export function ContainersDock({
  onClose,
  onInterrupt,
  onRetry,
  retrying,
  view,
}: {
  onClose: () => void;
  onInterrupt: (sessionId: string) => void;
  onRetry: () => void;
  retrying: boolean;
  view: ContainersDto;
}) {
  const now = useNow();
  const frozen = view.unreachableSince !== null;
  return (
    <section
      aria-labelledby="containers-title"
      className="absolute inset-x-0 bottom-0 z-20 hidden h-2/3 flex-col border-t border-line-strong bg-surface shadow-card md:flex"
    >
      <header className="flex items-center gap-3 border-b border-line px-6 py-3">
        <Box aria-hidden className={cn('size-4', frozen ? 'text-warning' : 'text-primary')} />
        <h2 id="containers-title" className="font-display text-base font-semibold whitespace-nowrap">
          Conteneurs en cours
        </h2>
        {!frozen && (
          <>
            <span className="min-w-0 truncate font-mono text-xs text-muted">{countsOf(view)}</span>
            <span className="ml-auto flex shrink-0 items-center gap-4 font-mono text-xs whitespace-nowrap text-muted">
              <span>
                CPU{' '}
                <b className="font-medium text-ink">
                  {coresOf({ cpu: view.totals.cpu, cpuLimit: null }).split(' ')[0]}
                </b>{' '}
                cœurs sur {view.hostCpus}
              </span>
              <span>
                Mémoire <b className="font-medium text-ink">{memoryOf(view.totals.memory)}</b>
              </span>
              {view.measuredAt && <span>{agoOf(view.measuredAt, now)}</span>}
            </span>
          </>
        )}
        <Button variant="ghost" size="sm" className={cn('text-muted', frozen && 'ml-auto')} onClick={onClose}>
          <ChevronDown aria-hidden className="size-4" />
          Replier
        </Button>
      </header>
      {somethingRuns(view) ? (
        <DockBody view={view} retrying={retrying} onInterrupt={onInterrupt} onRetry={onRetry} />
      ) : (
        <p className="px-6 py-4 text-muted">Rien ne tourne en ce moment.</p>
      )}
    </section>
  );
}
