'use client';
import { useEffect, useId } from 'react';
import { useForm } from 'react-hook-form';
import type { ProjectDetailDto } from '@bosco/domain';
import { Button } from '@/shared/ui/button';

/** Branche que copie un bac à sable du projet ; vide, la branche courante du dossier. */
export function StartBranch({
  busy,
  error,
  onSave,
  project,
}: {
  busy: boolean;
  error: null | string;
  onSave: (branch: null | string) => void;
  project: ProjectDetailDto;
}) {
  const errorId = useId();
  const { formState, handleSubmit, register, reset, setError } = useForm({
    defaultValues: { startBranch: project.startBranch ?? '' },
  });
  useEffect(() => reset({ startBranch: project.startBranch ?? '' }), [project.startBranch, reset]);
  useEffect(() => {
    if (error) setError('startBranch', { type: 'server', message: error });
  }, [error, setError]);
  const message = formState.errors.startBranch?.message;
  return (
    <form
      noValidate
      className="flex flex-wrap items-start gap-2"
      onSubmit={(event) => void handleSubmit(({ startBranch }) => onSave(startBranch.trim() || null))(event)}
    >
      <label className="flex min-w-0 flex-col gap-1.5">
        <span className="font-medium">Branche de départ du bac à sable</span>
        <input
          className="input w-64 font-mono"
          placeholder={project.branch ?? 'branche courante'}
          aria-invalid={message ? true : undefined}
          aria-describedby={message ? errorId : undefined}
          disabled={!project.git}
          {...register('startBranch')}
        />
        {message ? (
          <span id={errorId} className="text-xs text-danger">
            {message}
          </span>
        ) : (
          <span className="text-xs text-muted">Vide : la branche courante du dossier.</span>
        )}
      </label>
      <Button type="submit" size="sm" variant="outline" className="mt-7" disabled={busy || !formState.isDirty}>
        Enregistrer
      </Button>
    </form>
  );
}
