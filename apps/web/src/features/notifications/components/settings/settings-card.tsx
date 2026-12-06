import type { ReactNode } from 'react';

export interface SettingsCardProps {
  children: ReactNode;
  icon?: ReactNode;
  title: string;
}

/** Carte d'une famille de réglages : un titre, son icône, puis un réglage par ligne. */
export function SettingsCard({ children, icon, title }: SettingsCardProps) {
  return (
    <section aria-label={title} className="divide-y divide-line rounded-card border border-line bg-surface shadow-card">
      <h2 className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-muted">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}
