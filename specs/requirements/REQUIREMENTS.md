# Cahier des charges · Bosco

Mémoire du cahier des charges. À lire en premier à chaque reprise, à mettre à jour à la fin de chaque étape. Moins de 150 lignes.

## État

- **Artifact** : https://claude.ai/artifact/8ze73zWxiHUVDx99xfQqC4 (aussi dans `requirements.json` → `artifacts.requirements`)
- **Emplacement** : `specs/requirements/` de l'application `fpasquet/bosco` (importé le 06/12/2026 du dépôt de specs `fpasquet/specs`), lu sur place par le code et ses agents : plus d'export vers `docs/requirements/` depuis le 06/12/2026.
- **Découpage** : par fonctionnalités depuis le 06/12/2026 (Sessions, Projets, groupes et contexte, Applications, Réglages), comme les specs ; l'ancienne partie 9 « Lots et estimations » est dans `archive/90-lots.md`.
- **Specs de référence** : extraction du 06/12/2026 (4 fonctionnalités, 68 états d'écran, tous livrés, 1 point ouvert)
- **Prochaine étape** : lot 9 livré (fpasquet/bosco#47, les sessions d'abord, DT-40) ; le retour des tâches est préparé dans la PR brouillon fpasquet/bosco#48, à reprendre sur un bac à sable de session (DT-37). Version 0.36 du 17/11/2026.

## Sources et avancement

| Fichier | Partie | Statut |
|---|---|---|
| `sources/10-presentation.md` | Présentation | rédigé |
| `sources/20-utilisateurs.md` | Utilisateurs | rédigé |
| `sources/lots/*-criteres.md` | Critères d'acceptation | rédigés par fonctionnalité |
| `sources/40-interface.md` | Interface | rédigé |
| `sources/50-exigences-non-fonctionnelles.md` | Exigences NF | rédigé |
| `sources/60-architecture.md` | Architecture | rédigé |
| `sources/70-stack.md` | Stack | rédigé |
| `sources/80-infrastructure.md` | Infrastructure | rédigé |
| `archive/90-lots.md` | Lots et estimations (avant le découpage par fonctionnalités) | archivé |
| `sources/95-risques.md` | Risques | rédigé |
| `sources/99-annexes.md` | Annexes | rédigé |

## Contraintes données par la personne

- Public de la première version : un seul utilisateur, sur son poste. Les équipes viendront après.
- Système : Linux seulement (Ubuntu 24.04), macOS plus tard.
- Développement : exclusivement Claude Code ; le développeur relit, vérifie et valide.
- Échéance : première version utilisable en 2 à 3 jours (cœur du lot 1).
- Claude Code seulement ; GitHub, Jira, Confluence ; Bosco autonome ; aucune application externe de décisions.

## Décisions techniques (DT-xx)

- DT-01 · Dépôt · dépôt dédié, specs déplacées dedans (07/11) · écarté : rester dans le dépôt des POC.
- DT-02 · Processus · service utilisateur + processus worker séparé (07/11) · écarté : un seul processus.
- DT-03 · Worker · écrit à neuf (07/11) · écarté : copie de code existant.
- DT-04 · Données · SQLite local en mode WAL + FTS5 (cadrage) · écarté : base serveur.
- DT-05 · Ingestion · hooks HTTP + lecture des transcripts (revue 07/11).
- DT-06 · Temps réel · bus en mémoire + SSE (cadrage) · écartés : interrogation périodique, WebSocket ; chaque flux commence par un instantané de l'état puis les changements, même canal (essai du 07/11 : lecture REST séparée = événements perdus).
- DT-07 · Autorisations · hook PermissionRequest, testé sur Claude Code 2.1.319 (07/11).
- DT-08 · Isolation · conteneur jetable + services de test, proxy de sortie (07/11) · écartés : bac à sable bubblewrap, sans isolation, Sysbox.
- DT-09 · Accès Claude du worker · abonnement du profil pro, copie temporaire (07/11, décision de l'utilisateur) · écarté : clé d'API.
- DT-10 · Téléphone · réseau local, certificat créé par Bosco, avertissement accepté une fois (07/11, décision de l'utilisateur) · écarté : VPN.
- DT-11 · Pull requests · git + GitHub CLI du poste (07/11).
- DT-12 · Back · NestJS, adaptateur Fastify (07/11, choix de l'utilisateur) · écarté : Fastify seul.
- DT-13 · Web · Next.js hébergé par NestJS, un seul port (07/11, choix de l'utilisateur) · écartés : processus séparé, export statique.
- DT-14 · ORM · MikroORM, pilote SQLite (07/11, choix de l'utilisateur) · écartés : Drizzle, Prisma, TypeORM.
- DT-15 · Back · architecture hexagonale par modules : une seule app serveur `apps/api`, un dossier par contexte (domain, application, infrastructure, interface/http, `<contexte>.module.ts`, `tokens.ts`), worker et commande `bosco` = autres points d'entrée ; `packages/domain` pour les contrats partagés avec le web (07/11, choix de l'utilisateur ; `packages/core` écarté).
- DT-16 · Langage · TypeScript 6.0 (dernière de la branche 6), tout en ESM, Vitest sans Jest (07/11, choix de l'utilisateur) · passage à TS 7 prévu (DT-20).
- DT-17 · Web · TanStack Query pour les données serveur, Zustand pour l'état d'interface, React Hook Form avec son résolveur zod pour les formulaires (ajouté le 07/11), dernières versions (07/11, choix de l'utilisateur) · écartés : Redux, Context seul, formulaires tenus à la main.
- DT-18 · Compilation · TypeScript 6 seul (`tsc -b`), Next.js pour le web (exige `@types/node`), Vitest avec `oxc.decorator` explicite ; pas de CLI NestJS ni de lecture des types par MikroORM, pour faciliter TS 7 (07/11, choix de l'utilisateur) · essai vert : Node 26.13 LTS, pnpm 12.18, TS 6.0.3, NestJS 12.4.0, MikroORM 7.2.8 SQLite, Vitest 5.1.0, Next.js 16.4.5, TanStack Query 5.107, Zustand 5.1 ; même config OK avec `tsc --noEmit` de TS 7.0.2.
- DT-19 · Qualité · ESLint 10 + typescript-eslint 8.72 typé + plugin Next (`settings.next.rootDir`), Prettier 3.9 + eslint-config-prettier, dernières versions (07/11, choix de l'utilisateur) · essai vert avec TS 6.0.3 · écartés : oxlint, Biome.
- DT-20 · Passage à TypeScript 7 · déclencheur : typescript-eslint stable acceptant TS 7.1 (8.72.1 limité à < 6.1 au 26/10 ; TS 7.1 en beta au 20/10), vérifié à chaque lot ; pas de contrôle TS 7 en CI (07/11, choix de l'utilisateur).
- DT-21 · Tests · Vitest (domaine, cas d'usage, adaptateurs) + playwright-bdd 9.2 / Playwright 1.65 en deux suites séparées `e2e/api` (anglais technique) et `e2e/web` (français, `# language: fr` exigé par le plugin Prettier), chacune sa config et son rapport, une instance de Bosco par processus de test, module d'enregistrement maison sur undici (replay, record, update, clean ; JSON lisible par réponse), `page.route` pour le navigateur, prettier-plugin-gherkin + contrôle maison des `.feature`, `@reel` à la demande (07/11, choix de l'utilisateur) · essai vert : API 25/25 en 4,1 s, web 20/20 en 4,3 s · écartés : config commune, Cucumber sous Vitest, gherklin, SnapshotAgent, HAR.
- DT-22 · Monorepo · Turborepo 2.11.10 sur pnpm 12 : `dependsOn ^build`, cache local fondé sur git (`.gitignore` complet obligatoire), entrées séparées pour `e2e:api` et `e2e:web`, `BOSCO_REPLAY` dans l'empreinte, modes record/update/clean en `--force`, cache conservé en CI (07/11, choix de l'utilisateur) · essai vert : second lancement en cache en 10 ms · écartés : cache distant, Nx, scripts pnpm seuls.
- DT-23 · Qualité partagée · `packages/configs` : tsconfig base/node/nest/next, ESLint base/nest/next (typescript-eslint typé, sonarjs, perfectionist, check-file, boundaries 7.4.2, next, react-hooks, jsx-a11y), Vitest base/nest, Prettier ; husky + lint-staged + commitlint ; conception du domaine §6.7 (contextes sessions, devices, tasks, policies, knowledge) et anti-patterns §6.8 (07/11, choix de l'utilisateur) · essai vert, 5 violations refusées, 46 défauts relevés sur le code de l'essai · lot 0 → 1 à 1,5 j (RQ-12, socle complet accepté le 07/11, échéance 3 à 4 j).
- DT-24 · Règles pour les agents · `AGENTS.md` + lien `CLAUDE.md`, `.claude/rules/{general,core,nestjs,nextjs,tests}.md` avec `paths:`, sous-agent `specs-gap-reviewer`, contrôles avant de rendre la main (07/11, choix de l'utilisateur).
- DT-25 · daisyUI · classes de daisyUI 5.7.50 dans les maquettes (`site.json` → `daisyui`) et l'application, thème pointé sur les tokens Atelier clair ; composants shadcn/ui sur Radix qui posent ces classes, Storybook, skill `design-system` au lot 0 (shadcn/Storybook validés le 07/11) (07/11, choix de l'utilisateur) · specs migrées le 07/11.
- DT-26 · Fil complet d'une session · conversation lue à la demande dans le transcript (fin de 8 Mo, puis lignes ajoutées ; journal si le transcript est effacé), sous-agents lus dans leur transcript, plan reconstitué, patterns d'AI Elements (Reasoning, Tool, Terminal, Test Results, Stack Trace, Chain of Thought, Subagent, Queue, Sources) sur `trace`, `code-block`, `message`, `bubble`, Streamdown 2.7.1, Shiki 4.5.0 (thèmes à contraste élevé) (08/11, choix de l'utilisateur)
- DT-27 · Dépôts découverts · dépôt d'une session calculé à l'affichage depuis la racine git notée à la lecture et les réglages E4d (git seulement, worktrees rattachés, dossiers de dépôts, dossiers exclus /tmp, dépôts masqués) ; tâches et contexte : dépôts git affichés, les plus récents d'abord (08/11, choix de l'utilisateur)
- DT-28 · Secrets du worker · copie de l'accès Claude du profil choisi et copie en lecture seule du .npmrc choisi, supprimées à la fin ; domaines des registres autorisés d'office ; jeton npm lisible par l'agent, donc en lecture seule et court (08/11, choix de l'utilisateur)
- DT-29 · Comptes par dépôt · abonnement Claude et compte GitHub propres au dépôt, sinon ceux par défaut ; compte GitHub par jeton passé à la commande (GH_TOKEN), branche en HTTPS, compte actif de gh inchangé (08/11, choix de l'utilisateur)
- DT-30 · Notifications · règle du domaine par type d'événement selon les réglages, table gardée 7 jours, notify-send (icône, priorité, remplacement, « Ouvrir ») ou message bref quand l'onglet est au premier plan (08/11, choix de l'utilisateur)
- DT-31 · Sessions pilotées · un tour par processus `claude -p` en flux JSON, `--resume`, `--permission-prompt-tool stdio` ; close entre deux tours ; hooks muets pendant un tour piloté ; éditeur Tiptap avec mentions (08/11, choix de l'utilisateur)
- DT-32 · Canal de Bosco · serveur de canal `bosco channel` (stdio, `claude/channel`) installé par profil sous le nom `bosco-channel`, flux SSE par session protégé par le secret, texte seulement (08/11, choix de l'utilisateur)
- DT-33 · Applications · coquilles fines : poste Linux (Electron, service en processus enfant ou relié, barre système, notifications natives), Android (Expo, vue web, certificat épinglé par l'empreinte du QR code, trousseau, notifications locales, arrière-plan en option) ; build Android local (08/11, choix de l'utilisateur) ; paquet .deb de l'application du poste avec le service et Node 26, AppImage écarté ; mises à jour par version datée, `make desktop-update`, relance proposée, base plus récente refusée ; pas de mise à jour automatique (09/11)
- DT-34 · Enchaînement dessiné · @xyflow/react 12.12 + @dagrejs/dagre 3.1, nœuds fixes, déplacement, zoom, ajustement à la vue (09/11, choix de l'utilisateur) · écartés : SVG maison, elkjs.
- DT-35 · Mesure des conteneurs · stats ponctuelles de Docker toutes les 5 s sur les conteneurs étiquetés, /proc pour les sessions pilotées, pic noté au journal, nettoyage au démarrage puis toutes les heures (09/11, choix de l'utilisateur).
- DT-40 · Les sessions d'abord · tâches, worker, revue, droits, liens et services de test retirés du code (fpasquet/bosco#47), retour préparé dans #48 ; isolation des bacs à sable en contexte à part ; abonnement Claude par défaut (E11c) ; quota appliqué aux sessions pilotées, portée bac à sable ou aussi poste (RF-SESS-13) ; E19 recentré ; tables gardées sans migration (17/11, choix de l'utilisateur) · écartés : garder les tâches à côté, les supprimer sans PR de retour.

## Hypothèses d'estimation

- Exécution par Claude Code, sessions parallèles possibles ; le développeur relit et recette.
- Unité : journée de relecture et validation humaine, pas jour-homme classique. Base : 40 états, dont 11 fort.
- Inclus : tests automatisés, recette. Exclus : macOS, distribution aux équipes.

## À valider

- Mode d'accès temporaire du worker : copie de `.credentials.json` ou `claude setup-token`.
- Conteneur Bosco : mécanisme exact de la passerelle vers le serveur MCP.
- Essai du parcours téléphone sur le Wi-Fi du bureau.
- Points relevés par les rédacteurs, à reprendre dans les specs : E3b axe fixe de 0 à 8 $ alors qu'un coût peut dépasser 8 $ ; E1a importe 30 jours (ce que Claude Code conserve) ; E13b plafond de 2,00 $ propre au dépôt ; annotations E9d et E13a à renuméroter ; marge de mémoire et durée d'attente réglables.
