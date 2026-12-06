import type { ConversationStepDto } from '@bosco/domain';
import { Trace } from '@/shared/ui/trace';
import { stepView } from '../../lib/conversation';
import { ReasoningStep } from './reasoning-step';
import { ToolStep } from './tool-step';

/** Étapes de l'agent l'une sous l'autre : ses réflexions et ses outils. */
export function StepList({ live, steps }: { live: boolean; steps: ConversationStepDto[] }) {
  return (
    <Trace>
      {steps.map((step) =>
        step.kind === 'reasoning' ? (
          <ReasoningStep key={`r-${step.at}`} seconds={step.seconds} text={step.text} />
        ) : (
          <ToolStep key={step.id} view={stepView(step, live)} live={live} />
        ),
      )}
    </Trace>
  );
}
