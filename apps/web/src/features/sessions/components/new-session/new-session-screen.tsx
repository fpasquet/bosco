'use client';
import { keepPreviousData, useQueries, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import type { CheckoutChoiceDto, GroupDto, SessionDto } from '@bosco/domain';
import { displayPath } from '@/lib/format';
import { PageSkeleton } from '@/shared/components/page-skeleton';
import { groupQuery, groupsQuery } from '../../api/groups';
import { checkoutsQuery, isolationQuery, pilotDefaultsQuery, pilotOptionsQuery, suggestions } from '../../api/pilot';
import { sessionsQuery } from '../../api/sessions';
import { sourcesQuery } from '../../api/sources';
import { useFullAccess } from '../../hooks/use-full-access';
import { useNewSessionActions } from '../../hooks/use-new-session-actions';
import { checkoutChoiceOf, checkoutName, DEFAULT_CHECKOUT, workdirOf } from '../../lib/checkouts';
import { groupProjects, openIn, type OptionProject, projectsOffer, withPrincipal } from '../../lib/new-session';
import { effectiveSettings, NO_CHOICES, type SessionChoices, settingsDefaults } from '../../lib/session-choices';
import { Composer, type ComposerValue, FullAccessDialog } from '../composer';
import { BusyWarnings } from './busy-warnings';
import { CheckoutFields } from './checkout-fields';
import { NewSessionHeader } from './new-session-header';
import { NewSessionSummary } from './new-session-summary';
import { ProfileSelect } from './profile-select';
import { ProjectsField } from './projects-field';
import { SandboxFields } from './sandbox-fields';
import { WhereField } from './where-field';

/** D'où part la nouvelle session : la vue d'ensemble, la page d'un projet ou celle d'un groupe. */
export interface NewSessionOrigin {
  group: null | number;
  project: null | number;
}

/** Fil d'Ariane et retour d'une nouvelle session, selon la page d'où elle part. */
function originOf(
  origin: NewSessionOrigin,
  group: GroupDto | null,
  projects: readonly { id: number; name: string }[],
): { back: string; crumbs: { href: string; label: string }[] } {
  if (group) {
    const back = `/groups/${group.id}/sessions`;
    return {
      back,
      crumbs: [
        { href: '/projects', label: 'Groupes' },
        { href: back, label: group.name },
      ],
    };
  }
  const project = projects.find(({ id }) => id === origin.project);
  if (project) {
    const back = `/projects/${project.id}/sessions`;
    return {
      back,
      crumbs: [
        { href: '/projects', label: 'Projets' },
        { href: back, label: project.name },
      ],
    };
  }
  return { back: '/', crumbs: [] };
}

/** Projets où une session du terminal est encore ouverte : un avertissement chacun, sauf en bac à sable. */
function busyProjects(
  sessions: readonly SessionDto[],
  chosen: readonly OptionProject[],
  sandboxed: boolean,
  dirOf: (project: OptionProject) => string,
): { project: OptionProject; session: SessionDto }[] {
  if (sandboxed) return [];
  return chosen.flatMap((project) => {
    const session = openIn(sessions, project.root, dirOf(project));
    return session ? [{ project, session }] : [];
  });
}

/** Pourquoi le bac à sable est grisé : Docker, ou un projet de la session sans git ; null s'il est possible. */
function sandboxReason(unavailable: null | string, chosen: readonly OptionProject[]): null | string {
  // Un projet sans git ne se copie pas dans un bac à sable : la session tourne alors seulement sur le poste
  const withoutGit = chosen.find(({ git }) => !git);
  return unavailable ?? (withoutGit ? `${withoutGit.name} n’est pas un dépôt git` : null);
}

/**
 * Bac à sable demandé au démarrage : la branche de la session ; d'où part chaque copie vient du choix « Partir de »,
 * sinon de la branche réglée pour le projet, sinon de sa branche courante.
 */
function sandboxChoice(branch: string) {
  return { branch: branch.trim() || null, startBranch: null, startBranches: {} };
}

/** Branche ou worktree choisi pour chaque projet, sauf le défaut, tel que l'API le reçoit. */
function checkoutsChoice(
  chosen: readonly OptionProject[],
  values: Readonly<Record<string, string>>,
): Record<string, CheckoutChoiceDto> {
  return Object.fromEntries(
    chosen.flatMap(({ git, root }) => {
      const choice = git ? checkoutChoiceOf(values[root] ?? DEFAULT_CHECKOUT) : null;
      return choice ? [[root, choice]] : [];
    }),
  );
}

/** Projets d'une session partie d'un groupe (ses projets, le principal en tête) ou d'un projet. */
function originRoots(
  group: GroupDto | undefined,
  projects: readonly OptionProject[],
  project: null | number,
): string[] {
  if (group) return groupProjects(group, projects);
  const found = projects.find(({ id }) => id === project) ?? projects[0];
  return found ? [found.root] : [];
}

/**
 * Nouvelle session : les projets, un seul ou ceux d'un groupe, le principal
 * en tête, et l'abonnement Claude ; où elle tourne (sur le poste ou dans un bac à sable, une copie par projet sur sa
 * propre branche), puis le premier message, avec les réglages du tour dans la barre d'outils, chacun avec son origine
 *. L'accès complet sur le poste se confirme à chaque session. Elle s'ouvre dans Bosco. Partie d'un projet
 * ou d'un groupe, elle le reprend, avec son fil d'Ariane.
 */
export function NewSessionScreen({ origin }: { origin: NewSessionOrigin }) {
  const { data: options } = useQuery(pilotOptionsQuery);
  const { data: group } = useQuery({ ...groupQuery(origin.group ?? 0), enabled: origin.group !== null });
  const { start: open } = useNewSessionActions();
  const fullAccess = useFullAccess();
  const { data: sessions } = useQuery(sessionsQuery);
  const { data: groups } = useQuery(groupsQuery);
  const { data: isolation } = useQuery(isolationQuery);
  // Le dossier du projet s'écrit comme dans le terminal, depuis ~
  const { data: sources } = useQuery(sourcesQuery);
  const [chosenRoots, setChosenRoots] = useState<null | string[]>(null);
  const [chosenGroup, setGroup] = useState<null | { id: number; name: string }>(null);
  const [chosenProfile, setProfile] = useState<null | string>(null);
  const [choices, setChoices] = useState<SessionChoices>(NO_CHOICES);
  // L'accès complet confirmé pour cette session : le démarrage ne le redemande pas
  const [confirmed, setConfirmed] = useState(false);
  const [chosenWhere, setWhere] = useState<'sandbox' | 'workstation' | null>(null);
  const [checkoutValues, setCheckoutValues] = useState<Record<string, string>>({});
  const [branch, setBranch] = useState('');
  // Tant que les projets ne sont pas lus, aucun n'est choisi : les lectures qui en dépendent attendent
  const projects = options?.projects ?? [];
  // Partie d'un groupe, la session prend ses projets, le principal en tête ; d'un projet, ce projet
  const roots = chosenRoots ?? originRoots(group, projects, origin.project);
  const chosen = roots.flatMap((root) => projects.filter((candidate) => candidate.root === root));
  const project = chosen[0] ?? null;
  const others = chosen.slice(1);
  const sessionGroup = chosenRoots === null && group ? group : chosenGroup;
  // « Où elle tourne » reprend le dernier choix fait pour le projet principal
  const where = chosenWhere ?? project?.place ?? 'workstation';
  const sandboxUnavailable = sandboxReason(options?.sandboxUnavailable ?? null, chosen);
  const sandboxed = where === 'sandbox' && !sandboxUnavailable;
  const { data: defaults } = useQuery({
    ...pilotDefaultsQuery({
      group: sessionGroup?.id ?? null,
      profile: chosenProfile,
      project: project?.root ?? null,
      sandbox: sandboxed,
    }),
    enabled: project !== null,
    placeholderData: keepPreviousData,
  });
  // Branches et worktrees des projets git choisis, lus quand ils entrent dans la session
  const checkoutResults = useQueries({
    queries: chosen.filter(({ git }) => git).map(({ root }) => ({ ...checkoutsQuery(root), staleTime: 30_000 })),
  });
  if (!options || (origin.group !== null && !group)) return <PageSkeleton variant="detail" rows={6} />;
  const profile = chosenProfile ?? defaults?.profile.value ?? options.profiles[0]?.path ?? null;
  const settings = effectiveSettings(choices, defaults);
  const gitRoots = chosen.filter(({ git }) => git).map(({ root }) => root);
  const checkoutsOf = (root: string) => checkoutResults[gitRoots.indexOf(root)]?.data;
  const checkoutOf = (candidate: OptionProject) => checkoutValues[candidate.root] ?? DEFAULT_CHECKOUT;
  // Le bac à sable travaille sur ses propres copies : une session du terminal dans le même dossier ne le gêne pas
  const busy = busyProjects(sessions ?? [], chosen, sandboxed, (candidate) =>
    workdirOf(candidate.root, checkoutOf(candidate), checkoutsOf(candidate.root)),
  );
  const changeProjects = (next: string[]) => {
    setChosenRoots(next);
    setProfile(null);
  };
  // La barre d'outils montre les choix : un réglage laissé à null coche « Défaut : … »
  const changeSettings = (next: SessionChoices) => {
    const apply = () => setChoices(next);
    // Sur le poste, choisir l'accès complet demande une confirmation, à chaque session
    if (next.permissionMode === 'bypassPermissions' && settings.permissionMode !== next.permissionMode && !sandboxed)
      fullAccess.ask(() => {
        apply();
        setConfirmed(true);
      });
    else apply();
  };
  const start = async (value: ComposerValue) => {
    if (!project) return;
    await open({
      ...value,
      group: sessionGroup?.id ?? null,
      profile,
      project: project.root,
      projects: others.map(({ root }) => root),
      settings: choices,
      checkouts: checkoutsChoice(chosen, checkoutValues),
      sandbox: sandboxed ? sandboxChoice(branch) : null,
    });
  };
  // Un accès complet venu d'un réglage par défaut se confirme aussi au démarrage, sauf en bac à sable
  const submit = (value: ComposerValue) =>
    settings.permissionMode === 'bypassPermissions' && !sandboxed && !confirmed
      ? fullAccess.askBeforeStart(() => start(value))
      : start(value);
  const crumbs = originOf(origin, group ?? null, options.projects);
  const offer = projectsOffer(groups ?? [], options.projects, roots);
  const general = isolation ? [...isolation.domains.locked, ...isolation.domains.added] : [];
  return (
    <div className="flex flex-col gap-5 p-4 md:px-8 md:pt-6">
      <NewSessionHeader start={crumbs} group={sessionGroup?.name ?? null} principal={project?.name ?? null} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 md:col-span-2">
          {project ? (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex min-w-0 flex-col gap-1.5">
                  <ProjectsField
                    chosen={chosen}
                    group={sessionGroup ? { id: sessionGroup.id, name: sessionGroup.name } : null}
                    offer={offer}
                    onAdd={(root) => changeProjects([...roots, root])}
                    onChooseGroup={(next) => {
                      changeProjects(groupProjects(next, options.projects));
                      setGroup({ id: next.id, name: next.name });
                    }}
                    onDropGroup={() => {
                      setChosenRoots(roots);
                      setGroup(null);
                      setProfile(null);
                    }}
                    onPrincipal={(root) => changeProjects(withPrincipal(roots, root))}
                    onRemove={(root) => changeProjects(roots.filter((candidate) => candidate !== root))}
                  />
                  <span className="truncate font-mono text-xs text-muted">
                    {displayPath(project.root, sources?.home ?? '')}
                    {project.branch && ` · ${project.branch}`}
                    {project.changes ? ` · ${project.changes} modifiés` : ''}
                  </span>
                </div>
                <ProfileSelect
                  defaults={defaults}
                  profile={profile}
                  profiles={options.profiles}
                  unavailable={options.unavailableProfiles}
                  onChange={setProfile}
                />
              </div>
              <WhereField where={where} unavailable={sandboxUnavailable} onChoose={setWhere} />
              <CheckoutFields
                checkoutsOf={checkoutsOf}
                chosen={chosen}
                sandboxed={sandboxed}
                values={checkoutValues}
                onChange={(root, value) => setCheckoutValues({ ...checkoutValues, [root]: value })}
              />
              {sandboxed && <SandboxFields branch={branch} chosen={chosen} onBranch={setBranch} />}
              <BusyWarnings busy={busy} named={chosen.length > 1} />
              <Composer
                label="Premier message"
                placeholder="Que doit faire l’agent ?"
                settings={choices}
                defaults={settingsDefaults(defaults)}
                onSettingsChange={changeSettings}
                onSubmit={submit}
                suggest={(kind, query) => suggestions({ profile, project: project.root }, kind, query)}
                submitLabel="Démarrer"
                minRows={4}
              />
            </>
          ) : (
            <p className="rounded-card border border-line bg-surface p-4 text-muted">
              Aucun projet connu : Bosco découvre les projets par les sessions des profils surveillés.
            </p>
          )}
        </div>
        <NewSessionSummary
          branch={branch}
          checkout={project ? checkoutName(checkoutOf(project), checkoutsOf(project.root)) : null}
          chosen={chosen}
          general={general}
          sandboxed={sandboxed}
        />
      </div>
      <FullAccessDialog
        open={fullAccess.open}
        project={project?.name ?? ''}
        onCancel={fullAccess.cancel}
        onConfirm={fullAccess.confirm}
        onSandbox={
          sandboxUnavailable
            ? undefined
            : () => {
                // En bac à sable, l'accès complet ne demande rien : le formulaire passe au bac à sable en le gardant
                setChoices({ ...choices, permissionMode: 'bypassPermissions' });
                setWhere('sandbox');
                fullAccess.cancel();
              }
        }
      />
    </div>
  );
}
