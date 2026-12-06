import type { ReactNode } from 'react';

export interface ContextCardProps {
  action?: ReactNode;
  children: ReactNode;
  id: string;
  title: string;
}

/** Carte du contexte d'un projet : un titre, une action à droite, puis son contenu. */
export function ContextCard({ action, children, id, title }: ContextCardProps) {
  return (
    <section aria-labelledby={id} className="rounded-card border border-line bg-surface shadow-card">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <h2 id={id} className="text-xs font-semibold text-muted">
          {title}
        </h2>
        {action && <div className="ml-auto">{action}</div>}
      </div>
      {children}
    </section>
  );
}
