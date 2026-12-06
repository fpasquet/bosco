import { Settings, SquareTerminal } from 'lucide-react';
import Link from 'next/link';
import type { QuotaDto } from '@bosco/domain';
import { displayPath } from '@/lib/format';
import { QuotaGauge } from './quota-gauge';

export interface QuotaCardProps {
  /** Dossier personnel, pour écrire les profils comme dans le terminal */
  home: string;
  quota: QuotaDto;
}

/**
 * Quota des abonnements : une ligne par abonnement, la fenêtre de 5 h et la semaine telles que Claude Code les
 * donne à chaque tour, avec les seuils d'attente et d'arrêt. Il ne se filtre pas : il vaut pour tout l'abonnement.
 */
export function QuotaCard({ home, quota }: QuotaCardProps) {
  const { thresholds } = quota;
  return (
    <section aria-labelledby="usage-quota" className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 id="usage-quota" className="text-sm font-semibold">
          Quota des abonnements
        </h2>
        <span className="text-xs text-muted">Le quota ne se filtre pas : il vaut pour tout l’abonnement.</span>
        <span className="ml-auto flex items-center gap-3 text-xs text-muted">
          <span>Repères : seuil d’attente, seuil d’arrêt</span>
          <Link href="/settings/subscription" className="inline-flex link items-center gap-1 link-hover">
            <Settings aria-hidden className="size-3.5" />
            Seuils
          </Link>
        </span>
      </div>
      <div className="divide-y divide-line rounded-card border border-line bg-surface shadow-card">
        {quota.subscriptions.length === 0 && (
          <p className="p-4 text-sm text-muted">
            Aucun abonnement lu : il le sera au premier tour d’une session pilotée.
          </p>
        )}
        {quota.subscriptions.map((subscription) => (
          <div key={subscription.path} className="flex flex-col gap-4 p-4 md:flex-row md:items-start md:gap-8">
            <div className="w-40 shrink-0">
              <p className="flex items-center gap-1.5 font-medium">
                <SquareTerminal aria-hidden className="size-4 text-muted" />
                {subscription.label}
              </p>
              <p className="truncate font-mono text-xs text-muted">{displayPath(subscription.path, home)}</p>
            </div>
            <QuotaGauge label="5 h" thresholds={thresholds.fiveHour} week={false} window={subscription.fiveHour} />
            <QuotaGauge label="Semaine" thresholds={thresholds.sevenDay} week window={subscription.sevenDay} />
          </div>
        ))}
      </div>
    </section>
  );
}
