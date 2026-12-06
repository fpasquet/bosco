'use client';
import { Eye, Plus } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type { ArchitectureDto, ContextDto } from '@bosco/domain';
import { Button } from '@/shared/ui/button';
import { titleOf } from '../../lib/decisions';
import { ArchitectureForm } from './architecture-form';
import { ContextCard } from './context-card';
import { DecisionRow } from './decision-row';
import { GroupInstructions } from './group-instructions';

export interface ContextOverviewProps {
  busy: boolean;
  context: ContextDto;
  /** Adresse des décisions du projet, sous l'onglet Contexte de sa page (« /projects/2/context/decisions ») */
  decisionsHref: string;
  onPreview: () => void;
  onSaveArchitecture: (architecture: ArchitectureDto) => void;
}

const groupsLabel = (count: number) => (count > 1 ? `${count} groupes` : `${count} groupe`);

/**
 * Contexte d'un projet : tout ce que reçoit un agent au lancement, instructions de « Tous les projets » et de ses
 * groupes, décisions acceptées du projet, qui l'emportent, et place dans l'architecture. Les décisions proposées par un
 * agent attendent ta validation.
 */
export function ContextOverview({ busy, context, decisionsHref, onPreview, onSaveArchitecture }: ContextOverviewProps) {
  const [editing, setEditing] = useState(false);
  const { architecture, project } = context;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button asChild size="sm" className="hidden md:inline-flex">
          <Link href={`${decisionsHref}/new`}>
            <Plus aria-hidden className="size-4" />
            Nouvelle décision
          </Link>
        </Button>
        <Button size="sm" variant="outline" onClick={onPreview}>
          <Eye aria-hidden className="size-4" />
          Aperçu du texte transmis
        </Button>
      </div>
      {context.proposed.length > 0 && (
        <section
          aria-labelledby="context-proposed"
          className="flex flex-col gap-2 rounded-card border border-warning bg-warning-soft px-4 py-3"
        >
          <h2 id="context-proposed" className="font-semibold text-warning">
            {context.proposed.length > 1
              ? `${context.proposed.length} décisions proposées par un agent attendent ta validation`
              : '1 décision proposée par un agent attend ta validation'}
          </h2>
          <ul className="flex flex-col gap-1.5">
            {context.proposed.map((decision) => (
              <li key={decision.id} className="flex flex-wrap items-center gap-3">
                <span className="min-w-0 flex-1">
                  <span className="font-mono text-xs">DEC-{decision.id}</span> · {titleOf(decision)}
                </span>
                <Button asChild size="xs" variant="outline">
                  <Link href={`${decisionsHref}/${decision.id}`} aria-label={`Examiner DEC-${decision.id}`}>
                    Examiner
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ContextCard id="context-decisions" title={`Décisions de ${project} · ${context.decisions.length} acceptées`}>
          {context.decisions.length === 0 ? (
            <p className="px-4 py-3 text-muted">
              {context.proposed.length === 0
                ? `Aucune décision pour ${project} : elles arrivent proposées par un agent, ou écrites ici.`
                : 'Aucune décision acceptée pour ce projet.'}
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {context.decisions.map((decision) => (
                <DecisionRow key={decision.id} decision={decision} href={decisionsHref} />
              ))}
            </ul>
          )}
        </ContextCard>
        <div className="flex flex-col gap-4">
          <ContextCard id="context-groups" title={`Instructions des groupes · ${groupsLabel(context.groups.length)}`}>
            <div className="flex flex-col divide-y divide-line">
              {context.groups.map((group) => (
                <GroupInstructions key={group.id} group={group} />
              ))}
            </div>
          </ContextCard>
          <ContextCard
            id="context-architecture"
            title="Place dans l’architecture"
            action={
              !editing && (
                <Button size="xs" variant="ghost" className="hidden md:inline-flex" onClick={() => setEditing(true)}>
                  Modifier
                </Button>
              )
            }
          >
            {editing ? (
              <ArchitectureForm
                architecture={architecture}
                busy={busy}
                onCancel={() => setEditing(false)}
                onSave={(next) => {
                  onSaveArchitecture(next);
                  setEditing(false);
                }}
              />
            ) : (
              <dl className="flex flex-col gap-1.5 px-4 py-3 text-sm">
                <div>
                  <dt className="text-xs text-muted">Appelle</dt>
                  <dd>{architecture.calls.join(', ') || '—'}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Appelée par</dt>
                  <dd>{architecture.calledBy.join(', ') || '—'}</dd>
                </div>
              </dl>
            )}
          </ContextCard>
        </div>
      </div>
      <p className="text-xs text-muted">
        {context.decisions.length} acceptées · {context.proposed.length} proposées · elles l’emportent sur les
        instructions des groupes
      </p>
      <p className="text-xs text-muted md:hidden">Une nouvelle décision se crée depuis le poste.</p>
    </div>
  );
}
