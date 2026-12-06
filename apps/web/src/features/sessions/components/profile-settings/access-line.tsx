import { KeyRound, TriangleAlert } from 'lucide-react';
import type { ProfileSettingsDto } from '@bosco/domain';

export interface AccessLineProps {
  access: ProfileSettingsDto['access'];
  busy: boolean;
  onRemoveToken: () => void;
  onUseToken: () => void;
  tokenPath: null | string;
}

/**
 * Accès du profil à son abonnement : sa connexion (/login), ou un jeton longue durée (claude setup-token) lu dans le
 * fichier déclaré ; sans accès, les deux voies. Les boutons sont réservés au poste.
 */
export function AccessLine({ access, busy, onRemoveToken, onUseToken, tokenPath }: AccessLineProps) {
  const declared = access.tokenFile !== null;
  let state = 'Aucun accès';
  if (access.kind === 'login') state = 'Connexion Claude (/login)';
  else if (declared) state = `Jeton longue durée (claude setup-token) · ${tokenPath ?? ''}`;
  return (
    <div className="mt-3 flex flex-wrap items-start gap-x-4 gap-y-2 border-t border-line pt-3">
      <KeyRound aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
      <div className="min-w-0 flex-1">
        <p className="font-medium">Accès à l’abonnement</p>
        <p className="text-xs break-all text-muted">{state}</p>
        {access.problem && (
          <p role="alert" className="mt-1 flex items-start gap-1.5 text-xs text-warning">
            <TriangleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" />
            {access.problem}
          </p>
        )}
        {access.kind === 'none' && !declared && (
          <p className="mt-1 text-xs text-muted">
            Connecte-toi avec <code>/login</code> dans ce profil, ou utilise un jeton longue durée.
          </p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-3 max-md:hidden">
        <button type="button" className="link text-sm font-medium link-primary" disabled={busy} onClick={onUseToken}>
          {declared ? 'Changer de fichier' : 'Utiliser un jeton longue durée'}
        </button>
        {declared && (
          <button type="button" className="link text-sm text-muted" disabled={busy} onClick={onRemoveToken}>
            Retirer<span className="sr-only"> le jeton longue durée</span>
          </button>
        )}
      </div>
    </div>
  );
}
