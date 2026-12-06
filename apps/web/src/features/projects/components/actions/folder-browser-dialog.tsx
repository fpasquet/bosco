'use client';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import type { FolderListingDto } from '@bosco/domain';
import { addLabel, type ChosenFolder, toggleFolder } from '../../lib/selection';
import { FolderBrowser } from './folder-browser';

export interface FolderBrowserDialogProps {
  /** Groupe d'où la fenêtre est ouverte : il est choisi d'avance ; sinon « Aucun groupe » */
  group?: null | number;
  /** Groupes où ranger les nouveaux projets */
  groups: readonly { id: number; name: string }[];
  /** Dossier ouvert ; null pendant sa lecture */
  listing: FolderListingDto | null;
  /** Ajoute les dossiers cochés ; rejette avec le texte à montrer */
  onAdd: (paths: string[], group: null | number) => Promise<unknown>;
  onClose: () => void;
  onOpen: (path: string) => void;
  open: boolean;
}

/** Fenêtre « Ajouter des projets » : la sélection, le groupe choisi, l'envoi et son refus. */
export function FolderBrowserDialog({
  group = null,
  groups,
  listing,
  onAdd,
  onClose,
  onOpen,
  open,
}: FolderBrowserDialogProps) {
  const { control, reset, setValue } = useForm<{ chosen: ChosenFolder[]; group: null | number }>({
    defaultValues: { chosen: [], group },
  });
  const chosen = useWatch({ control, name: 'chosen' });
  const chosenGroup = useWatch({ control, name: 'group' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<null | string>(null);
  const close = () => {
    reset();
    setError(null);
    onClose();
  };
  const submit = () => {
    setBusy(true);
    onAdd(
      chosen.map(({ path }) => path),
      chosenGroup,
    ).then(
      () => {
        setBusy(false);
        close();
      },
      (failure: unknown) => {
        setBusy(false);
        setError(failure instanceof Error ? failure.message : `« ${addLabel(chosen.length)} » a échoué.`);
      },
    );
  };
  return (
    <FolderBrowser
      open={open}
      busy={busy}
      chosen={chosen}
      error={error}
      group={chosenGroup}
      groups={groups}
      onGroupChange={(next) => setValue('group', next)}
      listing={listing}
      onCancel={close}
      onOpen={onOpen}
      onToggle={(folder) => setValue('chosen', toggleFolder(chosen, folder))}
      onCheck={(folders) => setValue('chosen', [...chosen, ...folders])}
      onSubmit={submit}
    />
  );
}
