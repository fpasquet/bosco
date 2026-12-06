import type { OverviewIndicators as Indicators } from '../../lib/overview';
import { elapsed, formatCost } from '../../lib/format';
import { IndicatorTile } from './indicator-tile';

/** « 8 terminées » ; rien tant qu'aucune session du jour n'est terminée. */
function endedLabel(count: number): string | undefined {
  if (count === 0) return undefined;
  return `${count} ${count > 1 ? 'terminées' : 'terminée'}`;
}

/** Bande d'indicateurs de la vue d'ensemble ; le coût du jour est une estimation au tarif public. */
export function OverviewIndicators({ indicators, now }: { indicators: Indicators; now: Date }) {
  const { costToday, endedToday, inactive, inactiveSince, running, sessionsToday } = indicators;
  return (
    <dl className="grid grid-cols-2 divide-line rounded-card border border-line bg-surface shadow-card md:grid-cols-4 md:divide-x">
      <IndicatorTile label="En cours" value={String(running)} live={running > 0} />
      <IndicatorTile
        label="Inactives"
        value={String(inactive)}
        detail={inactiveSince ? `depuis ${elapsed(inactiveSince, now)}` : undefined}
      />
      <IndicatorTile label="Sessions aujourd’hui" value={String(sessionsToday)} detail={endedLabel(endedToday)} />
      <IndicatorTile
        label="Coût du jour"
        value={formatCost({ ...costToday, unpriced: false })}
        detail={costToday.unpriced ? 'estimé · une part non chiffrée' : 'estimé'}
      />
    </dl>
  );
}
