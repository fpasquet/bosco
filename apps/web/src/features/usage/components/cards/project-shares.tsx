'use client';
import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import type { UsageShareDto } from '@bosco/domain';
import { BreakdownColumn } from './breakdown-column';
import { ProjectShare } from './project-share';

/** Projets montrés d'emblée : les suivants se déplient, pour que la colonne reste lisible avec beaucoup de projets. */
const SHOWN_PROJECTS = 10;

/**
 * Chaque projet et chaque dossier hors projet, les plus gros d'abord : les dix premiers d'emblée, les autres sous
 * « Afficher les N autres ». Un projet filtre la page au clic ; un dossier hors projet se lit seulement.
 */
export function ProjectShares({
  home,
  onProject,
  shares,
}: {
  home: string;
  onProject: (id: number) => void;
  shares: UsageShareDto[];
}) {
  const [expanded, setExpanded] = useState(false);
  const moreId = useId();
  // Un seul projet de plus ne vaut pas un bouton
  const folded = shares.length > SHOWN_PROJECTS + 1 ? shares.length - SHOWN_PROJECTS : 0;
  return (
    <BreakdownColumn
      title="Par projet"
      footer={
        folded > 0 && (
          <button
            type="button"
            className="flex items-center gap-1 self-start text-xs text-muted link-hover"
            aria-expanded={expanded}
            aria-controls={moreId}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? 'Afficher moins' : `Afficher les ${folded} autres`}
            <ChevronDown aria-hidden className="size-3.5 transition-transform aria-expanded:rotate-180" />
          </button>
        )
      }
    >
      {(folded > 0 ? shares.slice(0, SHOWN_PROJECTS) : shares).map((share) => (
        <ProjectShare key={share.key} home={home} share={share} onProject={onProject} />
      ))}
      {folded > 0 && (
        <li id={moreId} hidden={!expanded}>
          <ul aria-label="Autres projets" className="flex flex-col gap-3">
            {shares.slice(SHOWN_PROJECTS).map((share) => (
              <ProjectShare key={share.key} home={home} share={share} onProject={onProject} />
            ))}
          </ul>
        </li>
      )}
    </BreakdownColumn>
  );
}
