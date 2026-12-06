import { Box, Lock } from 'lucide-react';
import type { IsolationDto } from '@bosco/domain';
import { gigabytes } from '../../lib/isolation';
import { IsolationCard } from './isolation-card';
import { ResourceValue } from './resource-value';

export interface IsolationResourcesProps {
  isolation: IsolationDto;
}

/** Ce que voit l'agent : fichiers, secrets, réseau. */
const VISIBILITY = [
  {
    kind: 'Fichiers',
    granted: 'Sa copie du projet, son dossier personnel, ses conversations',
    denied: 'Tes autres projets, tes réglages, Bosco',
  },
  {
    kind: 'Secrets',
    granted: 'L’accès à l’abonnement Claude de la session',
    denied: 'Accès GitHub, .npmrc, tes connecteurs et accès, les réglages du poste',
  },
  { kind: 'Réseau', granted: 'Domaines autorisés', denied: 'Le reste d’Internet' },
] as const;

/**
 * Isolation du bac à sable, mode et ressources : un conteneur par session, ce que l'agent voit et les limites de
 * chaque bac à sable. Sur le téléphone, en lecture seule.
 */
export function IsolationResources({ isolation }: IsolationResourcesProps) {
  const { limits } = isolation;
  return (
    <div className="flex flex-col gap-4">
      <section className="flex items-start gap-3 rounded-card border border-line bg-surface p-4 shadow-card">
        <Box aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
        <div className="min-w-0">
          <h2 className="font-semibold">Un conteneur par session</h2>
          <p className="text-muted">
            Une session en bac à sable tourne dans son conteneur, sur sa copie du projet et sa branche. Le conteneur
            s’arrête après 30 minutes sans message ; la copie reste jusqu’à ce que tu récupères la branche.
          </p>
        </div>
      </section>
      <IsolationCard title="Ce que voit l’agent">
        <div className="hidden overflow-x-auto md:block">
          <table className="table">
            <thead className="text-ink">
              <tr>
                <th scope="col">
                  <span className="sr-only">Quoi</span>
                </th>
                <th scope="col">A accès</th>
                <th scope="col">N’a pas accès</th>
              </tr>
            </thead>
            <tbody>
              {VISIBILITY.map(({ denied, granted, kind }) => (
                <tr key={kind}>
                  <th scope="row" className="font-medium">
                    {kind}
                  </th>
                  <td>{granted}</td>
                  <td className="text-muted">{denied}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-2 px-4 py-3 md:hidden">
          <p>
            <b className="font-semibold">Accès :</b> {VISIBILITY.map(({ granted }) => granted.toLowerCase()).join(', ')}
            .
          </p>
          <p className="text-muted">
            <b className="font-semibold text-ink">Pas d’accès :</b>{' '}
            {VISIBILITY.map(({ denied }) => denied.toLowerCase()).join(', ')}.
          </p>
        </div>
      </IsolationCard>
      <IsolationCard title="Ressources de chaque bac à sable">
        <dl className="divide-y divide-line">
          <ResourceValue label="Mémoire" value={gigabytes(limits.memory)} />
          <ResourceValue label="Processeurs" value={limits.cpus} />
          <ResourceValue label="Processus" value={limits.processes} />
          <ResourceValue
            label="Utilisateur"
            value={
              <span className="flex items-center gap-1.5">
                <Lock aria-hidden className="size-3.5 text-muted" />
                sans droits d’administration
              </span>
            }
          />
        </dl>
      </IsolationCard>
      <p className="text-xs text-muted">
        Image : <span className="font-mono">{isolation.image}</span> (Claude Code, git, Node, Python, ripgrep).
      </p>
    </div>
  );
}
