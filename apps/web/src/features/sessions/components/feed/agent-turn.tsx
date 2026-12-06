import { Fragment } from 'react';
import type { ConversationTurnDto } from '@bosco/domain';
import { Message, MessageContent, MessageHeader } from '@/shared/ui/message';
import type { Todo } from '../../lib/conversation';
import type { SandboxRefusalsProps } from './sandbox-refusals';
import { sourcesOf } from '../../lib/conversation';
import { type RefusalLine, splitAtRefusals } from '../../lib/refusals';
import { AgentParts } from './agent-parts';
import { PlanQueue } from './plan-queue';
import { SandboxRefusal } from './sandbox-refusal';
import { SourcesList } from './sources-list';
import { TurnTime } from './turn-time';

export interface AgentTurnProps {
  current: boolean;
  live: boolean;
  /** État du plan de l'agent à la fin de ce tour, quand il l'a changé (Queue) */
  plan?: Todo[];
  refusals?: RefusalLine[];
  refusalsProject?: SandboxRefusalsProps['project'];
  turn: ConversationTurnDto;
}

/** Le tour de l'agent : ses réponses en Markdown, entre elles ses étapes, puis les pages consultées (Sources). */
export function AgentTurn({ current, live, plan, refusals = [], refusalsProject = null, turn }: AgentTurnProps) {
  const sources = sourcesOf(turn.parts);
  const segments = splitAtRefusals(turn.parts, refusals);
  return (
    <Message>
      <MessageContent>
        <MessageHeader className="gap-1.5 px-0">
          Agent · <TurnTime at={turn.at} />
        </MessageHeader>
        {segments.map((segment, index) => (
          // Les refus d'un tour ne changent pas d'ordre : leur position est leur identité
          <Fragment key={index}>
            <AgentParts parts={segment.parts} live={live} current={current && index === segments.length - 1} />
            {segment.refusal && <SandboxRefusal {...segment.refusal} project={refusalsProject} />}
          </Fragment>
        ))}
        {plan && plan.length > 0 && <PlanQueue todos={plan} live={live && current} />}
        {sources.length > 0 && <SourcesList sources={sources} />}
      </MessageContent>
    </Message>
  );
}
