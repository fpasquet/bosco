import type { UsageDto } from '@bosco/domain';
import { nearCeiling } from '../../lib/containers';

/** « Proche du plafond » sous un élément à 80 % ou plus de son processeur ou de sa mémoire */
export function NearCeiling({ frozen, usage }: { frozen: boolean; usage: UsageDto }) {
  const near = nearCeiling(usage);
  if (frozen || (!near.cpu && !near.memory)) return null;
  return <span className="text-warning"> · Proche du plafond</span>;
}
