'use client';
import { APP_NAME, type GroupDto } from '@bosco/domain';
import { GroupConfirmDialog, TouchedProjects } from '../actions';

type Member = GroupDto['projects'][number];

/** Changement qui attend sa confirmation : il touche les prochains agents des projets comptés, ou supprime le groupe. */
export type PendingGroupChange =
  | { kind: 'delete' }
  | { kind: 'instructions'; text: string }
  | { kind: 'projects'; projects: Member[]; touched: string[] };

export interface GroupChangeDialogProps {
  busy: boolean;
  group: GroupDto;
  onCancel: () => void;
  onConfirm: () => void;
  pending: PendingGroupChange;
}

/** Confirmation d'un changement de la page d'un groupe : ses instructions, ses projets ou sa suppression. */
export function GroupChangeDialog({ busy, group, onCancel, onConfirm, pending }: GroupChangeDialogProps) {
  const common = { open: true, busy, onCancel, onConfirm };
  if (pending.kind === 'delete')
    return (
      <GroupConfirmDialog
        {...common}
        title={`Supprimer le groupe ${group.name} ?`}
        confirmLabel="Supprimer le groupe"
        destructive
      >
        <p>Aucun projet n’est retiré : ils restent dans {APP_NAME}, avec leurs sessions et leurs décisions.</p>
      </GroupConfirmDialog>
    );
  if (pending.kind === 'instructions')
    return (
      <GroupConfirmDialog {...common} title="Enregistrer les instructions ?" confirmLabel="Enregistrer">
        <TouchedProjects
          intro="Elles seront transmises aux prochains agents de"
          projects={group.projects.map(({ name }) => name)}
        />
      </GroupConfirmDialog>
    );
  return (
    <GroupConfirmDialog {...common} title={`Changer les projets de ${group.name} ?`} confirmLabel="Enregistrer">
      <TouchedProjects
        intro="Les instructions du groupe changent pour les prochains agents de"
        projects={pending.touched}
      />
    </GroupConfirmDialog>
  );
}
