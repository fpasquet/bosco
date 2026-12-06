'use client';
import { createContext, type ReactNode, useContext } from 'react';
import type { ShellPlace } from './nav-items';

/**
 * Ce que l'application place dans la coquille sans que la coquille le connaisse : le bandeau des mises à jour, la
 * cloche des notifications, les groupes, projets et profils de la barre latérale, l'état des sources en pied, le
 * résumé des conteneurs et leur panneau en bas de page.
 */
export interface ShellSlots {
  /** Bandeau en haut de la page : une mise à jour installée ou disponible */
  banner: ReactNode;
  bell: ReactNode;
  containers: ReactNode;
  dock: ReactNode;
  sidebar: ReactNode;
  status: ReactNode;
}

export const EMPTY_SLOTS: ShellSlots = {
  banner: null,
  bell: null,
  containers: null,
  dock: null,
  sidebar: null,
  status: null,
};

export const ShellSlotsContext = createContext<ShellSlots>(EMPTY_SLOTS);
export const ShellPlaceContext = createContext<ShellPlace>({ kind: 'other' });

/** Place de la page, donnée par la coquille à ce qu'elle contient. */
export function useShellPlace(): ShellPlace {
  return useContext(ShellPlaceContext);
}
