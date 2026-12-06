import type { ReactNode } from 'react';

/** Une colonne de la répartition : son titre, sa liste de parts et un pied facultatif. */
export function BreakdownColumn({
  children,
  footer,
  title,
}: {
  children: ReactNode;
  footer?: ReactNode;
  title: string;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-card border border-line bg-surface p-4 shadow-card">
      <h3 className="text-xs font-semibold text-muted">{title}</h3>
      <ul className="flex flex-col gap-3">{children}</ul>
      {footer}
    </div>
  );
}
