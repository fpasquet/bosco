'use client';
import { CommandItem } from '@/shared/ui/command';
import type { CheckoutOption } from '../../lib/checkouts';
import { CheckoutOptionText } from './checkout-option-text';

export interface CheckoutItemProps {
  checked: boolean;
  onSelect: (value: string) => void;
  option: CheckoutOption;
}

/** Une branche ou un worktree de la liste : la recherche lit son nom, son dossier et son badge. */
export function CheckoutItem({ checked, onSelect, option }: CheckoutItemProps) {
  return (
    <CommandItem
      value={option.value}
      keywords={[option.label, option.hint ?? '', option.badge ?? '']}
      checked={checked}
      onSelect={onSelect}
    >
      <CheckoutOptionText option={option} />
    </CommandItem>
  );
}
