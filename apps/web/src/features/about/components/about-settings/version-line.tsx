import type { ReactNode } from 'react';

/** Une ligne de la carte « Version » : le nom à gauche, la valeur à droite. */
export function VersionLine({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  );
}
