import type { ProjectCheckoutsDto } from '@bosco/domain';
import type { OptionProject } from '../../lib/new-session';
import { checkoutOptions, DEFAULT_CHECKOUT, sandboxHint, uncopied, workstationHint } from '../../lib/checkouts';
import { CheckoutSelect } from './checkout-select';

/** Branches et worktrees des projets choisis, lus à la demande, par racine. */
export type CheckoutsOf = (root: string) => ProjectCheckoutsDto | undefined;

export interface CheckoutFieldsProps {
  checkoutsOf: CheckoutsOf;
  chosen: OptionProject[];
  onChange: (root: string, value: string) => void;
  sandboxed: boolean;
  values: Readonly<Record<string, string>>;
}

/**
 * Branche ou worktree de chaque projet de la session : sur le poste, où elle travaille ; en bac à sable, d'où part sa
 * copie. Par défaut, la branche active ; un seul projet a son champ, plusieurs un tableau, la copie en bac à sable.
 */
export function CheckoutFields({ checkoutsOf, chosen, onChange, sandboxed, values }: CheckoutFieldsProps) {
  const label = sandboxed ? 'Partir de' : 'Branche ou worktree';
  const withGit = chosen.filter(({ git }) => git);
  const [principal] = withGit;
  if (!principal) return null;
  const valueOf = (project: OptionProject) => values[project.root] ?? DEFAULT_CHECKOUT;
  if (chosen.length === 1) {
    const options = checkoutOptions(principal, checkoutsOf(principal.root), sandboxed);
    const value = valueOf(principal);
    return (
      <div className="flex min-w-0 flex-col gap-1.5 sm:max-w-xl">
        <label htmlFor="session-checkout" className="text-sm font-medium">
          {label}
        </label>
        <CheckoutSelect
          id="session-checkout"
          describedBy="session-checkout-help"
          options={options}
          value={value}
          onChange={(next) => onChange(principal.root, next)}
        />
        <p id="session-checkout-help" className="text-xs text-muted">
          {sandboxed
            ? sandboxHint(value, checkoutsOf(principal.root), options, principal.changes)
            : workstationHint(value, checkoutsOf(principal.root))}
        </p>
      </div>
    );
  }
  return (
    <div className="overflow-x-auto rounded-control border border-line">
      <table className="table table-sm">
        <caption className="sr-only">Branche ou worktree de chaque projet</caption>
        <thead className="text-xs text-muted">
          <tr>
            <th className="font-medium whitespace-nowrap">Projet</th>
            <th className="w-full font-medium">{label}</th>
            {sandboxed && <th className="font-medium">Copie</th>}
          </tr>
        </thead>
        <tbody>
          {chosen.map((project) => (
            <tr key={project.root}>
              <td className="whitespace-nowrap">{project.name}</td>
              <td>
                {project.git ? (
                  <CheckoutSelect
                    size="sm"
                    className="min-w-64"
                    ariaLabel={`${label}, pour ${project.name}`}
                    options={checkoutOptions(project, checkoutsOf(project.root), sandboxed)}
                    value={valueOf(project)}
                    onChange={(next) => onChange(project.root, next)}
                  />
                ) : (
                  <span className="text-xs text-muted">sans git : son dossier</span>
                )}
              </td>
              {sandboxed && (
                <td className="text-xs whitespace-nowrap text-muted">{uncopied(project.changes) ?? '—'}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
