'use client';
import { Folders, MessagesSquare, Monitor, SquareTerminal } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { SectionCard } from '@/shared/components/section-card';
import {
  EFFORT_CHOICES,
  effortName,
  MODEL_CHOICES,
  modelName,
  permissionModeOption,
} from '@/shared/lib/session-settings';
import { Button } from '@/shared/ui/button';
import { APP_NAME, type EffortDto, type PermissionModeDto, type ProfileSettingsDto } from '@bosco/domain';
import { DEFAULT_VALUE, permissionOptions, SettingsMenu } from '../composer';
import { AccessLine } from './access-line';
import { ReadOnlySetting } from './read-only-setting';

export interface ProfileSettingsViewProps {
  busy: boolean;
  /** « Retirer » le jeton longue durée : le profil revient à sa connexion */
  onRemoveToken: () => void;
  onSave: (defaults: ProfileSettingsDto['defaults']) => void;
  /** « Utiliser un jeton longue durée » ou « Changer de fichier » : ouvre le choix du fichier du jeton */
  onUseToken: () => void;
  /** Chemin du profil écrit comme dans le terminal (~/.claude) */
  path: string;
  settings: ProfileSettingsDto;
  /** Fichier du jeton longue durée écrit comme dans le terminal ; null sans jeton déclaré */
  tokenPath: null | string;
}

interface Values {
  effort: string;
  model: string;
  permissionMode: string;
}

function valuesOf(defaults: ProfileSettingsDto['defaults']): Values {
  return {
    effort: defaults.effort ?? '',
    model: defaults.model ?? '',
    permissionMode: defaults.permissionMode ?? DEFAULT_VALUE,
  };
}

/** Sans réglage dans Bosco : « Défaut : Sonnet 5.5 », la valeur que dit le profil Claude Code, ou « Défaut » seul. */
function defaultLabel(value: null | string): string {
  return value ? `Défaut : ${value}` : 'Défaut';
}

/** Une valeur réglée pour ce profil, sinon « Défaut : … » : ce que montrent les champs, et le téléphone. */
function shown(own: null | string, claude: null | string, name: (value: string) => string): string {
  if (own) return name(own);
  return defaultLabel(claude ? name(claude) : null);
}

/** Compte de l'abonnement : son adresse, sinon la forme de son accès. */
function accountLine(settings: ProfileSettingsDto): string {
  if (settings.account) return settings.account;
  return settings.access.kind === 'token' ? 'Jeton longue durée' : 'Aucun accès à un abonnement Claude';
}

/**
 * Réglages d'un profil : son compte, et les valeurs par défaut des sessions lancées dans Bosco avec lui
 * (autorisations, modèle, effort) ; sans réglage, « Défaut : … », la valeur que dit le profil Claude Code, lue sans
 * être modifié. « Utilisé par » dit les groupes et les sessions ouvertes, que l'enregistrement ne change pas. Sur le
 * téléphone, tout se lit.
 */
