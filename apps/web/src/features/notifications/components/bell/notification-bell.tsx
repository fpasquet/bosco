import { Bell } from 'lucide-react';

export interface NotificationBellProps {
  onClick: () => void;
  /** Nombre de notifications non lues */
  unread: number;
}

/** Cloche des notifications : le nombre de non lues, « 9+ » au-delà de neuf. */
export function NotificationBell({ onClick, unread }: NotificationBellProps) {
  // Le nom du bouton reprend le texte de la pastille : un nombre différent ne serait pas celui qu'on voit
  const count = unread > 9 ? '9+' : String(unread);
  return (
    <button
      type="button"
      aria-label={unread > 0 ? `Notifications : ${count} non lues` : 'Notifications'}
      className="relative grid size-8 place-items-center rounded-control text-nav-muted hover:bg-nav-active hover:text-nav-ink"
      onClick={onClick}
    >
      <Bell aria-hidden className="size-4" />
      {unread > 0 && (
        <span
          aria-hidden
          className="absolute -top-0.5 -right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-xs leading-none font-semibold text-on-primary"
        >
          {count}
        </span>
      )}
    </button>
  );
}
