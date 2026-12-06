import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type { StartSessionDto } from '@bosco/domain';
import { useNotices } from '@/shared/hooks/use-notices';
import { startSession } from '../api/pilot';

/** Actions de la nouvelle session : la démarrer, puis l'ouvrir ; un refus de Bosco s'affiche en message bref. */
export function useNewSessionActions(): { start: (input: StartSessionDto) => Promise<void> } {
  const router = useRouter();
  const client = useQueryClient();
  const push = useNotices((state) => state.push);
  return {
    start: async (input) => {
      try {
        const sessionId = await startSession(input);
        await client.invalidateQueries({ queryKey: ['sessions'] });
        router.push(`/sessions/${sessionId}`);
      } catch (error) {
        push(error instanceof Error ? error.message : 'La session n’a pas démarré.', 'warning');
        throw error;
      }
    },
  };
}
