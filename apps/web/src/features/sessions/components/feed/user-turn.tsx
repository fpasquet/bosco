import { RadioTower } from 'lucide-react';
import type { ConversationTurnDto } from '@bosco/domain';
import { Markdown } from '@/shared/components/markdown';
import { Bubble, BubbleContent } from '@/shared/ui/bubble';
import { Message, MessageContent, MessageHeader } from '@/shared/ui/message';
import { TurnTime } from './turn-time';

/** Ta demande : une bulle à droite, en Markdown comme les réponses, chaque retour à la ligne gardé. */
export function UserTurn({ turn }: { turn: ConversationTurnDto }) {
  const text = turn.parts.map((part) => (part.kind === 'text' ? part.text : '')).join('\n');
  return (
    <Message align="end">
      <MessageContent>
        <MessageHeader className="gap-1.5">
          Toi · <TurnTime at={turn.at} />
          {turn.viaChannel && (
            <span className="inline-flex items-center gap-1">
              · <RadioTower aria-hidden className="size-3" /> depuis Bosco
            </span>
          )}
        </MessageHeader>
        <Bubble variant="tinted">
          <BubbleContent>
            <Markdown breaks>{text}</Markdown>
          </BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  );
}
