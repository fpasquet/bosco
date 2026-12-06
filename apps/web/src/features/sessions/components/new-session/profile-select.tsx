import Link from 'next/link';
import type { PilotOptionsDto, SessionDefaultsResolvedDto } from '@bosco/domain';
import { originLabel } from '@/shared/lib/session-settings';

export interface ProfileSelectProps {
  defaults: SessionDefaultsResolvedDto | undefined;
  onChange: (profile: null | string) => void;
  profile: null | string;
  profiles: PilotOptionsDto['profiles'];
  unavailable: PilotOptionsDto['unavailableProfiles'];
}

/** Compte d'un abonnement dans le choix : son adresse, sinon « jeton longue durée » pour un profil à jeton. */
function accountOf({ access, account }: PilotOptionsDto['profiles'][number]): string {
  if (account) return ` · ${account}`;
  return access === 'token' ? ' · jeton longue durée' : '';
}

/**
 * Abonnement Claude d'une nouvelle session : la valeur par défaut dit d'où elle vient (« profil par défaut »). Un profil
 * surveillé sans accès reste visible, grisé, avec le chemin vers ses réglages.
 */
export function ProfileSelect({ defaults, onChange, profile, profiles, unavailable }: ProfileSelectProps) {
  const origin = defaults && defaults.profile.value === profile ? originLabel(defaults.profile.origin) : null;
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label className="flex min-w-0 flex-col gap-1.5">
        <span className="text-sm font-medium">Abonnement Claude</span>
        <select
          className="select w-full"
          value={profile ?? ''}
          onChange={(event) => onChange(event.target.value || null)}
        >
          {profiles.length === 0 && <option value="">Aucun profil avec un accès Claude</option>}
          {profiles.map((choice) => (
            <option key={choice.path} value={choice.path}>
              {choice.label}
              {choice.path === profile && origin ? ` · ${origin}` : ''}
              {accountOf(choice)}
            </option>
          ))}
          {unavailable.map(({ label, path }) => (
            <option key={path} value={path} disabled>
              {label} · aucun accès · à régler dans le profil
            </option>
          ))}
        </select>
      </label>
      {unavailable.map(({ label, problem, sourceId }) => (
        <span key={sourceId} className="text-xs text-muted">
          {label} : {problem ?? 'aucun accès'} ·{' '}
          <Link href={`/settings/sources/${encodeURIComponent(sourceId)}`} className="link font-medium link-primary">
            à régler dans le profil<span className="sr-only"> {label}</span>
          </Link>
        </span>
      ))}
    </div>
  );
}
