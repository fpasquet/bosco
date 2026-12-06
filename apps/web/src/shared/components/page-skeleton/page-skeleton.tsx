import { Skeleton } from '@/shared/ui/skeleton';
import { PageSkeletonBody } from './page-skeleton-body';

export interface PageSkeletonProps {
  /** Indicateurs en bandeau sous le titre (vue d'ensemble) */
  indicators?: boolean;
  /** Lignes d'une liste, ou champs d'un formulaire */
  rows?: number;
  /**
   * Forme de l'écran en chargement : une liste (sessions, tâches, projets), un détail avec sa colonne (session, tâche,
   * décision), des cartes de réglages (sources, réglages, intégrations), ou un formulaire.
   */
  variant: 'cards' | 'detail' | 'form' | 'list';
}

/**
 * Écran en chargement : des blocs animés à la place du contenu, dans la forme de l'écran, plutôt qu'une page vide
 * (le chargement ordinaire n'affiche que ces blocs). Les lecteurs d'écran entendent « Chargement ».
 */
export function PageSkeleton({ indicators = false, rows = 4, variant }: PageSkeletonProps) {
  return (
    <div role="status" aria-busy className="flex flex-col gap-4 p-4 md:px-8 md:pt-6">
      <span className="sr-only">Chargement…</span>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-7 w-64 max-w-full" />
      </div>
      <PageSkeletonBody indicators={indicators} rows={rows} variant={variant} />
    </div>
  );
}
