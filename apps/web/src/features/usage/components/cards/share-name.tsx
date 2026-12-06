import type { ShareProps } from './breakdown-share';

/** Nom d'une part : un projet qui filtre la page au clic, un dossier hors projet avec sa mention, sinon un libellé. */
export function ShareName({ label, note, onClick }: Omit<ShareProps, 'share'>) {
  if (note)
    return (
      <span className="flex min-w-0 items-baseline gap-1.5">
        <span className="truncate font-mono text-xs">{label}</span>
        <span className="text-xs whitespace-nowrap text-muted">{note}</span>
      </span>
    );
  if (onClick)
    return (
      <button type="button" className="link truncate text-left link-hover" onClick={onClick}>
        {label}
        <span className="sr-only"> : filtrer la page sur ce projet</span>
      </button>
    );
  return <span className="truncate">{label}</span>;
}
