/** Un seuil du quota, en pour cent, branché sur le formulaire par `register`. */
export function QuotaThreshold({ label, name, register }: { label: string; name: string; register: () => object }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="w-20 text-muted">{label}</span>
      <input type="number" min={1} max={100} className="input w-20 input-sm" aria-label={name} {...register()} />
      <span className="text-muted">%</span>
    </label>
  );
}
