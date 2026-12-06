import { CircleXIcon, ListChecksIcon, LoaderCircleIcon } from 'lucide-react';

/** Icône du résumé des étapes : l'agent y travaille, une étape a échoué, ou tout est fini. */
export function StepSummaryIcon({ failed, running }: { failed: boolean; running: boolean }) {
  if (running) return <LoaderCircleIcon className="animate-spin motion-reduce:animate-none" />;
  return failed ? <CircleXIcon /> : <ListChecksIcon />;
}
