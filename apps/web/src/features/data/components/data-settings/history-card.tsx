import { History, LoaderCircle } from 'lucide-react';
import type { DataDto, HistoryPeriodDto } from '@bosco/domain';
import { SectionCard } from '@/shared/components/section-card';
import { Segmented } from '@/shared/ui/segmented';
import { APP_NAME } from '@bosco/domain';
import { count, names, shortDate } from '../../lib/format';
import { HistoryLine } from './history-line';

export interface HistoryCardProps {
  busy: boolean;
  data: DataDto;
  onChooseHistory: (period: HistoryPeriodDto) => void;
  /** Sur le téléphone : la période et les sessions se lisent seulement */
  readOnly?: boolean;
}

const PERIODS = [
  { value: '30-days', label: '30 derniers jours' },
  { value: 'all', label: 'Tout l’historique' },
] as const;

const PERIOD_LABELS: Record<HistoryPeriodDto, string> = { '30-days': '30 derniers jours', all: 'Tout l’historique' };

/** Ce que « Tout l'historique » ajouterait : les sessions plus anciennes encore dans les profils surveillés. */
function olderLine({ profiles, sessions }: DataDto['history']['older']): string {
  const where = `${profiles.length > 1 ? 'les profils' : 'le profil'} ${names(profiles)}`;
  if (sessions === 1) return `1 session plus ancienne est encore dans ${where} : « Tout l’historique » l’ajoute.`;
  return `${sessions.toLocaleString('fr')} sessions plus anciennes sont encore dans ${where} : « Tout l’historique » les ajoute.`;
}

/** Historique importé : la période, ce que Bosco a déjà lu, et ce que « Tout l'historique » ajouterait. */
export function HistoryCard({ busy, data, onChooseHistory, readOnly = false }: HistoryCardProps) {
  const { history } = data;
  const oldest = history.oldestSessionAt ? shortDate(history.oldestSessionAt) : null;
  if (readOnly)
    return (
      <SectionCard title="Historique importé">
        <dl className="flex flex-col gap-2 text-sm">
          <HistoryLine label="Période importée">{PERIOD_LABELS[history.period]}</HistoryLine>
          <HistoryLine label="Sessions importées">{history.sessions.toLocaleString('fr')}</HistoryLine>
          {oldest && <HistoryLine label="La plus ancienne">{oldest}</HistoryLine>}
        </dl>
      </SectionCard>
    );
  return (
    <SectionCard title="Historique importé">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
        <div className="min-w-0 flex-1">
          <p className="font-medium">Période importée</p>
          <p className="text-xs text-muted">
            Les sessions des profils surveillés que {APP_NAME} lit dans l’historique.
          </p>
        </div>
        <Segmented
          label="Période importée"
          value={history.period}
          options={PERIODS}
          onChange={(period) => !busy && period !== history.period && onChooseHistory(period)}
        />
      </div>
      <p className="flex items-center gap-2 text-sm">
        <History aria-hidden className="size-4 shrink-0 text-muted" />
        {count(history.sessions, 'session importée', 'sessions importées')}
        {oldest && ` · la plus ancienne du ${oldest}`}
      </p>
      {history.importing && (
        <p role="status" className="flex items-center gap-2 text-sm text-muted">
          <LoaderCircle aria-hidden className="size-4 shrink-0 animate-spin motion-reduce:animate-none" />
          Lecture des sessions plus anciennes en cours…
        </p>
      )}
      {!history.importing && history.period === '30-days' && history.older.sessions > 0 && (
        <p className="text-xs text-muted">{olderLine(history.older)}</p>
      )}
    </SectionCard>
  );
}
