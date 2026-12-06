import { Skeleton } from '@/shared/ui/skeleton';

/** Lignes d'une liste en chargement : un état, un titre et sa ligne de détail, puis une heure sur le poste. */
export function PageSkeletonRows({ count }: { count: number }) {
  const rows = Array.from({ length: count }, (_, index) => (
    <div key={index} className="flex items-center gap-3">
      <Skeleton className="h-6 w-20 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
      <Skeleton className="hidden h-4 w-12 shrink-0 md:block" />
    </div>
  ));
  return <>{rows}</>;
}
