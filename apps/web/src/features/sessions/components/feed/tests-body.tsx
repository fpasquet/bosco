import { TerminalOutput } from '@/shared/components/terminal-output';
import { Trace } from '@/shared/ui/trace';
import type { TestCase } from '../../lib/conversation';
import { STEP_OUTPUT } from './step-output';
import { TestLine } from './test-line';

/** Test Results : les cas lus dans la sortie, en échec d'abord, puis la sortie complète. */
export function TestsBody({ command, output, tests }: { command: string; output: string; tests: TestCase[] }) {
  const ordered = [...tests].sort((a, b) => Number(b.status === 'failed') - Number(a.status === 'failed'));
  return (
    <div className="flex flex-col gap-3">
      {ordered.length > 0 && (
        <Trace>
          {ordered.map((test, index) => (
            // deux cas peuvent porter le même nom
            <TestLine key={index} test={test} />
          ))}
        </Trace>
      )}
      <TerminalOutput command={command} output={output} className={STEP_OUTPUT} />
    </div>
  );
}
