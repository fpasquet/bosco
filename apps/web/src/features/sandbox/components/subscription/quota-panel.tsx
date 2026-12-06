'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { QuotaDto, QuotaScopeDto, QuotaThresholdsDto } from '@bosco/domain';
import { Button } from '@/shared/ui/button';
import { QuotaGauge } from './quota-gauge';
import { SCOPES } from './quota-scopes';
import { QuotaThreshold } from './quota-threshold';
import { ReadOnlyThresholds } from './read-only-thresholds';

const percent = z.number({ error: 'Un pourcentage.' }).int('Un pourcentage entier.').min(1).max(100);
const schema = z.object({
  fiveHour: z.object({ stop: percent, wait: percent }),
  sevenDay: z.object({ stop: percent, wait: percent }),
});

export interface QuotaPanelProps {
  busy: boolean;
  /** Seuils refusés par l'API (attente au-dessus de l'arrêt) */
  error: null | string;
  onScope: (scope: QuotaScopeDto) => void;
  onThresholds: (thresholds: QuotaThresholdsDto) => void;
  quota: QuotaDto;
  /** Sur le téléphone, jauges, seuils et portée se lisent sans champ ni bouton : ils se modifient depuis le poste */
  readOnly?: boolean;
}

/**
 * Quota de l'abonnement : l'usage de la fenêtre de 5 h et de la semaine de chaque abonnement, lu à
 * chaque tour, et les seuils : au-delà de l'attente, aucun tour ne part ; au-delà de l'arrêt, le tour en cours
 * s'arrête. Ils retiennent les sessions en bac à sable, et aussi, au choix, celles pilotées sur le poste.
 */
export function QuotaPanel({ busy, error, onScope, onThresholds, quota, readOnly = false }: QuotaPanelProps) {
  const { formState, handleSubmit, register } = useForm<QuotaThresholdsDto>({
    resolver: zodResolver(schema),
    values: quota.thresholds,
  });
  const invalid = Object.keys(formState.errors).length > 0;
  return (
    <section aria-labelledby="quota-title" className="rounded-card border border-line bg-surface p-4 shadow-card">
      <h2 id="quota-title" className="font-semibold">
        Quota de l’abonnement
      </h2>
      <div className="mt-3 grid gap-6 md:grid-cols-3">
        {quota.subscriptions.map((subscription) => (
          <div key={subscription.path} className="flex min-w-0 flex-col gap-3">
            <p className="font-medium">Abonnement {subscription.label}</p>
            <QuotaGauge label="Fenêtre de 5 h" week={false} window={subscription.fiveHour} />
            <QuotaGauge label="Semaine" week window={subscription.sevenDay} />
          </div>
        ))}
        {readOnly ? (
          <ReadOnlyThresholds quota={quota} />
        ) : (
          <form noValidate className="flex flex-col gap-3" onSubmit={(event) => void handleSubmit(onThresholds)(event)}>
            <fieldset className="flex flex-col gap-2">
              <legend className="text-sm font-medium">Ne plus lancer de tour au-delà de</legend>
              <QuotaThreshold
                label="5 h"
                name="Attente, fenêtre de 5 h"
                register={() => register('fiveHour.wait', { valueAsNumber: true })}
              />
              <QuotaThreshold
                label="semaine"
                name="Attente, semaine"
                register={() => register('sevenDay.wait', { valueAsNumber: true })}
              />
            </fieldset>
            <fieldset className="flex flex-col gap-2">
              <legend className="text-sm font-medium">Arrêter le tour au-delà de</legend>
              <QuotaThreshold
                label="5 h"
                name="Arrêt, fenêtre de 5 h"
                register={() => register('fiveHour.stop', { valueAsNumber: true })}
              />
              <QuotaThreshold
                label="semaine"
                name="Arrêt, semaine"
                register={() => register('sevenDay.stop', { valueAsNumber: true })}
              />
            </fieldset>
            {(error || invalid) && (
              <p role="alert" className="text-xs text-danger">
                {error ?? 'Des pourcentages entiers, de 1 à 100.'}
              </p>
            )}
            <Button type="submit" size="sm" variant="outline" className="self-start" disabled={busy}>
              Enregistrer les seuils
            </Button>
            <fieldset className="flex flex-col gap-2">
              <legend className="text-sm font-medium">Les seuils retiennent</legend>
              {SCOPES.map(({ label, value }) => (
                <label key={value} className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="quota-scope"
                    className="radio radio-sm"
                    checked={quota.scope === value}
                    disabled={busy}
                    onChange={() => onScope(value)}
                  />
                  {label}
                </label>
              ))}
            </fieldset>
          </form>
        )}
      </div>
      <p className="mt-3 text-xs text-muted">
        Lu à chaque tour d’une session pilotée de l’abonnement. Les sessions lancées dans un terminal ne sont jamais
        arrêtées par Bosco.
      </p>
    </section>
  );
}
