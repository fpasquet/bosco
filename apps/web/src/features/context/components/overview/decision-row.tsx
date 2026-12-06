import Link from 'next/link';
import type { DecisionDto } from '@bosco/domain';
import { cn } from '@/lib/cn';
import { DECISION_STATES, titleOf } from '../../lib/decisions';

export interface DecisionRowProps {
  decision: DecisionDto;
  /** Adresse des décisions du projet (« /projects/2/context/decisions ») */
  href: string;
}

/** Une décision acceptée du projet : son numéro, son titre et son état. */
export function DecisionRow({ decision, href }: DecisionRowProps) {
  const state = DECISION_STATES[decision.state];
  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5">
      <Link href={`${href}/${decision.id}`} className="min-w-0 flex-1 link-hover">
        <span className="font-mono text-xs text-muted">DEC-{decision.id}</span> {titleOf(decision)}
      </Link>
      <span className={cn('badge badge-sm', state.badge)}>{state.label}</span>
    </li>
  );
}
