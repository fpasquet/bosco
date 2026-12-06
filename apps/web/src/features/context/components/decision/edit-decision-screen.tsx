'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { PageSkeleton } from '@/shared/components/page-skeleton';
import { Breadcrumbs } from '@/shared/ui/breadcrumbs';
import { ContextRefused, decisionQuery, editDecision } from '../../api/context';
import { DecisionForm, type DecisionFormValues } from '../decision-form';
import { placeOf } from './place-of';

/** Nouvelle version d'une décision acceptée, avec sa note obligatoire. */
export function EditDecisionScreen({ id, projectId }: { id: number; projectId: number }) {
  const router = useRouter();
  const client = useQueryClient();
  const place = placeOf(projectId);
  const { data } = useQuery(decisionQuery(id));
  const [error, setError] = useState<null | string>(null);
  const edit = useMutation({
    mutationFn: ({ note, text }: DecisionFormValues) => editDecision(id, text, note),
    onSuccess: async () => {
      await client.invalidateQueries();
      router.push(`${place.decisions}/${id}`);
    },
    onError: (failure) =>
      setError(failure instanceof ContextRefused ? failure.message : 'La version n’a pas pu être enregistrée.'),
  });
  if (!data) return <PageSkeleton variant="form" rows={3} />;
  return (
    <div className="flex flex-col gap-4 p-4 md:px-8 md:pt-6">
      <div>
        <Breadcrumbs
          items={[
            { href: '/projects', label: 'Projets' },
            { href: place.context, label: data.decision.target.name },
            { href: `${place.decisions}/${id}`, label: `DEC-${id}` },
            { label: 'Modifier' },
          ]}
        />
        <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight">Modifier DEC-{id}</h1>
      </div>
      <p className="text-muted md:hidden">Une décision se modifie depuis le poste.</p>
      <div className="hidden max-w-3xl md:block">
        <DecisionForm
          mode="edit"
          initial={data.decision.versions.at(-1)!}
          nextVersion={data.decision.versions.length + 1}
          targetLabel={data.decision.target.name}
          busy={edit.isPending}
          serverError={error}
          onCancel={() => router.back()}
          onSubmit={(values) => edit.mutate(values)}
        />
      </div>
    </div>
  );
}
