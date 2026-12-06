'use client';
import { useContext } from 'react';
import { type ShellSlots, ShellSlotsContext } from './shell-context';

/** Un emplacement de la coquille : ce que l'application y a placé, ou rien. */
export function ShellSlot({ name }: { name: keyof ShellSlots }) {
  return useContext(ShellSlotsContext)[name];
}
