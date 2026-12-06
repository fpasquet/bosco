import { Download, ExternalLink } from 'lucide-react';
import type { AboutDto } from '@bosco/domain';
import { Markdown } from '@/shared/components/markdown';
import { SectionCard } from '@/shared/components/section-card';
import { Button } from '@/shared/ui/button';
import { downloadOf } from '../../lib/version';

export interface AvailableReleaseProps {
  about: AboutDto;
  phone: boolean;
}

const DATE = new Intl.DateTimeFormat('fr', { dateStyle: 'long', timeStyle: 'short' });

/** La version disponible : ses notes, le fichier à télécharger, la page de la release. */
export function AvailableRelease({ about, phone }: AvailableReleaseProps) {
  const available = about.updates.available;
  if (!available) return null;
  const download = downloadOf(available, { install: about.install, phone });
  return (
    <SectionCard title={`Version ${available.version} disponible`}>
      <p id="disponible" className="text-sm text-muted">
        Publiée le {DATE.format(new Date(available.publishedAt))}.
        {about.install === 'appimage' &&
          ' Elle se télécharge toute seule : « Relancer pour mettre à jour » apparaît ensuite dans la barre système.'}
      </p>
      {available.notes && <Markdown className="text-sm">{available.notes}</Markdown>}
      <div className="flex flex-wrap gap-2">
        {download && (
          <Button asChild size="sm">
            <a href={download.url}>
              <Download aria-hidden className="size-4" />
              {download.label}
            </a>
          </Button>
        )}
        <Button asChild size="sm" variant="outline">
          <a href={available.url} target="_blank" rel="noreferrer">
            <ExternalLink aria-hidden className="size-4" />
            Voir sur GitHub
          </a>
        </Button>
      </div>
    </SectionCard>
  );
}
