import type { OptionProject } from '../../lib/new-session';

export interface SandboxFieldsProps {
  branch: string;
  chosen: OptionProject[];
  onBranch: (branch: string) => void;
}

/** Branche d'une session en bac à sable : la même dans chaque projet, créée d'où part sa copie. */
export function SandboxFields({ branch, chosen, onBranch }: SandboxFieldsProps) {
  const several = chosen.length > 1;
  return (
    <label className="flex min-w-0 flex-col gap-1.5 sm:max-w-xl">
      <span className="text-sm font-medium">Branche de la session</span>
      <input
        className="input w-full font-mono"
        placeholder="bosco/s-… d’après le premier message"
        value={branch}
        onChange={(event) => onBranch(event.target.value)}
      />
      <span className="text-xs text-muted">
        {several
          ? `Créée dans chacun des ${chosen.length} projets ; un nom déjà pris dans l’un d’eux est refusé. Chaque copie prend sa branche telle qu’enregistrée.`
          : 'Créée dans la copie, d’où elle part ; « Récupérer la branche » la ramène dans le projet.'}
      </span>
    </label>
  );
}
