import type { CheckoutOption } from '../../lib/checkouts';
import { CheckoutBadge } from './checkout-badge';

/** Nom d'une branche et son badge ; pour un worktree, son dossier dessous. */
export function CheckoutOptionText({ option }: { option: CheckoutOption }) {
  return (
    <span className="flex min-w-0 flex-col">
      <span className="flex min-w-0 items-center gap-2">
        <span className="min-w-0 truncate font-mono">{option.label}</span>
        {option.badge && <CheckoutBadge text={option.badge} />}
      </span>
      {option.hint && <span className="truncate text-xs text-muted">{option.hint}</span>}
    </span>
  );
}
