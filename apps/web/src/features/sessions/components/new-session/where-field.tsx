import { Box, Monitor } from 'lucide-react';

export interface WhereFieldProps {
  onChoose: (where: 'sandbox' | 'workstation') => void;
  unavailable: null | string;
  where: 'sandbox' | 'workstation';
}

/** « Où elle tourne » : sur le poste, ou dans un bac à sable, grisé avec sa raison. */
export function WhereField({ onChoose, unavailable, where }: WhereFieldProps) {
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="text-sm font-medium">Où elle tourne</legend>
      <div className="grid grid-cols-2 gap-2">
        <label className="flex cursor-pointer items-center gap-2 rounded-control border border-line bg-surface px-3 py-2">
          <input
            type="radio"
            name="where"
            className="radio radio-sm"
            checked={where === 'workstation'}
            onChange={() => onChoose('workstation')}
          />
          <Monitor aria-hidden className="size-4 text-muted" />
          Sur le poste
        </label>
        <label className="flex cursor-pointer items-center gap-2 rounded-control border border-line bg-surface px-3 py-2">
          <input
            type="radio"
            name="where"
            className="radio radio-sm"
            checked={where === 'sandbox'}
            disabled={Boolean(unavailable)}
            onChange={() => onChoose('sandbox')}
          />
          <Box aria-hidden className="size-4 text-muted" />
          Bac à sable
        </label>
      </div>
      {unavailable && <span className="text-xs text-muted">Bac à sable indisponible : {unavailable}.</span>}
    </fieldset>
  );
}
