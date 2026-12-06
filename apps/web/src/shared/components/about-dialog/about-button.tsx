'use client';
import { useState } from 'react';
import { Logo } from '@/shared/ui/logo';
import { APP_NAME } from '@bosco/domain';
import { AboutDialog } from './about-dialog';

/** Le logo de la coquille, qui ouvre « À propos » : à côté du nom sur le poste, seul dans l'en-tête du téléphone. */
export function AboutButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-label={`À propos de ${APP_NAME}`}
        className="shrink-0 rounded-control focus-ring"
        onClick={() => setOpen(true)}
      >
        <Logo />
      </button>
      <AboutDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
