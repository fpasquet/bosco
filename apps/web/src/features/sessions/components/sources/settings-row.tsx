import type { ReactNode } from 'react';

export interface SettingsRowProps {
  /** Le contrôle du réglage, ou sa valeur en lecture seule */
  children: ReactNode;
  hint: string;
  label: string;
}

/** Une ligne des réglages : son libellé, son explication, puis son contrôle. */
export function SettingsRow({ children, hint, label }: SettingsRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="font-medium">{label}</p>
        <p className="text-xs text-muted">{hint}</p>
      </div>
      {children}
    </div>
  );
}
