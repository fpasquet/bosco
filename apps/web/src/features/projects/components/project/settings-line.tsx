import type { ReactNode } from 'react';

/** Une ligne de lecture d'une carte des réglages : son libellé, puis sa valeur. */
export function SettingsLine({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <dt className="w-44 shrink-0 text-muted">{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}
