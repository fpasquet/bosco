import type { ReactNode } from 'react';

export interface SettingsRowProps {
  children: ReactNode;
  hint: string;
  label: string;
}

/** Un réglage : son libellé, une explication, puis son contrôle à droite. */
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
