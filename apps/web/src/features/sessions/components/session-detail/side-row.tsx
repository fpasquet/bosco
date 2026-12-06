/** Une ligne des cartes de la colonne du détail : son libellé, puis sa valeur en chiffres à chasse fixe. */
export function SideRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="font-mono text-xs tabular-nums">{value}</dd>
    </div>
  );
}
