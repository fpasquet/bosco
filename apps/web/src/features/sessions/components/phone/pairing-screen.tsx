'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { claimPairingCode } from '../../api/access';
import { pairingDigits } from '../../lib/pairing';
import { PairingForm } from './pairing-form';

/**
 * Page d'appairage du téléphone. Ouverte par le QR code, elle reçoit le code dans son adresse (?code=) ; un code
 * accepté ouvre l'application.
 */
export function PairingScreen() {
  const router = useRouter();
  const scanned = pairingDigits(useSearchParams().get('code') ?? '');
  const claim = async (code: string) => {
    const result = await claimPairingCode(code);
    if (result === 'accepted') router.push('/');
    return result;
  };
  return <PairingForm scanned={scanned} onClaim={claim} />;
}
