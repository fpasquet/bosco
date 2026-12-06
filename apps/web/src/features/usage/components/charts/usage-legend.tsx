import { cn } from '@/lib/cn';
import { SERIES } from '../../lib/chart';
import { SWATCH } from './series-classes';

/** Légende, toujours affichée : la couleur de chaque série et son nom, en couleur de texte. */
export function UsageLegend() {
  return (
    <ul aria-label="Légende" className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
      {SERIES.map(({ color, key, label }) => (
        <li key={key} className="flex items-center gap-1.5">
          <span aria-hidden className={cn('size-2.5 rounded-sm', SWATCH[color])} />
          {label}
        </li>
      ))}
    </ul>
  );
}
