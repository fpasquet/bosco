import type { ReactNode } from 'react';

/** Carte titrée des réglages du bac à sable ; sans identifiant donné, il se tire du titre. */
export function IsolationCard({ children, id, title }: { children: ReactNode; id?: string; title: string }) {
  const labelId = id ?? `isolation-${title.toLowerCase().replaceAll(/[^a-z]+/g, '-')}`;
  return (
    <section aria-labelledby={labelId} className="rounded-card border border-line bg-surface shadow-card">
      <h2 id={labelId} className="border-b border-line px-4 py-2.5 text-xs font-semibold text-muted">
        {title}
      </h2>
      {children}
    </section>
  );
}
