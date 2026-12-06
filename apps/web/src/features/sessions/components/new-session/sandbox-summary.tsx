import { Box, Download, EyeOff, GitBranch, Globe, KeyRound, Moon } from 'lucide-react';
import Link from 'next/link';

export interface SandboxSummaryProps {
  branch: string;
  domains: number;
  names: string[];
}

/**
 * Récapitulatif d'une session en bac à sable : ce que voit l'agent, les domaines réunis, et
 * comment le travail revient.
 */
export function SandboxSummary({ branch, domains, names }: SandboxSummaryProps) {
  const several = names.length > 1;
  return (
    <>
      <p className="flex gap-2">
        <Box aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
        Dans un bac à sable sur ce poste, isolé du reste du poste.
      </p>
      <p className="text-xs font-semibold text-muted">Ce que voit l’agent</p>
      <p className="flex gap-2">
        <GitBranch aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
        {several
          ? `Une copie de chacun des ${names.length} projets, sur ${branch}`
          : `Une copie de ${names[0]}, sur ${branch}`}
      </p>
      <p className="flex gap-2">
        <KeyRound aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
        L’accès à l’abonnement choisi
      </p>
      <p className="flex gap-2">
        <Globe aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
        <span>
          {several
            ? `${domains} domaines, ceux des ${names.length} projets · `
            : 'Les domaines autorisés du bac à sable · '}
          <Link href="/settings/sandbox" className="link">
            Voir
          </Link>
        </span>
      </p>
      <p className="flex gap-2 text-muted">
        <EyeOff aria-hidden className="mt-0.5 size-4 shrink-0" />
        Rien d’autre du poste : ni fichiers, ni accès, ni autres projets
      </p>
      <p className="text-xs font-semibold text-muted">Ensuite</p>
      <p className="flex gap-2">
        <Download aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
        {several
          ? '« Récupérer les branches » ramène le travail dans chaque projet qui en a, quand tu veux.'
          : '« Récupérer la branche » ramène le travail dans le projet, quand tu veux.'}
      </p>
      <p className="flex gap-2">
        <Moon aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
        Le bac à sable s’arrête après 30 min sans message, sans rien perdre.
      </p>
    </>
  );
}
