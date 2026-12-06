'use client';
import type { ReactNode } from 'react';
import type { ShellPlace } from './nav-items';
import { ShellPlaceContext } from './shell-context';

/** Donne la place de la page à ce que la coquille contient. */
export function ShellPlaceProvider({ children, place }: { children: ReactNode; place: ShellPlace }) {
  return <ShellPlaceContext.Provider value={place}>{children}</ShellPlaceContext.Provider>;
}
