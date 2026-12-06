import { RotateCcw } from 'lucide-react';
import { SectionCard } from '@/shared/components/section-card';
import { Button } from '@/shared/ui/button';
import { APP_NAME } from '@bosco/domain';

/** Réinitialiser Bosco : ce qui est effacé, retiré des profils et arrêté, dit avant tout clic. */
export function ResetCard({ onReset }: { onReset: () => void }) {
  return (
    <SectionCard title={`Réinitialiser ${APP_NAME}`}>
      <p className="text-sm">
        {APP_NAME} revient à son premier lancement. Les dossiers et les sessions de Claude Code ne sont jamais touchés.
      </p>
      <dl className="flex flex-col gap-1.5 text-sm">
        <div className="flex flex-col md:flex-row md:gap-3">
          <dt className="font-medium md:w-36">Effacé</dt>
          <dd className="text-muted">
            Sources, projets et groupes, historique et usage, sessions pilotées, contexte, téléphones appairés, réglages
          </dd>
        </div>
        <div className="flex flex-col md:flex-row md:gap-3">
          <dt className="font-medium md:w-36">Retiré des profils</dt>
          <dd className="text-muted">
            Suivi en direct, canal et serveur de {APP_NAME}, avec leurs réglages d’avant remis
          </dd>
        </div>
        <div className="flex flex-col md:flex-row md:gap-3">
          <dt className="font-medium md:w-36">Arrêté</dt>
          <dd className="text-muted">Bacs à sable, leurs copies supprimées avec les branches non récupérées</dd>
        </div>
      </dl>
      <Button variant="outline" size="sm" className="w-fit text-danger" onClick={onReset}>
        <RotateCcw aria-hidden className="size-4" />
        Réinitialiser {APP_NAME}…
      </Button>
    </SectionCard>
  );
}
