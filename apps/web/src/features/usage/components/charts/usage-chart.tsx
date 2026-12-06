'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { UsageDayDto } from '@bosco/domain';
import { axisOf, labeledDays, segmentsOf, SERIES, totalOf, type UsageMeasure, valueOf } from '../../lib/chart';
import { dayLabel, formatAxisTokens, formatAxisUsd, formatTokens, formatUsd } from '../../lib/format';
import { ChartTooltip } from './chart-tooltip';
import { FILL } from './series-classes';

export interface UsageChartProps {
  days: UsageDayDto[];
  measure: UsageMeasure;
  /** Aujourd'hui (AAAA-MM-JJ) : sa barre est « en cours » */
  today: string;
  /** Sur le téléphone : une barre lisible par jour, sans la ligne des mois */
  compact?: boolean;
}

const MONTH = new Intl.DateTimeFormat('fr', { month: 'short' });

function format(value: number, measure: UsageMeasure): string {
  return measure === 'tokens' ? formatTokens(value) : formatUsd(value);
}

/** Ce que dit une barre : le jour, ses quatre séries, le total et le coût estimé. */
function describe(day: UsageDayDto, measure: UsageMeasure, today: string): string {
  const series = SERIES.map(({ key, label }) => `${label} ${format(valueOf(day, key, measure), measure)}`).join(', ');
  const current = day.date === today ? ', en cours' : '';
  return `${dayLabel(day.date)}${current} : ${series}, total ${formatTokens(totalOf(day, 'tokens'))}, coût estimé ${formatUsd(totalOf(day, 'cost'))}`;
}

/**
 * Utilisation quotidienne : une barre par jour, les quatre séries empilées dans un ordre fixe (lecture du cache
 * en bas, entrée en haut), 2 px entre deux segments, un seul axe, gradué en tokens ou en dollars. Le total ne s'inscrit
 * que sur le pic et sur le dernier jour. Au survol ou au focus d'un jour, les autres s'estompent et une info-bulle
 * détaille ses séries ; chaque jour est un bouton nommé pour le clavier et les lecteurs d'écran.
 */
export function UsageChart({ compact = false, days, measure, today }: UsageChartProps) {
  const [active, setActive] = useState<null | number>(null);
  const tooltip = useId();
  // Le dessin prend la largeur réelle du cadre : les textes gardent leur taille, quelle que soit la largeur
  const frame = useRef<HTMLDivElement>(null);
  const [measured, setMeasured] = useState<null | number>(null);
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry && entry.contentRect.width > 0) setMeasured(Math.round(entry.contentRect.width));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const width = measured ?? (compact ? 360 : 720);
  const height = compact ? 150 : 250;
  const left = compact ? 40 : 52;
  const top = 34;
  const bottom = compact ? 20 : 34;
  const plot = height - top - bottom;
  const axis = axisOf(Math.max(0, ...days.map((day) => totalOf(day, measure))));
  const scale = plot / axis.max;
  const slot = (width - left - 4) / Math.max(1, days.length);
  const bar = Math.min(compact ? 28 : 18, slot * 0.62);
  const xOf = (index: number) => left + slot * index + slot / 2;
  const labeled = labeledDays(days, measure);
  const tickLabel = measure === 'tokens' ? formatAxisTokens : formatAxisUsd;
  const shownDay = (index: number) => compact || index % 5 === 0 || index === days.length - 1;
  const monthStarts = days.flatMap((day, index) => (index === 0 || day.date.endsWith('-01') ? [index] : []));
  const activeDay = active === null ? null : days[active];
  return (
    <div ref={frame} className="relative">
      <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" aria-hidden>
        {axis.ticks.map((tick) => {
          const y = top + plot - tick * scale;
          return (
            <g key={tick}>
              <line x1={left} x2={width} y1={y} y2={y} className="stroke-line" strokeWidth={1} />
              <text x={left - 6} y={y + 3} textAnchor="end" className="fill-muted font-mono text-xs">
                {tickLabel(tick)}
              </text>
            </g>
          );
        })}
        {days.map((day, index) => {
          const x = xOf(index);
          const segments = segmentsOf(day, measure, scale);
          const last = segments.at(-1);
          const stackTop = top + plot - (last ? last.offset + last.height : 0);
          return (
            <g key={day.date} opacity={active === null || active === index ? 1 : 0.35}>
              {segments.map(({ color, height: size, key, offset }) => (
                <rect
                  key={key}
                  x={x - bar / 2}
                  y={top + plot - offset - size}
                  width={bar}
                  height={size}
                  rx={Math.min(2, size / 2)}
                  className={FILL[color]}
                />
              ))}
              {labeled.has(index) && (
                <text
                  x={index === days.length - 1 ? x + bar / 2 : x}
                  y={stackTop - (day.date === today ? 18 : 5)}
                  textAnchor={index === days.length - 1 ? 'end' : 'middle'}
                  className="fill-ink font-mono text-xs"
                >
                  {format(totalOf(day, measure), measure)}
                  {day.date === today && (
                    <tspan x={index === days.length - 1 ? x + bar / 2 : x} dy={13} className="fill-muted font-sans">
                      en cours
                    </tspan>
                  )}
                </text>
              )}
              {shownDay(index) && (
                <text x={x} y={top + plot + 14} textAnchor="middle" className="fill-muted font-mono text-xs">
                  {Number(day.date.slice(8))}
                </text>
              )}
            </g>
          );
        })}
        {!compact &&
          monthStarts.map((index) => (
            <text key={index} x={xOf(index) - slot / 2} y={height - 4} className="fill-muted text-xs">
              {MONTH.format(new Date(`${days[index]?.date ?? ''}T12:00:00`))}
            </text>
          ))}
      </svg>
      <div className="absolute inset-0">
        {days.map((day, index) => (
          <button
            key={day.date}
            type="button"
            aria-label={describe(day, measure, today)}
            aria-describedby={active === index ? tooltip : undefined}
            className="absolute rounded-control focus-ring"
            style={{
              left: `${((xOf(index) - slot / 2) / width) * 100}%`,
              width: `${(slot / width) * 100}%`,
              top: `${(top / height) * 100}%`,
              height: `${(plot / height) * 100}%`,
            }}
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(index)}
            onBlur={() => setActive(null)}
            onClick={() => setActive(active === index ? null : index)}
          />
        ))}
      </div>
      {activeDay && active !== null && (
        <ChartTooltip day={activeDay} id={tooltip} left={(xOf(active) / width) * 100} today={today} />
      )}
    </div>
  );
}
