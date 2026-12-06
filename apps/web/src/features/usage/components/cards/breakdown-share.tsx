import type { UsageShareDto } from '@bosco/domain';
import { formatPercent, formatUsd } from '../../lib/format';
import { ShareName } from './share-name';

export interface ShareProps {
  label: string;
  /** Mention en retrait après le nom (« hors projet ») */
  note?: string;
  onClick?: () => void;
  share: UsageShareDto;
}

/** Une ligne de la répartition : son nom, sa part, son coût estimé et une barre proportionnelle. */
export function BreakdownShare({ label, note, onClick, share }: ShareProps) {
  const amount = share.usd === null ? 'non chiffré' : formatUsd(share.usd);
  return (
    <li className="flex flex-col gap-1">
      <p className="flex items-baseline gap-2 text-sm">
        <ShareName label={label} note={note} onClick={onClick} />
        <span className="ml-auto font-mono text-xs text-muted tabular-nums">{formatPercent(share.share)}</span>
        <span className="w-20 text-right font-mono text-xs tabular-nums">{amount}</span>
      </p>
      {/* Une grandeur, pas une identité : une seule couleur pour toutes les barres */}
      <span aria-hidden className="h-1.5 rounded-full bg-surface-alt">
        <span className="block h-full rounded-full bg-primary" style={{ width: `${Math.min(100, share.share)}%` }} />
      </span>
    </li>
  );
}
