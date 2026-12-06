import { CheckIcon, CircleDashedIcon, XIcon } from 'lucide-react';
import { TraceIcon, TraceLine, TraceTitle } from '@/shared/ui/trace';
import type { TestCase } from '../../lib/conversation';

/** Un cas de test lu dans la sortie : passé, en échec ou ignoré. */
export function TestLine({ test }: { test: TestCase }) {
  const Icon = { failed: XIcon, passed: CheckIcon, skipped: CircleDashedIcon }[test.status];
  return (
    <TraceLine status={{ failed: 'error' as const, passed: undefined, skipped: 'pending' as const }[test.status]}>
      <TraceIcon>
        <Icon />
      </TraceIcon>
      <TraceTitle>{test.name}</TraceTitle>
    </TraceLine>
  );
}
