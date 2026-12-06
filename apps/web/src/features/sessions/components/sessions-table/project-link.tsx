import Link from 'next/link';
import type { SessionDto } from '@bosco/domain';
import { projectLabel } from '../../lib/overview';

/** Projet d'une session dans la page d'un groupe : son nom ouvre sa page. */
export function ProjectLink({ session }: { session: SessionDto }) {
  if (!session.project) return <span className="text-muted">Hors projet</span>;
  return (
    <Link href={`/projects/${session.project.id}/sessions`} className="relative z-10 link link-hover">
      {projectLabel(session)}
    </Link>
  );
}
