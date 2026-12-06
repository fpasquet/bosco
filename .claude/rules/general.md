# Règles générales du code

Valables pour tout le dépôt. `AGENTS.md` donne le cadre : langue, specs, tickets, git. Les règles propres à chaque partie sont dans `nestjs.md`, `nextjs.md`, `design-system.md`, `tests.md`, `specs.md` et `skills.md`.

## Langue et nommage

- Code, identifiants et noms de fichiers en anglais ; commentaires en français, qui disent pourquoi en une ou deux lignes.
- Messages d'erreur, journaux, sorties de la commande `bosco` et titres des tests en anglais. Seuls les textes lus dans l'interface sont en français.
- Tout texte lu par les développeurs est en anglais : messages de commit, titres des tests, CI (noms des workflows, jobs, étapes, entrées et artefacts, annotations `::warning::`), descriptions des cibles du Makefile (`make help`), sorties des scripts. Un nom de job ou d'étape dit ce qu'il fait, court, sans ponctuation finale (`End-to-end tests of the web`). Seuls la description des PR et les commentaires restent en français.
- URL et chemins en anglais : routes de l'API (`/api/sessions`), pages de l'interface (`/history`, `/tasks`).
- Fichiers et dossiers en kebab-case (`session.service.ts`) ; vérifié par le lint.
- Aucune référence aux specs dans le code (ni écran, ni règle, ni décision). Seule exception : le nom d'un test ou le tag d'un scénario cite le critère qu'il vérifie (`tests.md`).
- Le nom de l'application ne s'écrit jamais en dur : `APP_NAME` de `@bosco/domain`.

## TypeScript et modules

- TypeScript 6 strict, ESM partout ; imports relatifs avec l'extension `.ts`, réécrite en `.js` à la compilation (`rewriteRelativeImportExtensions`).
- Imports et exports de types explicites (`import type { Foo }`, `import { type Foo }`) ; le lint les corrige.
- Pas de `any` ; `unknown` puis un contrôle (zod, garde de type) pour toute donnée qui entre (requête, hook, transcript, fichier).
- Les contrats partagés entre l'API, l'interface et les applications (types des vues, nom de l'application) vivent dans `packages/domain` et nulle part ailleurs.

## Dépendances et monorepo

- pnpm 12 et Turborepo ; versions **exactes** dans les `package.json` (pas de `^`). Prendre la dernière version stable, vérifier ses dépendances pairs et noter un écart dans le compte rendu.
- Pas de paquet sans second consommateur : le code d'une seule application reste dans cette application.
- Un paquet dont le script d'installation doit tourner s'ajoute à `allowBuilds` de `pnpm-workspace.yaml`.
- Les actions GitHub s'épinglent sur un commit, avec leur version en commentaire (`uses: actions/checkout@<sha> # v5.1.0`) : un tag peut être déplacé, pas un commit.
- Les commandes passent par le Makefile (`make dev`, `make check`, `make e2e`, `make storybook`…) : une nouvelle commande courante y gagne une cible décrite en anglais, que liste `make help`.

## Configuration et secrets

- Toute variable d'environnement est validée au démarrage par zod (`apps/api/src/config.ts`), préfixée `BOSCO_`, avec une valeur par défaut adaptée au poste ; ajoutée à la CI si les tests en ont besoin, et décrite dans la documentation si la personne peut la régler.
- Un secret (jeton, clé, transcript copié) n'est jamais renvoyé, journalisé ni capturé : au plus ses 4 derniers caractères.
- Le service n'écoute que sur `127.0.0.1` ; toute autre écoute passe par l'accès du téléphone, après appairage (NF-13).
- Aucune action destructrice sur la base du poste (`~/.local/share/bosco`) sans accord explicite.

## Hébergement et coûts

- Le dépôt ne coûte rien : CI sur GitHub Actions, sites sur Cloudflare Pages, accès réservé par Cloudflare Access, dans leurs offres gratuites. Pas de service payant, ni de service sans plafond de dépenses même sous son offre gratuite (le cache distant de Turborepo sur R2 a été écarté pour cette raison) : un besoin qui en demanderait un se décide avec la personne.
- Pas de complexité inutile : une brique de plus résout un problème mesuré ; à résultat égal, la plus simple gagne.

## Lint et qualité

- Configurations partagées dans `packages/configs` : chaque paquet les étend en une ligne.
- Une erreur de lint se corrige ; une règle ne se désactive que dans `packages/configs`, avec un commentaire qui dit pourquoi. Jamais de `eslint-disable` dans le code.
- `npx eslint . --fix` dans un paquet corrige le tri des imports et les imports de types.

## Avant de rendre la main

1. `make check-affected` pendant le travail : format, puis lint, types, tests et build des seuls paquets changés depuis `origin/main` et de ceux qui en dépendent.
2. `make format-check` et `make check` (tous les paquets) avant d'ouvrir ou de relancer une PR.
3. `make e2e-api` ou `make e2e-web` dès qu'une route, un écran ou un scénario change
4. Commits atomiques ; compte rendu de ce qui a été vérifié, et de ce qui ne l'a pas été
