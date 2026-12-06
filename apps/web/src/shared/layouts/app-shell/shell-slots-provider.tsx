'use client';
import type { ReactNode } from 'react';
import { EMPTY_SLOTS, type ShellSlots, ShellSlotsContext } from './shell-context';

/** Remplit les emplacements de la coquille, une fois pour toute l'application. */
export function ShellSlotsProvider({ children, ...slots }: Partial<ShellSlots> & { children: ReactNode }) {
  return <ShellSlotsContext.Provider value={{ ...EMPTY_SLOTS, ...slots }}>{children}</ShellSlotsContext.Provider>;
}
