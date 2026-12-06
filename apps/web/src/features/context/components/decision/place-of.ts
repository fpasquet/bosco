/** Onglet Contexte de la page d'un projet, et ses décisions. */
export function placeOf(projectId: number) {
  const context = `/projects/${projectId}/context`;
  return { context, decisions: `${context}/decisions` };
}
