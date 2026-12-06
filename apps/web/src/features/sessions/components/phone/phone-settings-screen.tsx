'use client';
import { useNow } from '@/shared/hooks/use-now';
import { SettingsHeader } from '@/shared/layouts/settings-tabs';
import { Skeleton } from '@/shared/ui/skeleton';
import { useCopy } from '../../hooks/use-copy';
import { usePhoneAccessActions } from '../../hooks/use-phone-access-actions';
import { PhoneAccess } from './phone-access';

/** Réglages › Téléphone : l'accès depuis le téléphone et ses appairages, réservés au poste. */
export function PhoneSettingsScreen() {
  const now = useNow();
  const copy = useCopy();
  const phone = usePhoneAccessActions();
  return (
    <div className="flex flex-col gap-4 p-4 md:px-8 md:pt-6">
      <SettingsHeader current="phone" />
      <section
        aria-label="Accès depuis le téléphone"
        className="rounded-card border border-line bg-surface shadow-card"
      >
        {phone.isPending ? (
          <div className="px-4 py-3">
            <Skeleton className="h-10 w-full" />
          </div>
        ) : (
          // Réservé au poste : depuis le téléphone, la carte n'apparaît pas
          phone.access && (
            <PhoneAccess
              access={phone.access}
              code={phone.code}
              devices={phone.devices}
              issuing={phone.issuing}
              now={now}
              switching={phone.switching}
              onCancelCode={phone.cancelCode}
              onCopy={copy}
              onEnabledChange={phone.setEnabled}
              onNewCode={phone.newCode}
              onPair={phone.pair}
              onRevoke={phone.revoke}
            />
          )
        )}
        <p className="px-4 py-3 text-muted md:hidden">
          Modifiable depuis le poste. L’appairage d’un téléphone se déclenche depuis le poste.
        </p>
      </section>
    </div>
  );
}
