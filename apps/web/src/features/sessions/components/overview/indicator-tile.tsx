/** Un indicateur de la bande : son libellé, sa valeur, et un détail facultatif. */
export function IndicatorTile({
  detail,
  label,
  live = false,
  value,
}: {
  detail?: string;
  label: string;
  live?: boolean;
  value: string;
}) {
  return (
    <div className="px-4 py-2.5">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 flex items-baseline gap-2">
        <span className="font-display text-xl font-semibold tabular-nums">{value}</span>
        {live && <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-info" />}
        {detail && <span className="text-xs text-muted">{detail}</span>}
      </dd>
    </div>
  );
}
