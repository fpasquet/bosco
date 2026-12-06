'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type { DecisionDto, DecisionTextDto } from '@bosco/domain';
import { PageSkeleton } from '@/shared/components/page-skeleton';
import { abandonDecision, acceptDecision, decisionQuery, refuseDecision } from '../../api/context';
import { DecisionView } from './decision-view';
import { placeOf } from './place-of';

/** Une décision, tenue à jour après chaque action ; sa place est sous le contexte de son projet. */
export function DecisionScreen({ id, projectId }: { id: number; projectId: number }) {
  const router = useRouter();
  const client = useQueryClient();
  const { data } = useQuery(decisionQuery(id));
  const project = data?.decision.target.name ?? null;
  const place = placeOf(projectId);
  const done = async (decision: DecisionDto) => {
    await client.invalidateQueries();
    // Acceptée ou refusée : retour au contexte du projet, où le bandeau disparaît
    if (decision.state === 'accepted' || decision.state === 'refused') router.push(place.context);
  };
  const accept = useMutation({
    mutationFn: (edited: DecisionTextDto | null) => acceptDecision(id, edited),
    onSuccess: done,
  });
  const refuse = useMutation({ mutationFn: (reason: null | string) => refuseDecision(id, reason), onSuccess: done });
  const abandon = useMutation({ mutationFn: (reason: null | string) => abandonDecision(id, reason), onSuccess: done });
  if (!data) return <PageSkeleton variant="detail" rows={6} />;
  return (
    <div className="p-4 md:px-8 md:pt-6">
      <DecisionView
        detail={data}
        now={new Date()}
        targetLabel={project ?? ''}
        decisionsHref={place.decisions}
        busy={accept.isPending || refuse.isPending || abandon.isPending}
        onAccept={(edited) => accept.mutate(edited)}
        onRefuse={(reason) => refuse.mutate(reason)}
        onAbandon={(reason) => abandon.mutate(reason)}
      />
    </div>
  );
}
