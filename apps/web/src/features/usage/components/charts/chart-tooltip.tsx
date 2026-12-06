import type { UsageDayDto } from '@bosco/domain';
import { cn } from '@/lib/cn';
import { SERIES, totalOf } from '../../lib/chart';
import { dayLabel, formatTokens, formatUsd } from '../../lib/format';
import { SWATCH } from './series-classes';

/** Info-bulle d'un jour du graphique : ses quatre séries, le total et le coût estimé. */
export function ChartTooltip({ day, id, left, today }: { day: UsageDayDto; id: string; left: number; today: string }) {
  return (
    <div
      id={id}
      role="tooltip"
      className="pointer-events-none absolute top-1 z-10 w-56 -translate-x-1/2 rounded-card border border-line bg-surface p-3 text-xs shadow-card"
      style={{ left: `${Math.min(85, Math.max(15, left))}%` }}
    >
      <p className="mb-1.5 font-semibold text-ink">
        {dayLabel(day.date)}
        {day.date === today && <span className="font-normal text-muted"> · en cours</span>}
      </p>
      {SERIES.map(({ color, key, label }) => (
        <p key={key} className="flex items-center gap-2 text-muted">
          <span aria-hidden className={cn('size-2 rounded-sm', SWATCH[color])} />
          <span className="flex-1">{label}</span>
          <span className="font-mono text-ink tabular-nums">{formatTokens(day.tokens[key])}</span>
        </p>
      ))}
      <p className="mt-1.5 flex border-t border-line pt-1.5 text-muted">
        <span className="flex-1">Total</span>
        <span className="font-mono text-ink tabular-nums">{formatTokens(totalOf(day, 'tokens'))}</span>
      </p>
      <p className="flex text-muted">
        <span className="flex-1">Coût estimé</span>
        <span className="font-mono text-ink tabular-nums">{formatUsd(totalOf(day, 'cost'))}</span>
      </p>
    </div>
  );
}
