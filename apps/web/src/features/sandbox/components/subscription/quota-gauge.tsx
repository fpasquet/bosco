import type { QuotaWindowDto } from '@bosco/domain';

const CLOCK = new Intl.DateTimeFormat('fr', { hour: '2-digit', minute: '2-digit' });
const DAY = new Intl.DateTimeFormat('fr', { weekday: 'long', hour: '2-digit', minute: '2-digit' });

/** Usage d'une fenêtre du quota (5 h ou semaine) et sa remise à zéro ; « pas encore lu » avant le premier tour. */
export function QuotaGauge({ label, week, window }: { label: string; week: boolean; window: null | QuotaWindowDto }) {
  const resets = window && (week ? DAY : CLOCK).format(new Date(window.resetsAt));
  const value = window ? `${window.usage} %` : 'pas encore lu';
  const reset = week ? `remise à zéro ${resets ?? ''}` : `remise à zéro à ${resets ?? ''}`;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between text-sm">
        <span>{label}</span>
        <span className="font-mono text-xs tabular-nums">{window ? `${window.usage} %` : '—'}</span>
      </div>
      <progress
        className="progress w-full progress-primary"
        value={window?.usage ?? 0}
        max={100}
        aria-label={`${label} : ${value}`}
      />
      <span className="text-xs text-muted">{window ? reset : 'lu au premier tour d’une session'}</span>
    </div>
  );
}
