import type { ReactNode } from 'react';

/** Puce d'un filtre de l'historique : son libellé et sa liste de choix. */
export function FilterChip({
  children,
  label,
  onChange,
  value,
}: {
  children: ReactNode;
  label: string;
  onChange: (value: string) => void;
  value: string;
}) {
  return (
    <label className="flex items-center gap-1.5 rounded-control border border-line bg-surface pl-3 text-xs text-muted">
      {label}
      <select
        aria-label={`Filtrer par ${label.toLocaleLowerCase('fr')}`}
        className="select select-ghost font-medium text-ink select-sm"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {children}
      </select>
    </label>
  );
}
