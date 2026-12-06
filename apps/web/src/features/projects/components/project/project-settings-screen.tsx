'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import type { ProjectDetailDto } from '@bosco/domain';
import { displayPath } from '@/lib/format';
import { SectionSkeleton } from '@/shared/components/section-skeleton';
import { useNotices } from '@/shared/hooks/use-notices';
import { useNow } from '@/shared/hooks/use-now';
import { groupsQuery, inheritedDefaultsQuery, profilesQuery } from '../../api/groups';
import {
  addProjectDomain,
  changeProject,
  projectQuery,
  ProjectRefused,
  projectsOverviewQuery,
  removeProjectDomain,
} from '../../api/projects';
import { useProjectActions } from '../../hooks/use-project-actions';
import { ProjectSettings } from './project-settings';

/** Onglet Réglages d'un projet, relié à Bosco : un changement vaut tout de suite. */
export function ProjectSettingsScreen({ domain = null, id }: { domain?: null | string; id: number }) {
  const client = useQueryClient();
  const push = useNotices((state) => state.push);
  const actions = useProjectActions();
  const now = useNow(60_000);
  const { data: project } = useQuery(projectQuery(id));
  const { data: overview } = useQuery(projectsOverviewQuery);
  const { data: groups } = useQuery(groupsQuery);
  const { data: sources } = useQuery(profilesQuery);
  const { data: inherited } = useQuery({
    ...inheritedDefaultsQuery({ project: project?.path ?? '' }),
    enabled: Boolean(project),
  });
  const [branchError, setBranchError] = useState<null | string>(null);
  const [domainError, setDomainError] = useState<null | string>(null);
  const saved = async (project: ProjectDetailDto) => {
    client.setQueryData(projectQuery(id).queryKey, project);
    await client.invalidateQueries({ queryKey: ['projects', 'overview'] });
    await client.invalidateQueries({ queryKey: ['pilot', 'options'] });
    await client.invalidateQueries({ queryKey: ['pilot', 'defaults'] });
  };
  const domains = useMutation({
    mutationFn: ({ add, domain }: { add: boolean; domain: string }) =>
      add ? addProjectDomain(id, domain) : removeProjectDomain(id, domain),
    onSuccess: async (project: ProjectDetailDto) => {
      setDomainError(null);
      await saved(project);
    },
    onError: (failure, { add }) => {
      const message = failure instanceof ProjectRefused ? failure.message : 'Le domaine n’a pas pu être enregistré.';
      if (add) setDomainError(message);
      else push(message, 'warning');
    },
  });
  const change = useMutation({
    mutationFn: (changes: Parameters<typeof changeProject>[1]) => changeProject(id, changes),
    onSuccess: async (project: ProjectDetailDto) => {
      setBranchError(null);
      await saved(project);
    },
    onError: (failure, changes) => {
      const message = failure instanceof ProjectRefused ? failure.message : 'Le réglage n’a pas pu être enregistré.';
      if (changes.startBranch !== undefined) setBranchError(message);
      else push(message, 'warning');
    },
  });
  if (!project || !overview || !groups) return <SectionSkeleton rows={5} />;
  const named = { id: project.id, name: project.name };
  return (
    <ProjectSettings
      busy={change.isPending || domains.isPending}
      domainError={domainError}
      draftDomain={domain}
      groups={groups}
      inherited={inherited}
      profiles={(sources?.sources ?? []).filter(({ watched }) => watched)}
      now={now}
      project={{ ...project, path: displayPath(project.path, overview.home) }}
      startBranchError={branchError}
      onAddDomain={(domain) => {
        setDomainError(null);
        domains.mutate({ add: true, domain });
      }}
      onRemoveDomain={(domain) => domains.mutate({ add: false, domain })}
      onAddToGroup={(group) => actions.addToGroup(named, group)}
      onNewGroup={() => actions.newGroup([project.id])}
      onDefaults={(defaults) => change.mutate({ defaults })}
      onPlace={(place) => change.mutate({ place })}
      onRemove={() => actions.remove(named)}
      onStartBranch={(startBranch) => {
        setBranchError(null);
        change.mutate({ startBranch });
      }}
    />
  );
}
