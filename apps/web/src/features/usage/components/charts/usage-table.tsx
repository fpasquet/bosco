import type { UsageDayDto } from '@bosco/domain';
import { SERIES, totalOf } from '../../lib/chart';
import { dayLabel, formatTokens, formatUsd } from '../../lib/format';

/** Vue en tableau du graphique : les mêmes données, une ligne par jour, accessible sans la couleur. */
export function UsageTable({ days, today }: { days: UsageDayDto[]; today: string }) {
  return (
    // Le tableau défile au-delà de quelques semaines : la région se parcourt alors au clavier
    <div
      role="region"
      aria-label="Utilisation quotidienne"
      tabIndex={0}
      className="max-h-96 overflow-auto rounded-card border border-line"
    >
      <table className="table table-sm">
        <caption className="sr-only">Utilisation quotidienne, une ligne par jour</caption>
        <thead className="text-xs text-muted">
          <tr>
            <th scope="col">Jour</th>
            {SERIES.map(({ key, label }) => (
              <th key={key} scope="col" className="text-right">
                {label}
              </th>
            ))}
            <th scope="col" className="text-right">
              Total
            </th>
            <th scope="col" className="text-right">
              Coût estimé
            </th>
          </tr>
        </thead>
        <tbody className="font-mono tabular-nums">
          {days.toReversed().map((day) => (
            <tr key={day.date}>
              <th scope="row" className="font-sans font-normal">
                {dayLabel(day.date)}
                {day.date === today && <span className="text-muted"> · en cours</span>}
              </th>
              {SERIES.map(({ key }) => (
                <td key={key} className="text-right">
                  {formatTokens(day.tokens[key])}
                </td>
              ))}
              <td className="text-right">{formatTokens(totalOf(day, 'tokens'))}</td>
              <td className="text-right">{formatUsd(totalOf(day, 'cost'))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
