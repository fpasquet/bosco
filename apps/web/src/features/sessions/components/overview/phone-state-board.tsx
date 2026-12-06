'use client';
import { useRef, useState } from 'react';
import type { SessionStateDto } from '@bosco/domain';
import { cn } from '@/lib/cn';
import type { StateBoardProps } from './state-board';
import { COLUMN_TITLES, StateBoardColumn } from './state-board-column';

/** Teinte de la puce choisie : celle de l'état, comme ses badges ; les autres puces restent discrètes. */
const CHIP_TONES: Partial<Record<SessionStateDto, string>> = {
  running: 'bg-info-soft text-info',
  waiting: 'bg-warning-soft text-warning',
};

/** Balayage horizontal, en pixels, au-delà duquel on passe à la colonne voisine. */
const SWIPE_PX = 48;

/** Sur téléphone : des puces d'état en haut, une seule colonne à la fois, et un balayage qui passe à la voisine. */
export function PhoneStateBoard({ actionsOf, columns, now }: StateBoardProps) {
  const first = columns.findIndex((column) => column.sessions.length > 0);
  const [index, setIndex] = useState(Math.max(0, first));
  const start = useRef<null | number>(null);
  const column = columns[Math.min(index, columns.length - 1)];
  return (
    <div className="flex flex-col gap-3">
      <div aria-label="Colonnes" className="-mx-4 flex gap-2 overflow-x-auto px-4">
        {columns.map(({ sessions, state }, position) => (
          <button
            key={state}
            type="button"
            aria-pressed={position === index}
            className={cn(
              'btn shrink-0 font-medium btn-sm',
              position === index
                ? ['border-transparent', CHIP_TONES[state] ?? 'bg-surface-alt text-ink']
                : 'border-line btn-outline text-muted',
            )}
            onClick={() => setIndex(position)}
          >
            {COLUMN_TITLES[state]} · {sessions.length}
          </button>
        ))}
      </div>
      <div
        onTouchStart={(event) => {
          start.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          const end = event.changedTouches[0]?.clientX;
          if (start.current === null || end === undefined) return;
          const distance = end - start.current;
          start.current = null;
          if (Math.abs(distance) < SWIPE_PX) return;
          setIndex((current) => Math.min(columns.length - 1, Math.max(0, current + (distance < 0 ? 1 : -1))));
        }}
      >
        {column && <StateBoardColumn {...column} actionsOf={actionsOf} now={now} titled={false} />}
      </div>
    </div>
  );
}
