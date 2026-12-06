import Link from 'next/link';
import type { GroupInstructionsDto } from '@bosco/domain';

/** Une consigne par ligne non vide ; une consigne répétée garde une clé à elle. */
function linesOf(instructions: string): { key: string; line: string }[] {
  const seen = new Map<string, number>();
  return instructions
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const count = (seen.get(line) ?? 0) + 1;
      seen.set(line, count);
      return { key: `${line}#${count}`, line };
    });
}

export interface GroupInstructionsProps {
  group: GroupInstructionsDto;
}

/** Instructions d'un groupe du projet : elles se lisent ici et s'écrivent dans le groupe. */
export function GroupInstructions({ group }: GroupInstructionsProps) {
  const lines = linesOf(group.instructions);
  return (
    <div className="px-4 py-2.5">
      <p className="flex items-center gap-2 font-medium">
        {group.name}
        <span className="text-xs font-normal text-muted">
          {lines.length > 1 ? `${lines.length} lignes` : `${lines.length} ligne`}
        </span>
        <Link
          href={`/groups/${group.id}/instructions`}
          className="ml-auto hidden link text-xs font-normal md:inline"
          aria-label={`Modifier les instructions de ${group.name}`}
        >
          Modifier
        </Link>
      </p>
      {lines.length === 0 ? (
        <p className="mt-1 text-sm text-muted">Aucune instruction.</p>
      ) : (
        <ul aria-label={group.name} className="mt-1 flex flex-col gap-1 text-sm">
          {lines.map(({ key, line }) => (
            <li key={key}>{line}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