export function ProfileSettingsView({
  busy,
  onRemoveToken,
  onSave,
  onUseToken,
  path,
  settings,
  tokenPath,
}: ProfileSettingsViewProps) {
  const { claude, defaults, source } = settings;
  const { control, handleSubmit, register, reset, setValue, formState } = useForm<Values>({
    defaultValues: valuesOf(defaults),
  });
  useEffect(() => reset(valuesOf(defaults)), [defaults, reset]);
  const values = useWatch({ control });
  const model = values.model || claude.model;
  const chosenMode = values.permissionMode && values.permissionMode !== DEFAULT_VALUE ? values.permissionMode : null;
  const mode = permissionModeOption((chosenMode ?? claude.permissionMode ?? 'ask') as PermissionModeDto);
  const ModeIcon = mode.icon;
  const modeOptions = [
    { value: DEFAULT_VALUE, label: defaultLabel(permissionModeOption(claude.permissionMode ?? 'ask').label) },
    ...permissionOptions(model ?? null),
  ];
  const submit = handleSubmit((form) =>
    onSave({
      effort: (form.effort || null) as ProfileSettingsDto['defaults']['effort'],
      model: form.model || null,
      permissionMode: (form.permissionMode === DEFAULT_VALUE ? null : form.permissionMode) as PermissionModeDto | null,
    }),
  );
  const modeLabel = chosenMode ? mode.label : defaultLabel(mode.label);
  const modeName = (value: string) => permissionModeOption(value as PermissionModeDto).label;
  const effortWord = (value: string) => effortName(value as EffortDto).toLowerCase();
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <section className="flex items-center gap-3 rounded-card border border-line bg-surface px-4 py-3 shadow-card">
        <span className="grid size-9 shrink-0 place-items-center rounded-control bg-surface-alt text-muted">
          <SquareTerminal aria-hidden className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 font-medium">
            {source.label}
            {source.watched ? (
              <span className="badge badge-soft badge-sm badge-success">Actif</span>
            ) : (
              <span className="badge badge-ghost badge-sm">En pause</span>
            )}
            {settings.isDefault && <span className="badge badge-outline badge-sm">Profil par défaut</span>}
          </p>
          <p className="truncate font-mono text-xs text-muted">{path}</p>
        </div>
      </section>
      <SectionCard title="Abonnement">
        <p className="font-medium">{accountLine(settings)}</p>
        <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
          {settings.isDefault
            ? `Profil par défaut de ${APP_NAME} : proposé à chaque nouvelle session.`
            : `Un autre profil est proposé par défaut à chaque nouvelle session.`}
          <Link href="/settings/subscription" className="link font-medium link-primary max-md:hidden">
            Changer<span className="sr-only"> le profil par défaut</span>
          </Link>
        </p>
        <AccessLine
          access={settings.access}
          busy={busy}
          tokenPath={tokenPath}
          onRemoveToken={onRemoveToken}
          onUseToken={onUseToken}
        />
      </SectionCard>
      <SectionCard title="Valeurs par défaut des sessions">
        <form className="hidden flex-col gap-4 md:flex" onSubmit={(event) => void submit(event)}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p className="w-44 shrink-0 font-medium">Autorisations</p>
            <SettingsMenu
              title="Autorisations"
              ariaLabel={`Autorisations par défaut : ${modeLabel}`}
              icon={<ModeIcon aria-hidden className="size-3.5" />}
              triggerLabel={modeLabel}
              options={modeOptions}
              value={values.permissionMode ?? DEFAULT_VALUE}
              risky={mode.risky}
              disabled={busy}
              onChange={(value) => setValue('permissionMode', value, { shouldDirty: true })}
            />
          </div>
          <label className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="w-44 shrink-0 font-medium">Modèle</span>
            <select className="select w-72" disabled={busy} {...register('model')}>
              <option value="">{shown(null, claude.model, modelName)}</option>
              {MODEL_CHOICES.map(({ label, value }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="w-44 shrink-0 font-medium">Effort</span>
            <select className="select w-72" disabled={busy} {...register('effort')}>
              <option value="">{shown(null, claude.effort, effortWord)}</option>
              {EFFORT_CHOICES.map(({ label, value }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <p className="text-xs text-muted">
            Valent pour les sessions lancées dans {APP_NAME} avec ce profil. Un projet, un groupe ou la session peuvent
            en décider autrement.
          </p>
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={busy || !formState.isDirty}>
              Enregistrer
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={!formState.isDirty}
              onClick={() => reset(valuesOf(defaults))}
            >
              Annuler
            </Button>
          </div>
        </form>
        <dl className="flex flex-col divide-y divide-line md:hidden">
          <ReadOnlySetting
            label="Autorisations"
            value={shown(defaults.permissionMode, claude.permissionMode ?? 'ask', modeName)}
          />
          <ReadOnlySetting label="Modèle" value={shown(defaults.model, claude.model, modelName)} />
          <ReadOnlySetting label="Effort" value={shown(defaults.effort, claude.effort, effortWord)} />
        </dl>
        <p className="flex items-center gap-2 text-xs text-muted md:hidden">
          <Monitor aria-hidden className="size-3.5 shrink-0" />
          Modifiable depuis le poste. Ces réglages sont réservés à toi.
        </p>
      </SectionCard>
      <SectionCard title="Utilisé par">
        <ul className="flex flex-col gap-2">
          {settings.usedBy.groups.map((group) => (
            <li key={group.id} className="flex items-start gap-2">
              <Folders aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
              <span>
                <Link href={`/groups/${group.id}/settings`} className="link font-medium link-hover">
                  {group.name}
                </Link>
                <span className="block text-xs text-muted">Groupe · profil par défaut du groupe</span>
              </span>
            </li>
          ))}
          <li className="flex items-start gap-2">
            <MessagesSquare aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
            <span>
              {settings.usedBy.openSessions > 1
                ? `${settings.usedBy.openSessions} sessions ouvertes`
                : `${settings.usedBy.openSessions} session ouverte`}
              <span className="block text-xs text-muted">Non modifiées par ces réglages</span>
            </span>
          </li>
        </ul>
      </SectionCard>
    </div>
  );
}
