'use client';
import { useForm } from 'react-hook-form';
import type { GroupDto } from '@bosco/domain';
import { Button } from '@/shared/ui/button';

type Member = GroupDto['projects'][number];

/** Ajout d'un projet connu au groupe, à la suite des autres. */
export function GroupAddProject({
  busy,
  candidates,
  onAdd,
}: {
  busy: boolean;
  candidates: Member[];
  onAdd: (project: Member) => void;
}) {
  const { handleSubmit, register, reset } = useForm({ defaultValues: { project: '' } });
  return (
    <form
      className="flex flex-wrap items-center gap-2"
      onSubmit={(event) =>
        void handleSubmit(({ project }) => {
          const found = candidates.find(({ id }) => String(id) === project);
          if (found) onAdd(found);
          reset();
        })(event)
      }
    >
      <select aria-label="Projet à ajouter" className="select w-56 select-sm" {...register('project')}>
        <option value="">Choisir un projet connu</option>
        {candidates.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
      <Button type="submit" size="sm" variant="outline" disabled={busy || candidates.length === 0}>
        Ajouter des projets
      </Button>
    </form>
  );
}
