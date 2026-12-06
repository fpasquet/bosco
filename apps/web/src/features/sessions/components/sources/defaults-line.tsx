import { Layers } from 'lucide-react';
import { APP_NAME, type SourceRemovalDto } from '@bosco/domain';

export interface DefaultsLineProps {
  removal: SourceRemovalDto;
}

/** Les groupes (et projets) qui le prenaient par défaut, et l'abonnement par défaut qu'ils reprennent. */
export function DefaultsLine({ removal }: DefaultsLineProps) {
  const users = removal.groups;
  if (users.length === 0 && removal.projects.length === 0 && !removal.defaultSubscription) return null;
  const subscription = removal.subscription ?? 'celui de Claude Code';
  return (
    <li className="flex gap-2">
      <Layers aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
      <span>
        {users.length > 0 && (
          <b className="block font-medium">
            {users.length > 1 ? `${users.length} groupes reprendront` : '1 groupe reprendra'} l’abonnement par défaut :{' '}
            {users.join(', ')}
          </b>
        )}
        {removal.projects.length > 0 && (
          <span className="block font-medium">
            {removal.projects.length > 1 ? 'Les projets' : 'Le projet'} {removal.projects.join(', ')}{' '}
            {removal.projects.length > 1 ? 'reprendront' : 'reprendra'} l’abonnement par défaut
          </span>
        )}
        {removal.defaultSubscription ? (
          <span
            className={users.length + removal.projects.length > 0 ? 'block text-xs text-muted' : 'block font-medium'}
          >
            C’était l’abonnement par défaut de {APP_NAME} : {subscription} le devient.
          </span>
        ) : (
          <span className="block text-xs text-muted">
            Ses prochaines sessions partiront avec {subscription}, l’abonnement par défaut de {APP_NAME}.
          </span>
        )}
      </span>
    </li>
  );
}
