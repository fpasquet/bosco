# AGENTS.md

Instructions pour les agents qui travaillent dans ce dépôt. La documentation destinée aux humains est dans [`README.md`](README.md).

## Langue

- **Toujours répondre en français** à la personne : messages, questions, comptes rendus, résumés de fin de tâche. Le code, les identifiants et les messages de commit restent en anglais.

## Specs : la référence

Les specs UI et le cahier des charges de Bosco vivent dans [`specs/`](specs/README.md) : `specs/ui` (skill `specs-ui`) et `specs/requirements` (skill `requirements-doc`). Le code les lit sur place, et n'en reçoit que la copie des tokens (`apps/web/src/styles/tokens.css`), générée par `make tokens` et jamais modifiée à la main.

- **Pour une question fonctionnelle**, lire seulement la partie utile du cahier des charges, d'après la table « Lire le cahier des charges » de [`specs/README.md`](specs/README.md) : écrans et statuts dans `specs/requirements/sources/generated/inventaire.md`, règles RF et écrans dans `specs/requirements/sources/generated/lot-<fonctionnalité>.md`, critères CA dans `specs/requirements/sources/lots/<fonctionnalité>-criteres.md`, décisions DT dans `specs/requirements/sources/60-architecture.md`. Jamais `specs/requirements/requirements.md`, assemblé et trop long. Une maquette se lit dans `specs/ui/sources/<fonctionnalité>/` (jamais dans `specs/ui/site/`, construit) ou sur [specs.bosco.suitebase.dev](https://specs.bosco.suitebase.dev).
- **PR de specs, puis PR de code** : une PR de specs ne touche que `specs/` ; le code part d'une branche créée depuis la branche de specs, dans sa propre PR vers elle, et ne touche jamais `specs/`. `node .claude/skills/specs-ui/scripts/pr-scope.mjs specs` dit ce que touche une branche.
- **Écart entre le code et les specs** : ne jamais le laisser silencieux. Le trancher avec la personne (le code a raison, les specs ont raison, question ouverte), puis le reporter dans `specs/` (skills `specs-ui` et `requirements-doc`, section « Maintenir pendant les développements ») : sur la branche de specs si sa PR est ouverte, sinon dans une PR de specs qui cite la PR de code. Mettre à jour le statut de l'écran (`todo`, `doing`, `change`, `done`, `gap`) dans `specs/ui/sources/<fonctionnalité>/lot.json`, puis `make specs`.
- **Fin d'une fonctionnalité ou d'un écran** : le sous-agent `specs-gap-reviewer` confronte le code à ses règles et critères.
- **Identifiants stables** : écrans (E2), états (E2b), règles (RF-SESS-03), critères (CA-SESS-12) et exigences (NF-13) ne sont jamais renumérotés ni réutilisés.

## Code

Les conventions sont dans `.claude/rules/`, que Claude Code charge selon les fichiers ouverts. **Avant de modifier du code, lire la règle qui le couvre.**

| Règle                                                | Couvre                                                                                                                                                          |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`general.md`](.claude/rules/general.md)             | Tout le dépôt : nommage, TypeScript, dépendances, configuration, secrets, lint, contrôles avant de rendre la main                                               |
| [`nestjs.md`](.claude/rules/nestjs.md)               | `apps/api` : modules par contexte et leurs quatre couches, domaine, cas d'usage, adaptateurs, erreurs HTTP, validation, MikroORM, flux en direct, anti-patterns |
| [`nextjs.md`](.claude/rules/nextjs.md)               | `apps/web` : organisation, données (TanStack Query, Zustand), textes, accessibilité                                                                             |
| [`design-system.md`](.claude/rules/design-system.md) | `apps/web` : tokens, classes de daisyUI, composants, Storybook, lint des classes                                                                                |
| [`tests.md`](.claude/rules/tests.md)                 | Tests Vitest, scénarios Gherkin de l'API et du web, enregistrements                                                                                             |

## Commandes

Les commandes passent par le Makefile (`make help`) : Node 26 (`.nvmrc`), pnpm 12.

```bash
make install          # dépendances et skills épinglés
make dev              # service en développement sur 4880, interface rechargée à chaud, données dans .data/
make storybook        # http://localhost:6006
make check            # lint, types, tests et build (Turborepo)
make e2e              # e2e-api (anglais, en rejeu) puis e2e-web (français, ordinateur et téléphone)
make format-check
make specs            # construit les specs et le cahier des charges (specs/)
make tokens           # après une évolution des tokens dans les specs
```

## Git

- [Conventional Commits](https://www.conventionalcommits.org/) en anglais (`feat(sessions): …`, `fix(api): …`), vérifiés par commitlint (hook `commit-msg`) ; le hook `pre-commit` formate les fichiers indexés avec Prettier.
- **Commits atomiques** : un changement cohérent par commit, qui compile et passe ses tests.
- Branches en anglais, `<type>/<sujet-en-kebab-case>` (`feat/session-overview`), sans identifiant des specs.
- `git push` et toute écriture distante demandent une confirmation explicite.
