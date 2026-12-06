import { Database } from 'lucide-react';
import type { RunningServiceDto } from '@bosco/domain';
import { timeOf } from '../../lib/containers';
import { NearCeiling } from './near-ceiling';
import { UsageGauge } from './usage-gauge';

const SERVICE_STATES = {
  ready: { badge: 'badge-success', label: 'Prêt' },
  starting: { badge: 'badge-info', label: 'Démarre' },
  failed: { badge: 'badge-error', label: 'En échec' },
} as const;

/** Un service de données sous son bac à sable : son nom (celui que l'agent joint), son image et son état. */
export function ServiceRow({ frozen, service }: { frozen: boolean; service: RunningServiceDto }) {
  const state = SERVICE_STATES[service.state];
  return (
    <tr className="border-b border-line">
      <td className="py-2 pl-6">
        <p className="flex items-center gap-2 truncate">
          <Database aria-hidden className="size-4 shrink-0 text-muted" />
          <span className="font-mono text-xs">{service.name}</span>
          <span className={`badge badge-soft badge-sm ${state.badge}`}>{state.label}</span>
        </p>
        <p className="mt-0.5 truncate pl-6 font-mono text-xs text-muted">
          {service.image} · service de données
          <NearCeiling frozen={frozen} usage={service} />
        </p>
      </td>
      <td className="py-2 font-mono text-xs">{service.since ? timeOf(service.since) : ''}</td>
      <td className="py-2">
        {service.state === 'failed' ? null : <UsageGauge frozen={frozen} kind="cpu" usage={service} />}
      </td>
      <td className="py-2">
        {service.state === 'failed' ? null : <UsageGauge frozen={frozen} kind="memory" usage={service} />}
      </td>
      <td className="py-2 pr-0" />
    </tr>
  );
}
