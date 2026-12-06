import { Box, SquareTerminal, TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import { Fragment } from 'react';
import type { ContainersDto } from '@bosco/domain';
import { cn } from '@/lib/cn';
import { Button } from '@/shared/ui/button';
import { timeOf } from '../../lib/containers';
import { GroupRow } from './group-row';
import { NearCeiling } from './near-ceiling';
import { ServiceRow } from './service-row';
import { UsageGauge } from './usage-gauge';

/** Le corps du panneau : panne de Docker, puis bacs à sable (et leurs services) et tours pilotés sur le poste. */
export function DockBody({
  onInterrupt,
  onRetry,
  retrying,
  view,
}: {
  onInterrupt: (sessionId: string) => void;
  onRetry: () => void;
  retrying: boolean;
  view: ContainersDto;
}) {
  const frozen = view.unreachableSince !== null;
  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-4">
      {frozen && view.unreachableSince && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-3 rounded-control border border-warning bg-warning-soft px-4 py-3"
        >
          <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
          <div className="min-w-0 flex-1">
            <p className="font-medium">Docker ne répond pas depuis {timeOf(view.unreachableSince)}.</p>
            <p className="mt-0.5 text-xs text-muted">
              Bosco ne peut plus mesurer les bacs à sable, ni en démarrer. Ceux déjà lancés continuent peut-être de
              travailler.
            </p>
          </div>
          <Button variant="outline" size="sm" disabled={retrying} onClick={onRetry}>
            Réessayer
          </Button>
        </div>
      )}
      <table className={cn('table w-full table-fixed border-collapse text-left', frozen && 'text-muted')}>
        <thead className="text-xs text-muted">
          <tr className="h-8 border-b border-line">
            <th className="font-medium">Élément</th>
            <th className="w-24 font-medium">Depuis</th>
            <th className="w-48 font-medium">CPU</th>
            <th className="w-48 font-medium">Mémoire</th>
            <th className="w-56 pr-0 text-right font-medium">Actions</th>
          </tr>
        </thead>
        {view.sandboxes.length > 0 && (
          <tbody>
            <GroupRow>
              {frozen && view.measuredAt ? `Dernières mesures · ${timeOf(view.measuredAt)}` : 'Bacs à sable'}
            </GroupRow>
            {view.sandboxes.map((sandbox) => (
              <Fragment key={sandbox.name}>
                <tr className="border-b border-line">
                  <td className="py-2">
                    <p className="flex items-center gap-2 truncate font-medium">
                      <Box aria-hidden className="size-4 shrink-0 text-muted" />
                      <span className="truncate">{sandbox.title}</span>
                    </p>
                    <p className="mt-0.5 truncate pl-6 font-mono text-xs text-muted">
                      {[sandbox.project, 'bac à sable'].filter(Boolean).join(' · ')}
                      <NearCeiling frozen={frozen} usage={sandbox} />
                    </p>
                  </td>
                  <td className="py-2 font-mono text-xs">{sandbox.since ? timeOf(sandbox.since) : ''}</td>
                  <td className="py-2">
                    <UsageGauge frozen={frozen} kind="cpu" usage={sandbox} />
                  </td>
                  <td className="py-2">
                    <UsageGauge frozen={frozen} kind="memory" usage={sandbox} />
                  </td>
                  <td className="py-2 pr-0 text-right">
                    {/* Dernières mesures d'un Docker muet : leurs actions sont désactivées */}
                    {sandbox.sessionId &&
                      (frozen ? (
                        <Button variant="outline" size="xs" disabled>
                          Voir la session
                        </Button>
                      ) : (
                        <Button variant="outline" size="xs" asChild>
                          <Link href={`/sessions/${sandbox.sessionId}`}>Voir la session</Link>
                        </Button>
                      ))}
                  </td>
                </tr>
                {sandbox.services.map((service) => (
                  <ServiceRow key={service.name} frozen={frozen} service={service} />
                ))}
              </Fragment>
            ))}
          </tbody>
        )}
        {view.piloted.length > 0 && (
          <tbody>
            <GroupRow>Tours sur le poste</GroupRow>
            {view.piloted.map((turn) => (
              <tr key={turn.sessionId} className="border-b border-line">
                <td className="py-2">
                  <p className="flex items-center gap-2 truncate font-medium">
                    <SquareTerminal aria-hidden className="size-4 shrink-0 text-muted" />
                    <span className="truncate">{turn.title}</span>
                  </p>
                  <p className="mt-0.5 pl-6 font-mono text-xs text-muted">tour depuis {timeOf(turn.since)}</p>
                </td>
                <td className="py-2 font-mono text-xs">{timeOf(turn.since)}</td>
                <td className="py-2">
                  <UsageGauge kind="cpu" usage={turn} />
                </td>
                <td className="py-2">
                  <UsageGauge kind="memory" usage={turn} />
                </td>
                <td className="py-2 pr-0 text-right">
                  <span className="inline-flex gap-1">
                    <Button variant="ghost" size="xs" className="text-muted" asChild>
                      <Link href={`/sessions/${turn.sessionId}`}>Voir la session</Link>
                    </Button>
                    <Button variant="outline" size="xs" onClick={() => onInterrupt(turn.sessionId)}>
                      Arrêter le tour
                    </Button>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        )}
      </table>
      {frozen && (
        <p className="mt-3 text-xs text-muted">
          Les mesures reprennent seules dès que Docker répond ; Bosco réessaie toutes les 30 s.
        </p>
      )}
    </div>
  );
}
