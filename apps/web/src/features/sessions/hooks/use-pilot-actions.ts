'use client';
import { useQueryClient } from '@tanstack/react-query';
import type { PilotMessageDto, PilotSettingsDto, SuggestionDto } from '@bosco/domain';
import { useNotices } from '@/shared/hooks/use-notices';
import { interruptTurn, changeSettings as saveSettings, sendMessage, suggestions } from '../api/pilot';

/**
 * Ce que la zone de message d'une session envoie à Bosco : un message, ses réglages, l'arrêt du tour et les
 * suggestions de « @ » et « / ». Chaque envoi relit la session ; un échec se dit par un message bref.
 */
export function usePilotActions(sessionId: string) {
  const client = useQueryClient();
  const push = useNotices((state) => state.push);
  const refresh = () => client.invalidateQueries({ queryKey: ['session', sessionId] });
  return {
    /** Un message à la session ; la promesse échoue s'il n'est pas parti, pour le garder dans la zone de saisie */
    send: async (message: PilotMessageDto): Promise<void> => {
      try {
        const status = await sendMessage(sessionId, message);
        await refresh();
        if (status === 'queued') push('Message en attente : il partira à la fin du tour.', 'info');
        if (status === 'channel') push('Message envoyé dans le terminal par le canal de Bosco.', 'success');
      } catch (error) {
        push(error instanceof Error ? error.message : 'Le message n’est pas parti.', 'warning');
        throw error;
      }
    },
    /** Les réglages d'une session pilotée ; la promesse échoue s'ils n'ont pas changé */
    saveSettings: (settings: PilotSettingsDto): Promise<void> =>
      saveSettings(sessionId, settings)
        .then(refresh)
        .catch((error: unknown) => {
          push(error instanceof Error ? error.message : 'Le réglage n’a pas changé.', 'warning');
          throw error;
        }),
    stop: () => {
      interruptTurn(sessionId).catch((error: unknown) =>
        push(error instanceof Error ? error.message : 'Le tour ne s’est pas arrêté.', 'warning'),
      );
    },
    suggest: (kind: 'command' | 'file', query: string): Promise<SuggestionDto[]> =>
      suggestions({ sessionId }, kind, query),
  };
}
