import { BellRing } from 'lucide-react';

export interface DesktopNotificationPreviewProps {
  excerpt: string;
  /** Type de la notification (« Question ») */
  kind: string;
  title: string;
  /** Couleur du type (« text-warning ») */
  tone: string;
}

/** Aperçu d'une notification du bureau : l'icône de Bosco, le type, la session et un extrait. */
export function DesktopNotificationPreview({ excerpt, kind, title, tone }: DesktopNotificationPreviewProps) {
  return (
    <div className="flex gap-3 rounded-card border border-line bg-surface p-3 shadow-overlay">
      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-control bg-primary text-on-primary">
        <BellRing className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline gap-2 text-xs text-muted">
          <span className="font-medium text-ink">Bosco</span>· maintenant
          <span className={`ml-auto font-semibold ${tone}`}>{kind}</span>
        </p>
        <p className="mt-0.5 truncate font-semibold">{title}</p>
        <p className="mt-0.5 line-clamp-2 text-xs text-muted">{excerpt}</p>
      </div>
    </div>
  );
}
