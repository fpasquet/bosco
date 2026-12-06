import { Database, TriangleAlert } from 'lucide-react';
import type { PilotSandboxDto } from '@bosco/domain';

const SERVICE_STATES = {
  ready: { badge: 'badge-success', label: 'Prêt' },
  starting: { badge: 'badge-info', label: 'Démarre' },
  failed: { badge: 'badge-error', label: 'En échec' },
} as const;

/**
 * Services de données du projet (base, cache…), démarrés à côté de l'agent sur le réseau du bac à sable : il les joint
 * par leur nom. Un service en échec dit pourquoi.
 */
export function DataServices({ services }: { services: PilotSandboxDto['services'] }) {
  if (services.services.length === 0 && !services.error) return null;
  return (
    <div className="mb-3">
      <h3 className="mb-1 text-xs text-muted">Services de données</h3>
      {services.error && (
        <p className="flex items-start gap-1.5 text-xs text-warning">
          <TriangleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          {services.error}
        </p>
      )}
      <ul className="flex flex-col gap-1">
        {services.services.map((service) => (
          <li key={service.name} className="text-xs">
            <p className="flex items-center gap-1.5">
              <Database aria-hidden className="size-3.5 shrink-0 text-muted" />
              <span className="font-mono">{service.name}</span>
              <span className="min-w-0 truncate text-muted">{service.image}</span>
              <span className={`ml-auto badge badge-soft badge-sm ${SERVICE_STATES[service.state].badge}`}>
                {SERVICE_STATES[service.state].label}
              </span>
            </p>
            {service.error && <p className="mt-0.5 pl-5 text-warning">{service.error}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
