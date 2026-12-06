'use client';
import { Database } from 'lucide-react';
import type { DataDto, HistoryPeriodDto } from '@bosco/domain';
import { SectionCard } from '@/shared/components/section-card';
import { APP_NAME } from '@bosco/domain';
import { displayPath, fileSize } from '../../lib/format';
import { HistoryCard } from './history-card';
import { ResetCard } from './reset-card';

export interface DataSettingsProps {
  busy: boolean;
  data: DataDto;
  onChooseHistory: (period: HistoryPeriodDto) => void;
  onReset: () => void;
  /** Sur le téléphone : lecture seule, sans choix de la période ni réinitialisation */
  readOnly?: boolean;
}

/**
 * Réglages › Données : la période importée depuis les profils, la base de Bosco et sa réinitialisation. Sur le
 * téléphone, la période, les sessions et la base se lisent seulement.
 */
export function DataSettings({ busy, data, onChooseHistory, onReset, readOnly = false }: DataSettingsProps) {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      {!readOnly && <p className="text-sm text-muted">Ce que {APP_NAME} garde de tes sessions, et où.</p>}
      <HistoryCard busy={busy} data={data} onChooseHistory={onChooseHistory} readOnly={readOnly} />
      <SectionCard title={`Base de ${APP_NAME}`}>
        <div className="flex items-center gap-3">
          <Database aria-hidden className="size-4 shrink-0 text-muted" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-mono text-sm">{displayPath(data.database.dataDir, data.home)}</p>
            {!readOnly && (
              <p className="text-xs text-muted">
                Sessions lues, projets, groupes, contexte, réglages et copies des bacs à sable.
              </p>
            )}
          </div>
          <p className="shrink-0 font-mono text-sm">{fileSize(data.database.bytes)}</p>
        </div>
      </SectionCard>
      {readOnly ? (
        <p className="rounded-card border border-line bg-surface-alt px-4 py-3 text-xs text-muted">
          Modifiable depuis le poste. La réinitialisation de {APP_NAME} aussi.
        </p>
      ) : (
        <ResetCard onReset={onReset} />
      )}
    </div>
  );
}
