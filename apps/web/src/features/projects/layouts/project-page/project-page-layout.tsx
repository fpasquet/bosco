import type { ReactNode } from 'react';
import { ProjectHeader, type ProjectHeaderProps } from '../../components/project/project-header';

export interface ProjectPageLayoutProps extends ProjectHeaderProps {
  /** Contenu de l'onglet ouvert */
  children: ReactNode;
}

/** Page d'un projet : l'en-tête et ses onglets autour du contenu de l'onglet ouvert. */
export function ProjectPageLayout({ children, ...header }: ProjectPageLayoutProps) {
  return (
    <div className="flex flex-col gap-4 p-4 md:px-8 md:pt-6">
      <ProjectHeader {...header} />
      {children}
    </div>
  );
}
