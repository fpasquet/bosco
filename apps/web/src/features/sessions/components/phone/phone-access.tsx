'use client';
import { Smartphone } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import type { DeviceDto, PairingCodeDto, PhoneAccessDto } from '../../api/access';
import { sinceNow } from '../../lib/format';
import { PairingDialog } from './pairing-dialog';

export interface PhoneAccessProps {
  access: PhoneAccessDto;
  /** Code d'appairage affiché ; null : fenêtre fermée */
  code: null | PairingCodeDto;
  /** Téléphones appairés ; undefined tant qu'ils se chargent */
  devices: DeviceDto[] | undefined;
  /** Un nouveau code est demandé */
  issuing: boolean;
  now: Date;
  onCancelCode: () => void;
  onCopy: (text: string, label: string) => void;
  onEnabledChange: (enabled: boolean) => void;
  onNewCode: () => void;
  onPair: () => void;
  onRevoke: (id: string) => void;
  /** L'accès s'ouvre ou se ferme */
  switching: boolean;
}

/**
 * Accès depuis le téléphone : désactivé par défaut ; l'activer ouvre l'appairage par code, « Appairer un
 * téléphone » en ouvre un autre, et un téléphone appairé se retire d'un clic.
 */
export function PhoneAccess({
  access,
  code,
  devices,
  issuing,
  now,
  onCancelCode,
  onCopy,
  onEnabledChange,
  onNewCode,
  onPair,
  onRevoke,
  switching,
}: PhoneAccessProps) {
  return (
    <div className="flex flex-col gap-3 px-4 py-3">
      <div className="flex flex-wrap items-center gap-4">
        <input
          type="checkbox"
          role="switch"
          aria-label="Accès depuis le téléphone"
          className="toggle toggle-primary"
          checked={access.enabled}
          disabled={switching}
          onChange={(event) => onEnabledChange(event.target.checked)}
        />
        {/* Dans une fenêtre étroite, le bouton passe à la ligne plutôt que d'écraser le texte */}
        <div className="min-w-0 flex-1 basis-60">
          <p className="font-medium">Accès depuis le téléphone</p>
          <p className="text-xs text-muted">
            {access.enabled
              ? `Activé sur le réseau local : ${access.urls.join(', ')}`
              : 'Désactivé : aucun accès en dehors de ce poste.'}
          </p>
        </div>
        {access.enabled && (
          <Button variant="outline" size="sm" disabled={issuing} onClick={onPair}>
            Appairer un téléphone
          </Button>
        )}
      </div>
      <section aria-labelledby="paired-phones" className="flex flex-col gap-1.5">
        <h3 id="paired-phones" className="text-xs font-semibold text-muted">
          Téléphones appairés
        </h3>
        {devices && devices.length > 0 ? (
          <ul
            aria-labelledby="paired-phones"
            className="flex flex-col divide-y divide-line rounded-control border border-line"
          >
            {devices.map((device) => (
              <li key={device.id} className="flex items-center gap-3 px-3 py-2">
                <Smartphone aria-hidden className="size-4 shrink-0 text-muted" />
                <span className="min-w-0 flex-1 truncate">{device.name}</span>
                <span className="text-xs text-muted">appairé {sinceNow(new Date(device.pairedAt), now)}</span>
                <Button variant="ghost" size="sm" onClick={() => onRevoke(device.id)}>
                  Retirer
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">Aucun téléphone appairé.</p>
        )}
      </section>
      <PairingDialog
        open={code !== null}
        code={code}
        now={now}
        url={access.urls[0] ?? null}
        fingerprint={access.fingerprint}
        onCopy={onCopy}
        onNewCode={onNewCode}
        onCancel={onCancelCode}
      />
    </div>
  );
}
