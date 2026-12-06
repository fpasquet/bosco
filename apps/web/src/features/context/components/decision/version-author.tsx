import Link from 'next/link';
import type { DecisionDto } from '@bosco/domain';

export interface VersionAuthorProps {
  version: DecisionDto['versions'][number];
}

/** Auteur d'une version : toi, ou l'agent d'une session, avec le lien vers elle. */
export function VersionAuthor({ version }: VersionAuthorProps) {
  const { session } = version;
  if (!session) return <>{version.author}</>;
  return (
    <>
      l’agent de la session «{' '}
      <Link href={`/sessions/${encodeURIComponent(session.id)}`} className="link link-primary">
        {session.title ?? session.id.slice(0, 8)}
      </Link>{' '}
      »
    </>
  );
}
