import { FileCodeIcon, LayersIcon } from 'lucide-react';
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from '@/shared/ui/trace';

/** Stack Trace : l'erreur en entier, les appels du projet d'abord, ceux des dépendances repliés. */
export function StackBody({ error, frames }: { error: string; frames: { internal: boolean; line: string }[] }) {
  const own = frames.filter((frame) => !frame.internal);
  const internal = frames.filter((frame) => frame.internal);
  return (
    <div className="flex flex-col gap-2">
      <p className="font-mono text-xs wrap-break-word text-danger">{error}</p>
      <Trace>
        {own.map((frame, index) => (
          // une pile peut répéter un appel
          <TraceLine key={index}>
            <TraceIcon>
              <FileCodeIcon />
            </TraceIcon>
            <TraceTitle className="font-mono text-xs">{frame.line}</TraceTitle>
          </TraceLine>
        ))}
        {internal.length > 0 && (
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceIcon>
                  <LayersIcon />
                </TraceIcon>
                <TraceTitle>
                  {internal.length} {internal.length > 1 ? 'appels internes' : 'appel interne'}
                </TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <ol className="flex flex-col gap-1 font-mono text-xs">
                {internal.map((frame, index) => (
                  // une pile peut répéter un appel
                  <li key={index}>{frame.line}</li>
                ))}
              </ol>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        )}
      </Trace>
    </div>
  );
}
