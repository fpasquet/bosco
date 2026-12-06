import type { ReactNode } from 'react';

/** Liste déroulante compacte d'un filtre, nommée par son libellé. */
export function FilterSelect({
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
    <label className="flex shrink-0 items-center">
      <select
        aria-label={label}
        className="select h-control select-sm"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {children}
      </select>
    </label>
  );
}
