'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/shared/ui/button';
import { Logo } from '@/shared/ui/logo';
import { APP_NAME } from '@bosco/domain';
import { pairingDigits } from '../../lib/pairing';

const MESSAGES = {
  expired: 'Ce code a expiré, a déjà servi ou n’a plus d’essai : génère un nouveau code sur le poste.',
  wrong: 'Code incorrect : vérifie les 6 chiffres affichés sur le poste.',
} as const;

const CODE_LENGTH = 6;

/** Réponse du poste au code saisi : accepté, refusé (encore des essais), ou expiré, déjà servi, épuisé. */
export type PairingResult = 'accepted' | 'expired' | 'wrong';

export interface PairingFormProps {
  /** Envoie le code au poste ; l'écran ouvre l'application quand il est accepté */
  onClaim: (code: string) => Promise<PairingResult>;
  /** Code lu dans l'adresse ouverte par le QR code ; null : saisi par la personne */
  scanned: null | string;
}

/** Les 6 chiffres affichés sur le poste, espaces permis. */
const codeSchema = z.object({ code: z.string().refine((value) => pairingDigits(value) !== null) });

/**
 * Sur le téléphone, un écran plein ne demande que le code affiché sur le poste. Avec le code du QR code, il
 * s'appaire seul, une fois ; un code refusé laisse la saisie à la personne.
 */
export function PairingForm({ onClaim, scanned }: PairingFormProps) {
  const { formState, handleSubmit, register, setError } = useForm({
    resolver: zodResolver(codeSchema),
    mode: 'onChange',
    defaultValues: { code: scanned ?? '' },
  });
  const error = formState.errors.code?.type === 'server' ? formState.errors.code.message : null;
  const claim = handleSubmit(async ({ code }) => {
    const result = await onClaim(code);
    if (result !== 'accepted') setError('code', { type: 'server', message: MESSAGES[result] });
  });
  const field = register('code');
  const submitted = useRef(false);
  useEffect(() => {
    if (!scanned || submitted.current) return;
    submitted.current = true;
    void claim();
  }, [claim, scanned]);
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-canvas p-6 text-ink">
      <Logo size="lg" />
      <div className="text-center">
        <h1 className="font-display text-xl font-semibold">Appairer ce téléphone</h1>
        <p className="mt-1 text-muted">Saisis le code affiché sur le poste, dans {APP_NAME} › Sources.</p>
      </div>
      <form className="flex w-full max-w-xs flex-col gap-3" noValidate onSubmit={(event) => void claim(event)}>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs text-muted">Code à 6 chiffres</span>
          <input
            className="input w-full text-center font-mono tracking-widest input-lg"
            inputMode="numeric"
            autoComplete="one-time-code"
            {...field}
            onChange={(event) => {
              // Seulement des chiffres, 6 au plus : un code collé avec son espace (« 482 913 ») reste valable
              event.target.value = event.target.value.replaceAll(/\D/g, '').slice(0, CODE_LENGTH);
              void field.onChange(event);
            }}
            aria-invalid={error !== null}
            aria-describedby={error ? 'pairing-error' : undefined}
          />
        </label>
        {error && (
          <p id="pairing-error" role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" disabled={formState.isSubmitting || !formState.isValid}>
          Appairer
        </Button>
      </form>
    </main>
  );
}
