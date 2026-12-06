import { CircleCheckIcon, CircleIcon, LoaderCircleIcon } from 'lucide-react';
import { TraceIcon, TraceLine, TraceTitle } from '@/shared/ui/trace';
import type { Todo } from '../../lib/conversation';

/** Une tâche du plan de l'agent : faite, à faire, ou en cours tant que la session tourne. */
export function TodoLine({ live, todo }: { live: boolean; todo: Todo }) {
  const running = live && todo.status === 'in_progress';
  return (
    <TraceLine status={running ? 'running' : undefined}>
      <TraceIcon>
        {running && <LoaderCircleIcon className="animate-spin motion-reduce:animate-none" />}
        {!running && (todo.status === 'completed' ? <CircleCheckIcon /> : <CircleIcon />)}
      </TraceIcon>
      <TraceTitle className={todo.status === 'in_progress' ? 'text-ink' : undefined}>{todo.content}</TraceTitle>
    </TraceLine>
  );
}
