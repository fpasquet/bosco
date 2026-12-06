'use client';
import { Check, History, Radar, SquareTerminal } from 'lucide-react';
import { useState } from 'react';
import type { HistoryPeriodDto, ProfileCandidateDto } from '@bosco/domain';
import { Button } from '@/shared/ui/button';
import { Segmented } from '@/shared/ui/segmented';
import { APP_NAME } from '@bosco/domain';
import { displayPath, projects, sinceNow } from '../../lib/format';

/** Sessions passées importées : les 30 derniers jours d'office, ou tout ce que gardent les profils cochés. */
const HISTORY_OPTIONS = [
  { value: '30-days', label: 'les 30 derniers jours' },
  { value: 'all', label: 'tout l’historique' },
] as const;

interface ProfileChoiceProps {
  candidates: ProfileCandidateDto[];
  home: string;
  /** Surveille les profils cochés ; un échec s'affiche sous le bouton */
  onWatch: (paths: string[], history: HistoryPeriodDto) => Promise<unknown>;
}

/**
 * Choix des profils au premier lancement : tous cochés d'office ; rien n'est lu avant « Surveiller ces profils »,
 * l'aperçu ne vient que des noms et dates des fichiers.
 */
export function ProfileChoice({ candidates, home, onWatch }: ProfileChoiceProps) {
  const [selected, setSelected] = useState(() => new Set(candidates.map((candidate) => candidate.path)));
  const [history, setHistory] = useState<HistoryPeriodDto>('30-days');
  const [sending, setSending] = useState<'failed' | 'idle' | 'pending'>('idle');
  const watch = () => {
    setSending('pending');
    onWatch([...selected], history).then(
      () => setSending('idle'),
      () => setSending('failed'),
    );
  };
  const now = new Date();
  const toggle = (path: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  const count = candidates.length;

  return (
    <section aria-labelledby="profiles-title" className="w-full rounded-card border border-line bg-surface shadow-card">
      <div className="px-6 pt-6">
        <span className="grid size-10 place-items-center rounded-control bg-primary-soft text-primary">
          <Radar aria-hidden className="size-5" />
        </span>
        <h2 id="profiles-title" className="mt-3 font-display text-lg font-semibold">
          {APP_NAME} a trouvé {count} {count > 1 ? 'profils' : 'profil'} Claude Code sur ce poste
        </h2>
        <p className="mt-1 text-muted">
          Choisis ceux à surveiller. Tu pourras en ajouter ou en retirer à tout moment dans les sources.
        </p>
      </div>
      <ul className="mx-6 mt-4 divide-y divide-line rounded-card border border-line">
        {candidates.map((candidate) => {
          const path = displayPath(candidate.path, home);
          const last = candidate.lastSessionAt
            ? ` · dernière session ${sinceNow(new Date(candidate.lastSessionAt), now)}`
            : '';
          return (
            <li key={candidate.path}>
              <label className="flex cursor-pointer items-center gap-3 px-4 py-3">
                <input
                  type="checkbox"
                  className="checkbox checkbox-xs checkbox-primary"
                  checked={selected.has(candidate.path)}
                  onChange={() => toggle(candidate.path)}
                />
                <span className="grid size-7 shrink-0 place-items-center rounded-control bg-surface-alt text-muted">
                  <SquareTerminal aria-hidden className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono font-medium break-all">{path}</span>
                  <span className="block text-xs text-muted">
                    {projects(candidate.projectCount)}
                    {last}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-col gap-1.5 px-6 pt-4 text-xs text-muted md:flex-row md:items-center md:gap-3">
        <p className="flex items-center gap-2">
          <History aria-hidden className="size-3.5 shrink-0" />
          Importer dans l’historique
        </p>
        <Segmented
          label="Importer dans l’historique"
          value={history}
          onChange={setHistory}
          options={HISTORY_OPTIONS}
          className="max-md:w-full max-md:*:flex-1"
        />
      </div>
      <div className="flex items-center gap-3 px-6 pt-4 pb-6">
        <Button disabled={sending === 'pending'} onClick={watch}>
          <Check aria-hidden className="size-4" />
          Surveiller ces profils
        </Button>
        {sending === 'failed' ? (
          <p role="alert" className="text-sm text-danger">
            Les profils n’ont pas pu être enregistrés. Réessaie.
          </p>
        ) : null}
      </div>
    </section>
  );
}
