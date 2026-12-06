import type { UsageShareDto } from '@bosco/domain';
import { displayPath } from '@/lib/format';
import { BreakdownShare } from './breakdown-share';

/** Part d'un projet, qui filtre la page au clic, ou d'un dossier hors projet, qui se lit seulement. */
export function ProjectShare({
  home,
  onProject,
  share,
}: {
  home: string;
  onProject: (id: number) => void;
  share: UsageShareDto;
}) {
  return share.folder ? (
    <BreakdownShare share={share} label={displayPath(share.folder, home)} note="hors projet" />
  ) : (
    <BreakdownShare
      share={share}
      label={share.label}
      onClick={typeof share.projectId === 'number' ? () => onProject(share.projectId as number) : undefined}
    />
  );
}
