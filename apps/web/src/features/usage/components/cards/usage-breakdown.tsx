'use client';
import type { UsageShareDto } from '@bosco/domain';
import { modelName } from '@/shared/lib/session-settings';
import { BreakdownColumn } from './breakdown-column';
import { BreakdownShare } from './breakdown-share';
import { ProjectShares } from './project-shares';

export interface UsageBreakdownProps {
  byModel: UsageShareDto[];
  /** Les sessions elles-mêmes et leurs sous-agents */
  byOrigin: UsageShareDto[];
  byProfile: UsageShareDto[];
  byProject: UsageShareDto[];
  /** Dossier personnel, pour écrire les dossiers hors projet comme dans le terminal */
  home: string;
  /** Un clic sur un projet filtre toute la page sur lui */
  onProject: (id: number) => void;
}

/**
 * Répartition du coût estimé : par projet, par modèle, par profil, et entre les sessions et leurs sous-agents, les
 * plus gros d'abord. Tous les projets sont listés, avec chaque dossier hors projet ; ailleurs, les petits sont
 * regroupés en « autres ». Une session à plusieurs projets compte pour chacun : la somme des projets peut dépasser le
 * total. Un modèle sans tarif connu s'affiche « non chiffré ».
 */
export function UsageBreakdown({ byModel, byOrigin, byProfile, byProject, home, onProject }: UsageBreakdownProps) {
  return (
    <section aria-labelledby="usage-breakdown" className="flex flex-col gap-2">
      <h2 id="usage-breakdown" className="text-sm font-semibold">
        Répartition
      </h2>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <ProjectShares home={home} shares={byProject} onProject={onProject} />
        <BreakdownColumn title="Par modèle">
          {byModel.map((share) => (
            <BreakdownShare
              key={share.key}
              share={share}
              label={share.key === 'others' ? share.label : modelName(share.label)}
            />
          ))}
        </BreakdownColumn>
        <BreakdownColumn title="Par profil">
          {byProfile.map((share) => (
            <BreakdownShare key={share.key} share={share} label={share.label} />
          ))}
        </BreakdownColumn>
        <BreakdownColumn title="Sessions et sous-agents">
          {byOrigin.map((share) => (
            <BreakdownShare key={share.key} share={share} label={share.label} />
          ))}
        </BreakdownColumn>
      </div>
    </section>
  );
}
