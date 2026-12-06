import type { SessionDto } from '@bosco/domain';
import type { ProjectGroup } from '../../lib/overview';
import { GroupHeading } from './group-heading';
import { PendingRow } from './pending-row';
import { SessionsMobileList } from './sessions-mobile-list';
import { SessionsTableRow } from './sessions-table-row';

export interface SessionsTableProps {
  /** Bosco injoignable : les données sont figées, « Vu à » remplace les durées */
  frozen?: boolean;
  groups: ProjectGroup[];
  /** Un intertitre par groupe de lignes ; par défaut, sans colonne « Dossier » ni « Projet » */
  headings?: boolean;
  /** Marque du profil (« perso ») d'une session lancée avec un autre dossier de configuration que celui par défaut */
  markOf: (session: SessionDto) => null | string;
  now: Date;
  /** Lignes animées à la suite des sessions arrivées, pendant le chargement */
  pendingRows?: number;
  /**
   * Page d'un projet : la colonne « Dossier » remplace les intertitres ; page d'un groupe : la colonne
   * « Projet », dont le nom ouvre la page du projet
   */
  column?: 'folder' | 'project';
}

/**
 * Tableau des sessions ouvertes, groupées par projet, d'un seul projet avec ses dossiers ou d'un groupe
 * avec leur projet.
 */
export function SessionsTable({
  column,
  frozen = false,
  groups,
  headings = !column,
  markOf,
  now,
  pendingRows = 0,
}: SessionsTableProps) {
  const columns = column ? 7 : 6;
  return (
    <>
      <div className="hidden overflow-hidden rounded-card border border-line bg-surface shadow-card md:block">
        <table className="table w-full table-fixed text-left whitespace-nowrap">
          <caption className="sr-only">Sessions ouvertes</caption>
          <thead className="text-xs text-muted">
            <tr className="h-9 border-b border-line">
              <th className="w-28 pl-4 font-medium">État</th>
              <th className="font-medium">Session</th>
              {column === 'folder' && <th className="w-40 font-medium">Dossier</th>}
              {column === 'project' && <th className="w-40 font-medium">Projet</th>}
              <th className="w-32 font-medium">Branche</th>
              <th className="w-52 font-medium">Dernière action</th>
              <th className="w-32 font-medium">Coût · tokens</th>
              <th className="w-20 pr-4 text-right font-medium">{frozen ? 'Vu à' : 'Activité'}</th>
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.name ?? ''}>
              {headings && (
                <tr className="h-8 border-b border-line bg-surface-alt text-xs text-muted">
                  <th colSpan={columns} scope="colgroup" className="pl-4 font-normal">
                    <GroupHeading group={group} pending={pendingRows > 0} />
                  </th>
                </tr>
              )}
              {group.sessions.map((session) => (
                <SessionsTableRow
                  key={session.id}
                  also={group.also?.[session.id] ?? null}
                  frozen={frozen}
                  label={group.labels?.[session.id] ?? null}
                  markOf={markOf}
                  now={now}
                  session={session}
                  column={column}
                />
              ))}
            </tbody>
          ))}
          {pendingRows > 0 && (
            <tbody>
              {Array.from({ length: pendingRows }, (_, index) => (
                <PendingRow key={index} columns={columns} />
              ))}
            </tbody>
          )}
        </table>
      </div>
      <SessionsMobileList groups={groups} headings={headings} now={now} pendingRows={pendingRows} column={column} />
    </>
  );
}
