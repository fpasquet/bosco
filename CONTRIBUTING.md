# Contribuer

Comment créer un ticket, le prendre et le livrer. Les règles du code et des specs sont dans [`AGENTS.md`](AGENTS.md) et [`.claude/rules/`](.claude/rules/) ; ce que fait Bosco, écran par écran, dans les [specs](https://specs.bosco.suitebase.dev) (réservées aux contributeurs).

Avec Claude Code, le skill `github-tickets` (installé par `make install`) fait ces gestes selon ce guide : « ouvre un ticket : … », « je prends le #42 », « j'ai fini le #42, prépare la PR », « trie le backlog ». Il annonce chaque écriture sur GitHub et attend ton accord.

## Créer un ticket

1. Chercher d'abord un ticket qui existe déjà, ouvert ou fermé.
2. Choisir le modèle : **Bug**, **Fonctionnalité**, **Sécurité** ou **Tâche technique**. Le modèle pose le type du ticket (Bug, Feature, Task) et, pour un bug ou une faille, son label.
3. Titre en anglais, qui dit le problème ou le changement ; texte en français.
4. Remplir les **critères d'acceptation**, un par ligne : ils sont repris un par un pour vérifier le travail.
5. Ajouter les labels du domaine et de ce qui sera touché (tableau ci-dessous), s'ils sont connus ; le tri les complète sinon, avec la priorité.
6. Une fonctionnalité qui change les specs (nouvel écran, nouvel état ou nouvelle règle) reçoit un **sous-ticket de specs** : modèle **Tâche technique**, titre `Specs: <sujet>`, labels `specs` et domaine, critères sur ce qui doit être maquetté et décidé. Il **bloque** la fonctionnalité (`gh issue create --parent <n> --blocking <n>`) ; la PR de specs le ferme (`Fixes #…`).

Aucun secret dans un ticket, ni transcript copié : au plus les 4 derniers caractères d'un jeton ou d'une clé. Une faille suit [`SECURITY.md`](SECURITY.md).

## Labels

| Famille        | Labels                                                                                | Pour quoi                                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Thème          | `bug`, `security`                                                                     | un bug, une faille ; posés par le modèle du ticket                                                                               |
| Domaine        | `domain/sessions`, `domain/tasks`, `domain/context`, `domain/apps`, `domain/settings` | la fonctionnalité des specs : sa description cite le dossier `specs/ui/sources/<fonctionnalité>`, le préfixe des règles et l'API |
| Partie touchée | `api`, `web`, `desktop`, `mobile`, `docs`, `ci`, `release`, `specs`                   | ce que la correction modifiera ; `specs` : sous-ticket de specs, fermé par une PR de specs                                       |
| Autres         | `accessibility`, `good first issue`, `help wanted`, `question`                        | un défaut d'accessibilité (NF-18), un bon premier ticket, une aide demandée, une question                                        |

Le type d'un ticket passe par son type GitHub (Bug, Feature, Task), sa priorité par le champ **Priority** du projet. Un doublon ou un ticket refusé se ferme avec la raison « not planned ».

## Le projet

Les tickets sont suivis dans le [projet Bosco](https://github.com/users/fpasquet/projects/15) (`--project fpasquet/15` pour le skill). **Status** suit le ticket : Backlog (à trier ou à préciser), **Ready** (assez clair pour être pris), In progress, In review (une PR est ouverte), Done (fermé ou fusionné). **Priority** : Urgent, High, Medium, Low.

Les vues du projet :

| Vue           | Montre                                               |
| ------------- | ---------------------------------------------------- |
| Backlog       | tout, en colonnes par Status, triées par priorité    |
| Stabilisation | bugs et failles non terminés, regroupés par priorité |
| Security      | failles non terminées, par priorité                  |
| Domains       | les tickets ouverts, à découper par label de domaine |
| Features      | les fonctionnalités non terminées (type Feature)     |

Corriger les bugs et fermer les failles passe avant les nouvelles fonctionnalités : la vue **Stabilisation** les réunit.

## Prendre un ticket

1. Prendre un ticket **Ready**, en commençant par les priorités Urgent et High ; s'assigner, puis le passer en **In progress**.
2. Une branche en anglais, `<type>/<sujet>` (`fix/usage-table-keyboard`), depuis `main` à jour.
3. Une évolution fonctionnelle passe d'abord par une **PR de specs** (`docs/specs-<sujet>`, qui ne touche que `specs/`), puis par une **PR de code** créée depuis la branche de specs, qui ne touche jamais `specs/` : la CI refuse une PR qui mélange les deux.
4. Un bug se corrige en commençant par un test qui le reproduit.
5. Commits en anglais, [Conventional Commits](https://www.conventionalcommits.org/), atomiques ; PR en brouillon, titre en Conventional Commits, description en français selon le modèle, qui cite le ticket (`Refs #42`, ou `Fixes #42` pour le fermer à la fusion). Le ticket passe en **In review**.
6. Pendant le travail, `make check-affected` contrôle les seuls paquets changés ; avant de demander une relecture, `make check` contrôle tout, et `make e2e-api` ou `make e2e-web` dès qu'une route, un écran ou un scénario change.
