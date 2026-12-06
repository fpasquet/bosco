'use client';
import { Archive, Info, SquareTerminal } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type { PilotMessageDto, PilotSettingsDto, SessionDto, SuggestionDto } from '@bosco/domain';
import { useFullAccess } from '../../hooks/use-full-access';
import { Composer, type ComposerValue, type ToolbarSettings } from '../composer';
import { FullAccessDialog } from '../composer';

/** Réglages d'une session qui n'a encore jamais été pilotée : Demander, modèle et effort du profil. */
export const DEFAULT_SETTINGS: PilotSettingsDto = { effort: null, model: null, permissionMode: 'ask' };

/** Peut-on écrire à la session depuis Bosco ? Pilotée, ou close ; jamais ouverte dans un terminal. */
export function writable(session: SessionDto): boolean {
  if (session.openInTerminal) return false;
  return session.pilot !== null || session.state === 'ended' || session.state === 'inactive';
}

export interface PilotPanelProps {
  /** Transcript effacé par Claude Code : la session se lit encore, mais ne se reprend plus */
  erased?: boolean;
  /** Envoie un message ; la promesse échoue s'il n'est pas parti, et il reste dans la zone de saisie */
  onSend: (message: PilotMessageDto) => Promise<void>;
  /** Garde les réglages d'une session pilotée ; la promesse échoue s'ils n'ont pas changé */
  onSettingsSave: (settings: PilotSettingsDto) => Promise<void>;
  /** Arrête le tour en cours */
  onStop: () => void;
  session: SessionDto;
  /** Suggestions de « @ » et « / » pour cette session */
  suggest: (kind: 'command' | 'file', query: string) => Promise<SuggestionDto[]>;
}

/**
 * Sous le fil d'une session : la zone de message d'une session pilotée ou close ; la bande
 * « Ouverte dans un terminal » sinon. Une session du worker se relit dans sa tâche : rien ici.
 */
export function PilotPanel({ erased = false, onSend, onSettingsSave, onStop, session, suggest }: PilotPanelProps) {
  const [settings, setSettings] = useState<PilotSettingsDto>(session.pilot?.settings ?? DEFAULT_SETTINGS);
  const fullAccess = useFullAccess();
  const inTerminal = !writable(session);
  // Claude Code a effacé son transcript : la session se lit encore, mais ne se reprend plus
  if (erased && !session.pilot?.running) {
    return (
      <p className="flex items-center gap-2 border-t border-line bg-surface-alt px-4 py-3 text-sm text-muted">
        <Archive aria-hidden className="size-4 shrink-0" />
        Effacée par Claude Code : elle ne se reprend plus.
      </p>
    );
  }
  if (inTerminal && !session.channel) {
    return (
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line bg-surface-alt px-4 py-3 text-sm text-muted">
        <SquareTerminal aria-hidden className="size-4 shrink-0" />
        Ouverte dans un terminal · réponds-y là-bas.
        <Link href={`/settings/sources?canal=${encodeURIComponent(session.sourceId)}`} className="link link-primary">
          Lancer tes sessions avec le canal de Bosco pour leur écrire d’ici
        </Link>
      </p>
    );
  }
  const asking = session.waiting?.kind === 'question';
  const closed = session.pilot === null && !inTerminal;
  const place = session.project
    ? [session.project.name, session.project.folder].filter(Boolean).join('/')
    : session.projectPath;
  const submit = (value: ComposerValue) => onSend({ ...value, settings });
  // Une session pilotée garde ses réglages tout de suite : le mode d'autorisations vaut aussi pour le tour en cours, et la
  // demande qui attend passe si le nouveau mode la couvre. Une session close les reçoit avec son prochain message
  const apply = (next: PilotSettingsDto) => {
    const previous = settings;
    setSettings(next);
    if (!session.pilot) return;
    onSettingsSave(next).catch(() => setSettings(previous));
  };
  // Sur le poste, passer à l'accès complet ouvre la confirmation. Une session lancée n'a pas de « Défaut » à cocher pour
  // ses autorisations : son mode reste celui qu'elle a
  const changeSettings = (shown: ToolbarSettings) => {
    const next = { ...shown, permissionMode: shown.permissionMode ?? settings.permissionMode };
    const toFullAccess = next.permissionMode === 'bypassPermissions' && settings.permissionMode !== next.permissionMode;
    if (toFullAccess && !session.pilot?.sandbox) fullAccess.ask(() => apply(next));
    else apply(next);
  };
  return (
    // Sur le téléphone, la page défile : la zone de message reste en bas de l’écran
    <div className="rounded-b-card border-t border-line bg-surface max-md:sticky max-md:bottom-0 max-md:z-10">
      {closed && (
        <p className="flex items-center gap-2 bg-surface-alt px-4 py-2 text-xs text-muted">
          <Info aria-hidden className="size-3.5 shrink-0" />
          <span>
            Session close · ton message la reprend dans Bosco, sur ce poste
            {place && (
              <>
                , dans <span className="font-mono">{place}</span>
              </>
            )}
          </span>
        </p>
      )}
      <div className="p-3">
        <Composer
          label="Message à l’agent"
          placeholder={placeholderOf(asking, closed)}
          settings={settings}
          onSettingsChange={changeSettings}
          onSubmit={submit}
          suggest={suggest}
          running={session.pilot?.running ?? false}
          onStop={onStop}
          disabled={asking}
          textOnly={inTerminal ? 'Ouverte dans un terminal · ton message y arrive par le canal de Bosco' : undefined}
        />
      </div>
      <FullAccessDialog
        open={fullAccess.open}
        project={session.project?.name ?? place ?? ''}
        onCancel={fullAccess.cancel}
        onConfirm={fullAccess.confirm}
      />
    </div>
  );
}

function placeholderOf(asking: boolean, closed: boolean): string {
  if (asking) return 'Réponds d’abord à la question';
  // Session du terminal avec son canal, ou pilotée par Bosco
  return closed ? 'Écris pour reprendre la session ici…' : 'Écris à l’agent…';
}
