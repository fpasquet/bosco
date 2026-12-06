import { HighlightedCode } from '@/shared/components/highlighted-code';
import { TerminalOutput } from '@/shared/components/terminal-output';
import type { StepBody as StepBodyView } from '../../lib/conversation';
import { PlanQueue } from './plan-queue';
import { SearchResults } from './search-results';
import { StackBody } from './stack-body';
import { STEP_OUTPUT } from './step-output';
import { SubagentWork } from './subagent-work';
import { TestsBody } from './tests-body';

export interface StepBodyProps {
  body: StepBodyView;
  /** La session tourne : la tâche en cours du plan tourne aussi */
  live: boolean;
}

/** Ce qu'une étape montre une fois dépliée : sortie, diff, cas de tests, pile d'appels, plan ou sous-agent. */
export function StepBody({ body, live }: StepBodyProps) {
  switch (body.kind) {
    case 'terminal':
      return <TerminalOutput command={body.command} output={body.output} className={STEP_OUTPUT} />;
    case 'tests':
      return <TestsBody command={body.command} output={body.output} tests={body.tests} />;
    case 'stack':
      return <StackBody error={body.error} frames={body.frames} />;
    case 'diff':
      return (
        <HighlightedCode
          code={body.lines.map((line) => line.text).join('\n')}
          language={body.language}
          variants={body.lines.map((line) => line.variant)}
          size="sm"
          className={STEP_OUTPUT}
        />
      );
    case 'code':
      return <HighlightedCode code={body.code} language={body.language} size="sm" className={STEP_OUTPUT} />;
    case 'plan':
      return <PlanQueue todos={body.todos} live={live} />;
    case 'search':
      return <SearchResults links={body.links} />;
    case 'subagent':
      return (
        <SubagentWork
          agentType={body.agentType}
          live={live}
          model={body.model}
          parts={body.parts}
          partial={body.partial}
          prompt={body.prompt}
          result={body.result}
        />
      );
  }
}
