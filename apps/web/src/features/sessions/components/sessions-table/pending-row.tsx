/** Ligne animée à la suite des sessions arrivées, pendant le chargement. */
export function PendingRow({ columns }: { columns: number }) {
  return (
    <tr aria-hidden className="h-row border-b border-line">
      <td colSpan={columns} className="px-4">
        <span className="block h-4 skeleton" />
      </td>
    </tr>
  );
}
