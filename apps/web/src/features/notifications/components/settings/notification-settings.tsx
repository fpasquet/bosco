'use client';
import { Flag, MessageCircleQuestion } from 'lucide-react';
import type { NotificationSettingsDto } from '../../api/settings';
import { DesktopNotificationPreview } from './desktop-notification-preview';
import { SettingsCard } from './settings-card';
import { SettingsRow } from './settings-row';
import { SettingsSwitch } from './settings-switch';

const MINUTES = [1, 2, 5, 10, 15, 30];

export interface NotificationSettingsProps {
  busy: boolean;
  desktop: boolean;
  onChange: (changes: { desktop?: boolean; notifications?: Partial<NotificationSettingsDto> }) => void;
  settings: NotificationSettingsDto;
}

const TURN_LABELS = { always: 'Toujours', long: 'Après un long tour', never: 'Jamais' } as const;

/**
 * Réglages › Notifications : ce qui mérite une notification, type par type, et la notification du bureau.
 * Sur le téléphone, tout se lit sans se changer.
 */
export function NotificationSettings({ busy, desktop, onChange, settings }: NotificationSettingsProps) {
  const set = (notifications: Partial<NotificationSettingsDto>) => onChange({ notifications });
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-content-wide-aside">
      <div className="flex min-w-0 flex-col gap-4">
        <SettingsCard title="Notifications du bureau">
          <SettingsRow
            label="Envoyer des notifications du bureau"
            hint="Même sans onglet Bosco ouvert, tant que le service tourne."
          >
            <SettingsSwitch
              busy={busy}
              label="Envoyer des notifications du bureau"
              checked={desktop}
              onChange={(value) => onChange({ desktop: value })}
            />
          </SettingsRow>
          <SettingsRow
            label="Message bref quand Bosco est devant toi"
            hint="Si l’onglet Bosco est au premier plan, un message en bas de l’écran remplace la notification du bureau."
          >
            <SettingsSwitch
              busy={busy}
              label="Message bref quand Bosco est devant toi"
              checked={settings.inAppWhenForeground}
              onChange={(value) => set({ inAppWhenForeground: value })}
            />
          </SettingsRow>
        </SettingsCard>
        <SettingsCard
          title="Une question t’attend"
          icon={<MessageCircleQuestion aria-hidden className="size-4 text-warning" />}
        >
          <SettingsRow label="Autorisation demandée" hint="Une commande ou une modification attend ton accord.">
            <SettingsSwitch
              busy={busy}
              label="Autorisation demandée"
              checked={settings.permission}
              onChange={(value) => set({ permission: value })}
            />
          </SettingsRow>
          <SettingsRow label="Question de l’agent" hint="L’agent te propose des choix et attend ta réponse.">
            <SettingsSwitch
              busy={busy}
              label="Question de l’agent"
              checked={settings.question}
              onChange={(value) => set({ question: value })}
            />
          </SettingsRow>
          <SettingsRow
            label="Fin de tour qui finit par une question"
            hint="L’agent rend la main en te posant une question (« Veux-tu que je lance les tests ? »)."
          >
            <SettingsSwitch
              busy={busy}
              label="Fin de tour qui finit par une question"
              checked={settings.turnQuestion}
              onChange={(value) => set({ turnQuestion: value })}
            />
          </SettingsRow>
        </SettingsCard>
        <SettingsCard title="Un travail est fini" icon={<Flag aria-hidden className="size-4 text-primary" />}>
          <SettingsRow
            label="Fin de tour d’une session"
            hint="L’agent rend la main sans question. Un aller-retour rapide ne mérite pas d’être interrompu."
          >
            <select
              aria-label="Fin de tour d’une session"
              className="select hidden w-48 select-sm md:inline-block"
              disabled={busy}
              value={settings.turn}
              onChange={(event) => set({ turn: event.target.value as NotificationSettingsDto['turn'] })}
            >
              {(Object.keys(TURN_LABELS) as (keyof typeof TURN_LABELS)[]).map((value) => (
                <option key={value} value={value}>
                  {TURN_LABELS[value]}
                </option>
              ))}
            </select>
            {settings.turn === 'long' && (
              <select
                aria-label="Durée d’un long tour"
                className="select hidden w-24 select-sm md:inline-block"
                disabled={busy}
                value={settings.longTurnMinutes}
                onChange={(event) => set({ longTurnMinutes: Number(event.target.value) })}
              >
                {MINUTES.map((minutes) => (
                  <option key={minutes} value={minutes}>
                    {minutes} min
                  </option>
                ))}
              </select>
            )}
            <span className="text-xs text-muted md:hidden">
              {settings.turn === 'long' ? `Après ${settings.longTurnMinutes} min` : TURN_LABELS[settings.turn]}
            </span>
          </SettingsRow>
          <SettingsRow label="Session terminée" hint="La session se ferme (fin dans le terminal).">
            <SettingsSwitch
              busy={busy}
              label="Session terminée"
              checked={settings.ended}
              onChange={(value) => set({ ended: value })}
            />
          </SettingsRow>
        </SettingsCard>
      </div>
      <section
        aria-label="Aperçu"
        className="flex min-w-0 flex-col gap-3 self-start rounded-card border border-line bg-surface-alt p-4"
      >
        <h2 className="text-xs font-semibold text-muted">Aperçu · notification du bureau</h2>
        <DesktopNotificationPreview
          kind="Question"
          tone="text-warning"
          title="Récapitulatif quotidien de l’agenda"
          excerpt="« Le récapitulatif est généré. Veux-tu que je lance les tests ? »"
        />
        <DesktopNotificationPreview
          kind="Autorisation"
          tone="text-warning"
          title="Ajouter les catégories au budget du foyer"
          excerpt="Bash · npm run db:migrate"
        />
        <DesktopNotificationPreview
          kind="À relire"
          tone="text-primary"
          title="T-12 · Ajouter la page des recettes au site"
          excerpt="2 fichiers +38 −4 · 0,41 $"
        />
        <p className="text-xs text-muted">
          Une seule notification par session : la suivante remplace la précédente. Une question passe en priorité haute
          ; « Ouvrir » mène à la session dans Bosco.
        </p>
      </section>
    </div>
  );
}
