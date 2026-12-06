/** Ce que la branche a de particulier (« active », « départ du projet »), à côté de son nom. */
export function CheckoutBadge({ text }: { text: string }) {
  return <span className="badge shrink-0 badge-soft font-sans badge-sm badge-primary">{text}</span>;
}
