'use client';
import type { SessionDto, SessionStateDto } from '@bosco/domain';
import { useIsPhone } from '@/shared/hooks/use-is-phone';
import type { StateBoardCardProps } from './state-board-card';
import { PhoneStateBoard } from './phone-state-board';
import { StateBoardColumn } from './state-board-column';

export interface StateBoardProps extends Pick<StateBoardCardProps, 'actionsOf'> {
  columns: { sessions: SessionDto[]; state: SessionStateDto }[];
  now: Date;
}

/**
 * Vue d'ensemble regroupée par état : une colonne par état, côte à côte sur le poste. Sur téléphone, des puces
 * d'état défilent en haut et une seule colonne s'affiche à la fois.
 */
export function StateBoard(props: StateBoardProps) {
  const phone = useIsPhone();
  if (phone) return <PhoneStateBoard {...props} />;
  return (
    <div className="flex gap-4">
      {props.columns.map((column) => (
        <StateBoardColumn key={column.state} {...column} actionsOf={props.actionsOf} now={props.now} titled />
      ))}
    </div>
  );
}
