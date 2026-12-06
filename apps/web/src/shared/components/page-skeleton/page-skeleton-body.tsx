import { Skeleton } from '@/shared/ui/skeleton';
import type { PageSkeletonProps } from './page-skeleton';
import { PageSkeletonRows } from './page-skeleton-rows';

const CARD = 'flex flex-col gap-3 rounded-card border border-line bg-surface p-4 shadow-card';

/** Corps de l'écran en chargement, dans la forme demandée. */
export function PageSkeletonBody({ indicators, rows, variant }: Required<PageSkeletonProps>) {
  switch (variant) {
    case 'list':
      return (
        <>
          {indicators && (
            <div className="hidden grid-cols-5 gap-4 rounded-card border border-line bg-surface px-4 py-3 shadow-card md:grid">
              {Array.from({ length: 5 }, (_, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-6 w-10" />
                </div>
              ))}
            </div>
          )}
          <Skeleton className="h-4 w-40" />
          <div className={CARD}>
            <PageSkeletonRows count={rows} />
          </div>
        </>
      );
    case 'detail':
      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className={`${CARD} md:col-span-2`}>
            <Skeleton className="h-4 w-1/3" />
            {Array.from({ length: rows }, (_, index) => (
              <Skeleton key={index} className={index % 3 === 2 ? 'h-16 w-full' : 'h-4 w-5/6'} />
            ))}
          </div>
          <div className="hidden flex-col gap-4 md:flex">
            {[4, 3].map((lines, index) => (
              <div key={index} className={CARD}>
                <Skeleton className="h-3 w-16" />
                {Array.from({ length: lines }, (_, line) => (
                  <Skeleton key={line} className="h-4 w-full" />
                ))}
              </div>
            ))}
          </div>
        </div>
      );
    case 'cards':
      return (
        <>
          {[rows, 3].map((lines, index) => (
            <div key={index} className={CARD}>
              <Skeleton className="h-4 w-48" />
              <PageSkeletonRows count={lines} />
            </div>
          ))}
        </>
      );
    case 'form':
      return (
        <div className={`${CARD} max-w-2xl`}>
          {Array.from({ length: rows }, (_, index) => (
            <div key={index} className="flex flex-col gap-1.5">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-control w-full" />
            </div>
          ))}
          <Skeleton className="h-control w-32 self-end" />
        </div>
      );
  }
}
