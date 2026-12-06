'use client';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/ui/button';

export interface ReasonFormProps {
  /** Libellé du bouton qui envoie (« Refuser ») */
  action: string;
  label: string;
  onCancel: () => void;
  onSubmit: (reason: null | string) => void;
}

/** Motif facultatif d'un refus ou d'un abandon, noté dans l'historique de la décision. */
export function ReasonForm({ action, label, onCancel, onSubmit }: ReasonFormProps) {
  const { handleSubmit, register } = useForm({ defaultValues: { reason: '' } });
  return (
    <form
      className="flex flex-col gap-2 rounded-card border border-line bg-surface-alt p-3"
      onSubmit={(event) => void handleSubmit(({ reason }) => onSubmit(reason.trim() || null))(event)}
    >
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium">{label}</span>
        <textarea className="textarea w-full" rows={2} {...register('reason')} />
      </label>
      <div className="flex gap-2">
        <Button type="submit" size="sm" variant="destructive">
          {action}
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={onCancel}>
          Annuler
        </Button>
      </div>
    </form>
  );
}
