import { ExternalLink } from 'lucide-react';
import { LATEST_RELEASE_URL, latestReleases, RELEASES_URL } from '@/lib/releases';
import { ReleaseCard } from './release-card';

/**
 * Liens de téléchargement des applications, tirés des releases GitHub au build du site : la dernière version stable
 * et, si elle est plus récente, la dernière beta. Sans release lue, un lien vers la page des releases.
 */
export async function Downloads() {
  const { beta, stable } = await latestReleases();
  if (!beta && !stable) {
    return (
      <p className="not-prose my-6 rounded-xl border border-fd-border bg-fd-card p-5">
        Les fichiers de chaque version sont joints à sa release :{' '}
        <a className="inline-flex items-center gap-1 text-fd-primary underline" href={LATEST_RELEASE_URL}>
          dernière version <ExternalLink aria-hidden="true" className="size-3.5" />
        </a>{' '}
        ·{' '}
        <a className="text-fd-primary underline" href={RELEASES_URL}>
          toutes les releases
        </a>
        .
      </p>
    );
  }
  return (
    <>
      {stable && <ReleaseCard release={stable} />}
      {beta && <ReleaseCard release={beta} />}
      {!stable && (
        <p className="not-prose text-sm text-fd-muted-foreground">
          Pas encore de version stable : seule la bêta est publiée.
        </p>
      )}
    </>
  );
}
