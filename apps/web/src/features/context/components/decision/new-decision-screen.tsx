'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Breadcrumbs } from '@/shared/ui/breadcrumbs';
import { ContextRefused, decisionQuery, projectsQuery, writeDecision } from '../../api/context';
import { DecisionForm, type DecisionFormValues } from '../decision-form';
import { placeOf } from './place-of';

/** Nouvelle décision d'un projet, sous l'onglet Contexte de sa page ; elle peut en remplacer une autre. */
export function NewDecisionScreen({ projectId, replaces }: { projectId: number; replaces: null | number }) {
  const router = useRouter();
  const client = useQueryClient();
  const place = placeOf(projectId);
  const { data: replaced } = useQuery({ ...decisionQuery(replaces ?? 0), enabled: replaces !== null });
  // Une décision se porte sur n'importe quel projet connu, même sans décision encore
  const { data: known } = useQuery(projectsQuery);
  const project = known?.find(({ id }) => id === projectId)?.name ?? '';
  const retarget = (name: string) => {
    const target = known?.find((candidate) => candidate.name === name);
    if (!target) return;
    const query = replaces === null ? '' : `?replaces=${replaces}`;
    router.replace(`${placeOf(target.id).decisions}/new${query}`);
  };
  const [error, setError] = useState<null | string>(null);
  const write = useMutation({
    mutationFn: ({ accept, text }: DecisionFormValues) =>
      writeDecision({ target: { kind: 'project', name: project }, text, accept, replaces }),
    onSuccess: async () => {
      await client.invalidateQueries();
      router.push(place.context);
    },
    onError: (failure) =>
      setError(failure instanceof ContextRefused ? failure.message : 'La décision n’a pas pu être enregistrée.'),
  });
  return (
    <div className="flex flex-col gap-4 p-4 md:px-8 md:pt-6">
      <div>
        <Breadcrumbs
          items={[
            { href: '/projects', label: 'Projets' },
            { href: place.context, label: project || 'Projet' },
            { label: replaces ? `Remplacer DEC-${replaces}` : 'Nouvelle décision' },
          ]}
        />
        <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight">
          {replaces ? `Remplacer DEC-${replaces}` : 'Nouvelle décision'}
        </h1>
      </div>
      <p className="text-muted md:hidden">Une décision s’écrit depuis le poste.</p>
      <div className="hidden max-w-3xl md:block">
        {(replaces === null || replaced) && project && (
          <DecisionForm
            mode="new"
            initial={replaced?.decision.versions.at(-1) ?? null}
            targetLabel={project}
            targetChoices={known?.map(({ name }) => name)}
            onTargetChange={retarget}
            busy={write.isPending}
            serverError={null}
            onCancel={() => router.back()}
            onSubmit={(values) => write.mutate(values)}
          />
        )}
        {error && <p className="mt-2 text-danger">{error}</p>}
      </div>
    </div>
  );
}
