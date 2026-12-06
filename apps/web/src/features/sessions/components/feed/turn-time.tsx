import { clockOf } from '../../lib/detail';

/** Heure d'un tour du fil, en chiffres à chasse fixe. */
export function TurnTime({ at }: { at: string }) {
  return (
    <time dateTime={at} className="font-mono tabular-nums">
      {clockOf(at)}
    </time>
  );
}
