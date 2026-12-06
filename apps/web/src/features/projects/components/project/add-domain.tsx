'use client';
import { useEffect, useId } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/ui/button';

/** Ajout d'un domaine propre au projet ; le champ se vide une fois le domaine dans la liste. */
export function AddDomain({
  busy,
  domains,
  draft,
  error,
  onAdd,
}: {
  busy: boolean;
  domains: string[];
  draft: null | string;
  error: null | string;
  onAdd: (domain: string) => void;
}) {
  const errorId = useId();
  // Un domaine déjà dans la liste ne se propose plus : le champ se vide une fois qu'il y est
  const initial = draft && !domains.includes(draft) ? draft : '';
  const { formState, handleSubmit, register, reset, setError, setFocus } = useForm({
    defaultValues: { domain: initial },
  });
  useEffect(() => {
    if (draft) setFocus('domain');
  }, [draft, setFocus]);
  useEffect(() => reset({ domain: initial }), [domains, initial, reset]);
  useEffect(() => {
    if (error) setError('domain', { type: 'server', message: error });
  }, [error, setError]);
  const message = formState.errors.domain?.message;
  return (
    <form
      noValidate
      className="flex flex-wrap items-start gap-2"
      onSubmit={(event) => void handleSubmit(({ domain }) => onAdd(domain.trim()))(event)}
    >
      <label className="flex min-w-0 flex-col gap-1.5">
        <span className="sr-only">Ajouter un domaine</span>
        <input
          className="input w-64 font-mono"
          placeholder="Ajouter un domaine"
          aria-invalid={message ? true : undefined}
          aria-describedby={message ? errorId : undefined}
          {...register('domain', { validate: (value) => value.trim() !== '' || 'Écris un nom de domaine.' })}
        />
        {message && (
          <span id={errorId} className="text-xs text-danger">
            {message}
          </span>
        )}
      </label>
      <Button type="submit" size="sm" variant="outline" className="mt-1" disabled={busy}>
        Ajouter<span className="sr-only"> le domaine</span>
      </Button>
    </form>
  );
}
