/** Titre d'un groupe du tableau des conteneurs : bacs à sable, ou tours sur le poste. */
export function GroupRow({ children }: { children: string }) {
  return (
    <tr>
      <th colSpan={5} scope="colgroup" className="pt-3 pb-1 text-left">
        <h3 className="text-xs font-semibold tracking-wider text-muted uppercase">{children}</h3>
      </th>
    </tr>
  );
}
