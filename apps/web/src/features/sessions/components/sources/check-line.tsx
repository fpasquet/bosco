import { Check, CircleDashed } from 'lucide-react';

export interface CheckLineProps {
  detail: string;
  done: boolean;
  label: string;
}

/** Une vérification du suivi en direct : faite, ou en attente du signal. */
export function CheckLine({ detail, done, label }: CheckLineProps) {
  return (
    <li className="flex items-start gap-3">
      {done ? (
        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
      ) : (
        <CircleDashed
          aria-hidden
          className="mt-0.5 size-4 shrink-0 animate-spin text-muted motion-reduce:animate-none"
        />
      )}
      <span className="min-w-0">
        <span className="block font-medium">
          {label}
          <span className="sr-only">{done ? ' : fait' : ' : en attente'}</span>
        </span>
        <span className="block text-xs text-muted">{detail}</span>
      </span>
    </li>
  );
}
