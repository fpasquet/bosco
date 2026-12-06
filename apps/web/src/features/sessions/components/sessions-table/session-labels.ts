import type { SessionDto } from '@bosco/domain';
import { actionLabel, elapsed } from '../../lib/format';

export function lastActionOf(session: SessionDto, now: Date): string {
  if (session.state === 'inactive') return `Aucun événement depuis ${elapsed(new Date(session.lastEventAt), now)}`;
  return session.lastAction ? actionLabel(session.lastAction) : 'Démarrage de la session';
}

export function titleOf(session: SessionDto): string {
  return session.title ?? `Session ${session.id.slice(0, 8)}`;
}

export function projectsLabel(count: number): string {
  return count > 1 ? `${count} projets` : `${count} projet`;
}
