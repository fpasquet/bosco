import type { ReactNode } from 'react';

/** Une limite d'un bac à sable : son nom, puis sa valeur. */
export function ResourceValue({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-2.5">
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
