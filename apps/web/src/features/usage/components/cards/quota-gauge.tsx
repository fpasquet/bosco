import { Hand } from 'lucide-react';
import type { QuotaWindowDto } from '@bosco/domain';
import { cn } from '@/lib/cn';

const CLOCK = new Intl.DateTimeFormat('fr', { hour: '2-digit', minute: '2-digit' });
const DAY = new Intl.DateTimeFormat('fr', { day: 'numeric', month: 'short', weekday: 'short' });

function resetLabel(window: QuotaWindowDto, week: boolean): string {
  const at = new Date(window.resetsAt);
  return week ? `remise à zéro ${DAY.format(at)} à ${CLOCK.format(at)}` : `remise à zéro à ${CLOCK.format(at)}`;
}

/** Une fenêtre du quota : sa part utilisée, ses deux repères, en orange au-delà du seuil d'attente. */
export function QuotaGauge({
  label,
  thresholds,
  week,
  window,
}: {
  label: string;
  thresholds: { stop: number; wait: number };
  week: boolean;
  window: null | QuotaWindowDto;
}) {
  const usage = window?.usage ?? 0;
  const held = window !== null && usage >= thresholds.wait;
  const value = window ? `${usage} %` : 'pas encore lu';
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
        <b className="font-medium">{label}</b>
        <span className="font-mono tabular-nums">{value}</span>
        <span className="text-xs text-muted">
          {window ? resetLabel(window, week) : 'lu au premier tour d’une session'}
        </span>
      </p>
      <div
        role="meter"
        aria-label={`${label} : ${value}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={usage}
        className="relative h-2 rounded-full bg-surface-alt"
      >
        <span
          className={cn('absolute inset-y-0 left-0 rounded-full', held ? 'bg-warning' : 'bg-primary')}
          style={{ width: `${Math.min(100, usage)}%` }}
        />
        {[thresholds.wait, thresholds.stop].map((threshold) => (
          <span
            key={threshold}
            aria-hidden
            className="absolute -inset-y-1 w-px bg-line-strong"
            style={{ left: `${threshold}%` }}
          />
        ))}
      </div>
      <div aria-hidden className="relative h-4 font-mono text-xs text-muted">
        {[thresholds.wait, thresholds.stop].map((threshold) => (
          <span key={threshold} className="absolute -translate-x-1/2" style={{ left: `${threshold}%` }}>
            {threshold} %
          </span>
        ))}
      </div>
      {held && (
        <p className="flex items-center gap-1.5 text-xs text-warning">
          <Hand aria-hidden className="size-3.5" />
          Les messages aux sessions retenues attendent
        </p>
      )}
    </div>
  );
}
