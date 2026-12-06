import type { QuotaDto } from '@bosco/domain';
import { SCOPES } from './quota-scopes';

/** Seuils et portée tels qu'on les lit sur le téléphone. */
export function ReadOnlyThresholds({ quota }: { quota: QuotaDto }) {
  const { fiveHour, sevenDay } = quota.thresholds;
  return (
    <dl className="flex flex-col gap-2 text-sm">
      <div>
        <dt className="font-medium">Ne plus lancer de tour au-delà de</dt>
        <dd className="text-muted">
          5 h : {fiveHour.wait} % · semaine : {sevenDay.wait} %
        </dd>
      </div>
      <div>
        <dt className="font-medium">Arrêter le tour au-delà de</dt>
        <dd className="text-muted">
          5 h : {fiveHour.stop} % · semaine : {sevenDay.stop} %
        </dd>
      </div>
      <div>
        <dt className="font-medium">Les seuils retiennent</dt>
        <dd className="text-muted">{SCOPES.find(({ value }) => value === quota.scope)?.label}</dd>
      </div>
    </dl>
  );
}
