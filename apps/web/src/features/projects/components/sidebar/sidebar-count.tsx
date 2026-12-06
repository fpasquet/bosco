import type { SidebarActivity } from './sidebar-places';

/** Compteur d'une ligne : ses sessions ouvertes, précédées d'un point quand certaines t'attendent. */
export function SidebarCount({ count, waiting }: SidebarActivity) {
  if (count === 0) return null;
  return (
    <span className="ml-auto flex items-center gap-1.5 pl-1 font-mono text-xs">
      {waiting > 0 && (
        <>
          <span aria-hidden className="size-1.5 rounded-full bg-warning" />
          <span className="sr-only">{waiting > 1 ? `${waiting} t’attendent, ` : '1 t’attend, '}</span>
        </>
      )}
      {count}
    </span>
  );
}
