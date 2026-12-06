import { Copy } from 'lucide-react';

export interface CommandLineProps {
  /** Ce qui est copié, pour le bouton et le message (« la commande ») */
  label: string;
  onCopy: (text: string, label: string) => void;
  text: string;
}

/** Une commande à copier : sur le téléphone, affichée sans bouton (la copie se fait sur le poste). */
export function CommandLine({ label, onCopy, text }: CommandLineProps) {
  return (
    <div className="flex items-start gap-2 rounded-control bg-surface-alt py-1 pr-1 pl-3">
      <code className="min-w-0 flex-1 py-1.5 font-mono text-xs break-all">{text}</code>
      <button
        type="button"
        aria-label={`Copier ${label}`}
        className="btn btn-square btn-ghost btn-sm max-md:hidden"
        onClick={() => onCopy(text, `${label} copiée`)}
      >
        <Copy aria-hidden className="size-3.5" />
      </button>
    </div>
  );
}
