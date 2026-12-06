import { Ellipsis, Trash2 } from 'lucide-react';
import { DropdownMenu } from 'radix-ui';
import { cn } from '@/lib/cn';
import { buttonVariants } from '@/shared/ui/button';
import { MENU_CONTENT, MENU_ITEM } from '@/shared/ui/menu';

export interface SourceMenuProps {
  label: string;
  onRemove: () => void;
}

/**
 * Menu ⋯ d'un profil : « Retirer la source », qui demande une confirmation. Contrairement à l'interrupteur, qui met la
 * lecture en pause, Bosco oublie le dossier et ses sessions.
 */
export function SourceMenu({ label, onRemove }: SourceMenuProps) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        aria-label={`Plus d’actions sur ${label}`}
        className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'shrink-0 text-muted max-md:hidden')}
      >
        <Ellipsis aria-hidden className="size-4" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content align="end" sideOffset={4} collisionPadding={8} className={MENU_CONTENT}>
          <DropdownMenu.Item className={cn(MENU_ITEM, 'text-danger')} onSelect={onRemove}>
            <Trash2 aria-hidden className="size-4" />
            Retirer la source…
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
