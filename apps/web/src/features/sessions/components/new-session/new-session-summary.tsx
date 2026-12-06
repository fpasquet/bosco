import { type OptionProject, sandboxDomains } from '../../lib/new-session';
import { SandboxSummary } from './sandbox-summary';
import { WorkstationSummary } from './workstation-summary';

export interface NewSessionSummaryProps {
  branch: string;
  /** Branche ou worktree choisi pour le projet principal ; null : sa branche active */
  checkout: null | string;
  chosen: OptionProject[];
  general: string[];
  sandboxed: boolean;
}

/** Récapitulatif de droite : où la session tourne, ce que voit l'agent et comment elle se poursuit. */
export function NewSessionSummary({ branch, checkout, chosen, general, sandboxed }: NewSessionSummaryProps) {
  const names = chosen.map(({ name }) => name);
  return (
    <aside className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4 text-sm shadow-card">
      <h2 className="font-semibold">Récapitulatif</h2>
      <p className="text-xs font-semibold text-muted">Où elle tourne</p>
      {sandboxed && names.length > 0 ? (
        <SandboxSummary
          names={names}
          branch={branch.trim() || 'sa propre branche'}
          domains={sandboxDomains(general, chosen).length}
        />
      ) : (
        <WorkstationSummary checkout={checkout} principal={names[0] ?? ''} others={names.slice(1)} />
      )}
    </aside>
  );
}
