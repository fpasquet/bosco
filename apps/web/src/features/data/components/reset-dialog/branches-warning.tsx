import { TriangleAlert } from 'lucide-react';

/** Les branches des bacs à sable pas encore récupérées, que la réinitialisation perdrait. */
export function BranchesWarning({ branches }: { branches: readonly string[] }) {
  if (branches.length === 0) return null;
  const many = branches.length > 1;
  return (
    <li className="flex gap-2 rounded-card bg-warning-soft px-3 py-2">
      <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
      <span>
        <b className="block font-medium">
          {many
            ? `${branches.length} bacs à sable ont une branche pas encore récupérée : `
            : '1 bac à sable a une branche pas encore récupérée : '}
          <span className="font-mono">{branches.join(', ')}</span>
        </b>
        <span className="block text-xs">
          {many
            ? 'Elles seront perdues. Récupère-les depuis leur session avant de réinitialiser.'
            : 'Elle sera perdue. Récupère-la depuis sa session avant de réinitialiser.'}
        </span>
      </span>
    </li>
  );
}
