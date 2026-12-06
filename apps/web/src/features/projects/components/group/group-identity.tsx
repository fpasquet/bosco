'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useId } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/shared/ui/button';
import type { GroupSettingsProps } from './group-settings';

const identitySchema = z.object({
  name: z.string().refine((value) => value.trim().length > 0, 'Donne un nom au groupe.'),
  description: z.string(),
});

/** Nom et description du groupe ; un nom déjà pris s'affiche sous son champ. */
export function GroupIdentity({
  busy,
  group,
  onRename,
  serverError,
}: Pick<GroupSettingsProps, 'busy' | 'group' | 'onRename' | 'serverError'>) {
  const errorId = useId();
  const { formState, handleSubmit, register, setError } = useForm({
    resolver: zodResolver(identitySchema),
    defaultValues: { name: group.name, description: group.description ?? '' },
  });
  useEffect(() => {
    if (serverError) setError('name', { type: 'server', message: serverError });
  }, [serverError, setError]);
  const error = formState.errors.name?.message;
  return (
    <form
      noValidate
      className="flex flex-col gap-3"
      onSubmit={(event) =>
        void handleSubmit(({ description, name }) =>
          onRename({ name: name.trim(), description: description.trim() || null }),
        )(event)
      }
    >
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium">Nom</span>
        <input
          className="input w-full"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...register('name')}
        />
        {error && (
          <span id={errorId} className="text-xs text-danger">
            {error}
          </span>
        )}
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium">Description</span>
        <input className="input w-full" {...register('description')} />
      </label>
      <Button type="submit" size="sm" className="w-fit" disabled={busy || !formState.isDirty}>
        Enregistrer
      </Button>
    </form>
  );
}
