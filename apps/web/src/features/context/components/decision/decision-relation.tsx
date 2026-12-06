import Link from 'next/link';
import type { DecisionDto } from '@bosco/domain';

export interface DecisionRelationProps {
  decision: DecisionDto;
  /** Adresse des décisions du projet (« /projects/2/context/decisions ») */
  href: string;
  label: string;
}

/** Une décision liée : son numéro, qui mène à elle, et le lien (« la précise »). */
export function DecisionRelation({ decision, href, label }: DecisionRelationProps) {
  return (
    <li>
      <Link href={`${href}/${decision.id}`} className="link font-mono text-xs">
        DEC-{decision.id}
      </Link>{' '}
      <span className="text-sm">{label}</span>
    </li>
  );
}
