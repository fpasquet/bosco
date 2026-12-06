'use client';
import { useForm } from 'react-hook-form';
import type { ArchitectureDto } from '@bosco/domain';
import { Button } from '@/shared/ui/button';

const split = (text: string) =>
  text
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

export interface ArchitectureFormProps {
  architecture: ArchitectureDto;
  busy: boolean;
  onCancel: () => void;
  onSave: (architecture: ArchitectureDto) => void;
}

/** Place du projet dans l'architecture : ce qu'il appelle et ce qui l'appelle, des noms séparés par des virgules. */
export function ArchitectureForm({ architecture, busy, onCancel, onSave }: ArchitectureFormProps) {
  const { handleSubmit, register } = useForm({
    defaultValues: { calls: architecture.calls.join(', '), calledBy: architecture.calledBy.join(', ') },
  });
  return (
    <form
      className="flex flex-col gap-3 px-4 py-3"
      onSubmit={(event) =>
        void handleSubmit(({ calledBy, calls }) => onSave({ calls: split(calls), calledBy: split(calledBy) }))(event)
      }
    >
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium">Appelle</span>
        <input
          className="input w-full input-sm"
          placeholder="Service de paiement, Stockage des grilles"
          {...register('calls')}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium">Appelée par</span>
        <input className="input w-full input-sm" placeholder="creneaux, site-clubs" {...register('calledBy')} />
      </label>
      <p className="text-xs text-muted">Des noms séparés par des virgules.</p>
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={busy}>
          Enregistrer
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={onCancel}>
          Annuler
        </Button>
      </div>
    </form>
  );
}
