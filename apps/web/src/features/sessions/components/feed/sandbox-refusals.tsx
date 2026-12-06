import type { SandboxRefusalsDto } from '@bosco/domain';
import { groupRefusals } from '../../lib/refusals';
import { SandboxRefusal } from './sandbox-refusal';

export interface SandboxRefusalsProps extends SandboxRefusalsDto {
  /** Projet de la session, dont les domaines propres peuvent recevoir le domaine refusé ; null hors projet */
  project: null | { id: number; name: string };
}

/**
 * Sorties réseau refusées d'un bac à sable qu'aucun tour du fil ne porte (fil encore en lecture) : à la fin du fil.
 * « Ajouter à la liste » ouvre, sur le poste, les domaines du projet de la session ou la liste générale, le domaine
 * déjà rempli.
 */
export function SandboxRefusals({ project, refusals }: SandboxRefusalsProps) {
  if (refusals.length === 0) return null;
  return (
    <ul aria-label="Sorties réseau refusées" className="mt-3 flex flex-col gap-2">
      {groupRefusals(refusals).map((line) => (
        <li key={line.host}>
          <SandboxRefusal {...line} project={project} />
        </li>
      ))}
    </ul>
  );
}
