import { Fragment } from 'react';
import type { ConversationTurnDto, SessionConversationDto } from '@bosco/domain';
import type { SandboxRefusalsProps } from './sandbox-refusals';
import { planOf } from '../../lib/conversation';
import { placeRefusals, type Refusal } from '../../lib/refusals';
import { AgentTurn } from './agent-turn';
import { AutoModeSuspended, type AutoModeSuspension } from './auto-mode-suspended';
import { SandboxRefusal } from './sandbox-refusal';
import { UserTurn } from './user-turn';

export interface ConversationViewProps {
  conversation: SessionConversationDto;
  /** La session tourne : l'outil sans résultat est en cours, et non interrompu */
  live: boolean;
  /** Suspensions d'« Approuver pour moi » du journal, placées à leur heure entre les tours */
  notices?: AutoModeSuspension[];
  /** Sorties réseau refusées d'un bac à sable, placées à leur heure dans le tour de l'agent */
  refusals?: { list: readonly Refusal[]; project: SandboxRefusalsProps['project'] };
}

/**
 * Fil complet d'une session, sur les patterns d'AI Elements : tes demandes en bulles (Message), les réponses de
 * l'agent en Markdown, ses réflexions (Reasoning) et ses outils (Tool, Terminal, Test Results, Stack Trace, Task).
 */
export function ConversationView({ conversation, live, notices = [], refusals }: ConversationViewProps) {
  const { plans, turns } = planOf(conversation.turns);
  const placed = placeRefusals(turns, refusals?.list ?? []);
  const project = refusals?.project ?? null;
  const last = turns.at(-1);
  // Une suspension vient avant le premier tour commencé après elle
  const before = (turn: ConversationTurnDto) =>
    notices.filter(
      (notice) => notice.at < turn.at && !turns.some((other) => other.at < turn.at && notice.at < other.at),
    );
  const after = notices.filter((notice) => !turns.some((turn) => notice.at < turn.at));
  return (
    <div className="flex flex-col gap-5">
      {conversation.partial && (
        <p className="text-xs text-muted">Longue session : seuls ses derniers échanges sont affichés.</p>
      )}
      {turns.map((turn) => (
        <Fragment key={turn.id}>
          {before(turn).map((notice) => (
            <AutoModeSuspended key={notice.seq} suspended={notice} />
          ))}
          {turn.role === 'user' ? (
            <UserTurn turn={turn} />
          ) : (
            <AgentTurn
              turn={turn}
              live={live}
              current={live && turn === last}
              plan={plans.get(turn.id)}
              refusals={placed.byTurn.get(turn.id)}
              refusalsProject={project}
            />
          )}
        </Fragment>
      ))}
      {after.map((notice) => (
        <AutoModeSuspended key={notice.seq} suspended={notice} />
      ))}
      {placed.rest.map((line) => (
        <SandboxRefusal key={line.host} {...line} project={project} />
      ))}
    </div>
  );
}
