# AGENTS.md

Instructions pour les agents qui travaillent dans ce dépôt. La documentation destinée aux humains est dans [`README.md`](README.md), [`CONTRIBUTING.md`](CONTRIBUTING.md) (tickets) et [`specs/README.md`](specs/README.md).

## Langue

- **Toujours répondre en français** à la personne : messages, questions, comptes rendus, résumés de fin de tâche. Le code, les identifiants et les messages de commit restent en anglais.

## Specs : la référence

`specs/` décrit ce que Bosco fait, écran par écran ([`specs/README.md`](specs/README.md)) : specs UI (`specs/ui`) et cahier des charges (`specs/requirements`). Les modifier suit la règle [`specs.md`](.claude/rules/specs.md), chargée dès qu'un fichier de `specs/` est lu : un skill par livrable, PR de specs puis PR de code, statuts, tokens, construction et publication.

- **Question fonctionnelle** : lire seulement la partie utile, d'après la table « Lire le cahier des charges » de [`specs/README.md`](specs/README.md) : écrans et statuts dans `specs/requirements/sources/generated/inventaire.md`, règles RF et écrans dans `specs/requirements/sources/generated/lot-<fonctionnalité>.md`, critères CA dans `specs/requirements/sources/lots/<fonctionnalité>-criteres.md`, décisions DT dans `specs/requirements/sources/60-architecture.md`. Jamais `specs/requirements/requirements.md`, assemblé et trop long, ni `specs/*/site/`. Une maquette se lit dans `specs/ui/sources/<fonctionnalité>/` ou sur [specs.bosco.suitebase.dev](https://specs.bosco.suitebase.dev).
- **Une nouvelle fonctionnalité se maquette d'abord** dans les specs, validée avec la personne dans une PR de specs, avant d'être développée dans une PR de code.
- **Une PR de specs ne touche que `specs/`, une PR de code jamais** : la CI refuse le mélange (`pr-scope.mjs`). La PR de specs se fusionne d'abord.
- **Écart entre le code et les specs** : ne jamais le laisser silencieux. Le trancher avec la personne (le code a raison, les specs ont raison, question ouverte), puis le reporter dans les specs.
- **Fin d'une fonctionnalité ou d'un écran** : le sous-agent `specs-gap-reviewer` confronte le code à ses règles et critères.
- **Tokens** : `apps/web/src/styles/tokens.css` est une copie de `specs/ui/tokens.css` (`make tokens`), jamais modifiée à la main.

## Tickets

Les tickets sont les issues GitHub du dépôt, suivies dans le [projet Bosco](https://github.com/users/fpasquet/projects/15) ; les créer, les prendre et les livrer : [`CONTRIBUTING.md`](CONTRIBUTING.md).

- Lire le ticket en entier, commentaires compris (`gh issue view <n> --comments`). Ses **critères d'acceptation** sont la liste de ce qui doit être fait et vérifié, un par un ; un critère ambigu ou impossible se signale, il ne s'interprète pas.
- Les labels orientent la lecture : le type du ticket (Bug, Feature, Task) dit sa nature, `bug` et `security` son thème ; `domain/<nom>` la fonctionnalité des specs (sa description cite le dossier, le préfixe des règles et l'API) ; `api`, `web`, `desktop`, `mobile`, `docs`, `ci`, `release` ce qui sera touché ; `specs` marque le sous-ticket de specs d'une fonctionnalité, qui la bloque jusqu'à la fusion de la PR de specs.
- Un bug se corrige en commençant par un test qui le reproduit ([`tests.md`](.claude/rules/tests.md)).
- La PR cite le ticket : `Fixes #<n>` s'il est entièrement traité, `Refs #<n>` sinon.
- Le skill `github-tickets` crée, prend, termine et trie les tickets selon ces conventions (statut et priorité dans le projet compris, `--project fpasquet/15`).

## Code

Les conventions sont dans `.claude/rules/`, que Claude Code charge selon les fichiers ouverts. **Avant de modifier du code, lire la règle qui le couvre.**

| Règle                                                | Couvre                                                                                                                                                          |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`general.md`](.claude/rules/general.md)             | Tout le dépôt : nommage, TypeScript, dépendances, configuration, secrets, lint, contrôles avant de rendre la main                                               |
| [`nestjs.md`](.claude/rules/nestjs.md)               | `apps/api` : modules par contexte et leurs quatre couches, domaine, cas d'usage, adaptateurs, erreurs HTTP, validation, MikroORM, flux en direct, anti-patterns |
| [`nextjs.md`](.claude/rules/nextjs.md)               | `apps/web` : organisation, données (TanStack Query, Zustand), textes, accessibilité                                                                             |
| [`design-system.md`](.claude/rules/design-system.md) | `apps/web` : tokens, classes de daisyUI, composants, Storybook, lint des classes                                                                                |
| [`tests.md`](.claude/rules/tests.md)                 | Tests Vitest, scénarios Gherkin de l'API et du web, enregistrements                                                                                             |
| [`specs.md`](.claude/rules/specs.md)                 | `specs/` : skills, PR de specs puis PR de code, statuts, tokens, construction et publication                                                                    |
| [`skills.md`](.claude/rules/skills.md)               | `skills-lock.json` : skills du catalogue `fpasquet/skills`, épinglés, jamais modifiés à la main                                                                 |

## Commandes

Les commandes passent par le Makefile (`make help`) : Node 26 (`.nvmrc`), pnpm 12.

```bash
make install          # dépendances et skills épinglés
make dev              # service en développement sur 4880, interface rechargée à chaud, données dans .data/
make storybook        # http://localhost:6006
make check-affected   # pendant le travail : format, puis lint, types, tests et build des paquets changés
make check            # avant une PR : lint, types, tests et build de tous les paquets (Turborepo)
make e2e              # e2e-api (anglais, en rejeu) puis e2e-web (français, ordinateur et téléphone)
make format-check
make specs            # construit les specs et le cahier des charges (specs/)
make tokens           # après une évolution des tokens dans les specs
make trace            # critères d'acceptation couverts par les tests, par fonctionnalité
```

## Git

- Identité et préférences propres à un poste : `AGENTS.local.md` (non versionné, lu par Claude Code par le lien `CLAUDE.local.md`, lui aussi ignoré).
- [Conventional Commits](https://www.conventionalcommits.org/) en anglais (`feat(sessions): …`, `fix(api): …`, `docs(specs): …`), vérifiés par commitlint (hook `commit-msg` et CI) ; le hook `pre-commit` formate les fichiers indexés avec Prettier.
- **Commits atomiques**, pour simplifier la revue : un changement cohérent par commit, qui compile et passe ses tests ; le code, la copie des tokens ou l'outillage d'un même changement vont ensemble, deux changements indépendants jamais ; ses specs, elles, ont leur propre PR.
- Branches **en anglais**, `<type>/<sujet-en-kebab-case>` : le type est celui des Conventional Commits (`feat`, `fix`, `docs`, `refactor`, `chore`, `ci`, `test`, `perf`, `build`), le sujet dit le changement, sans identifiant des specs (`feat/session-overview`, `fix/usage-table-keyboard`). Le titre d'une PR suit aussi les Conventional Commits, comme un commit ; sa description est en français.
- `git push` et toute écriture distante demandent une confirmation explicite.
