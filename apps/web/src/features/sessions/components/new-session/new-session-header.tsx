import Link from 'next/link';
import { Breadcrumbs } from '@/shared/ui/breadcrumbs';

export interface NewSessionHeaderProps {
  group: null | string;
  principal: null | string;
  start: { back: string; crumbs: { href: string; label: string }[] };
}

/** En-tête : le fil d'Ariane selon l'origine, le groupe et le projet principal, et « Annuler ». */
export function NewSessionHeader({ group, principal, start }: NewSessionHeaderProps) {
  return (
    <div className="flex items-end gap-3">
      <div className="min-w-0">
        <Breadcrumbs items={[...start.crumbs, { label: 'Nouvelle session' }]} />
        <h1 className="mt-1 hidden font-display text-2xl font-semibold tracking-tight md:block">Nouvelle session</h1>
        {group && principal && (
          <p className="text-xs text-muted">
            Avec le groupe {group} · projet principal {principal}
          </p>
        )}
      </div>
      <Link href={start.back} className="ml-auto link text-sm text-muted">
        Annuler
      </Link>
    </div>
  );
}
