/** Texte de la confirmation qui compte les projets touchés ; les agents déjà lancés gardent leur contexte. */
export function TouchedProjects({ intro, projects }: { intro: string; projects: readonly string[] }) {
  const count = projects.length > 1 ? `${projects.length} projets` : `${projects.length} projet`;
  return (
    <>
      <p>
        {intro} <b className="font-semibold">{count}</b>
        {projects.length > 0 && ` : ${projects.join(', ')}`}.
      </p>
      <p className="text-sm text-muted">Les agents déjà lancés ne sont pas touchés.</p>
    </>
  );
}
