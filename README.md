# Bosco

Poste de pilotage local des sessions Claude Code : Bosco découvre les sessions du poste, dit laquelle attend une réponse, permet d'autoriser une commande sans changer de fenêtre, et fait tourner une session dans un bac à sable, isolée du poste, sur sa propre branche. Le bosco est le maître d'équipage d'un navire : ici, l'équipage, ce sont les sessions.

- Documentation et téléchargement des applications : [bosco.suitebase.dev](https://bosco.suitebase.dev) ([Télécharger](https://bosco.suitebase.dev/docs/download)).
- Specs UI et cahier des charges : [`specs/`](specs/README.md) (artifacts : [specs UI](https://claude.ai/artifact/Uxbwu4Wk8Qs3SVn4RjZFz1), [cahier des charges](https://claude.ai/artifact/8ze73zWxiHUVDx99xfQqC4)).
- Instructions des agents : [`AGENTS.md`](AGENTS.md).

## Démarrer

Prérequis : Node 26 (`.nvmrc`, `nvm use` ; pnpm refuse d’installer avec une autre version), pnpm 12 (`corepack enable`).

```bash
make install          # dépendances et skills épinglés
make dev              # développement : http://127.0.0.1:4880, rechargement de l'interface, données dans .data/
make start            # le service sur http://127.0.0.1:4870, ouvre la vue d'ensemble
make service-install  # service systemd de l'utilisateur
make mcp-install      # serveur MCP de Bosco (contexte du projet, décisions proposées) ajouté à ~/.claude (mcp-install-dev pour make dev, PROFILE=… pour un autre profil)
```

Données : `~/.local/share/bosco` (`BOSCO_DATA_DIR`). Port : `BOSCO_PORT` (4870 par défaut), toujours sur la boucle locale.

## Applications

Facultatives : Bosco se lance toujours dans le navigateur, macOS compris.

```bash
make desktop                  # application du poste (Linux) depuis le dépôt, avec le Node du poste
make desktop-install          # ajoute cette application du dépôt au menu des applications
make desktop-package          # paquet .deb qui embarque le service, l'interface et Node 26 (apps/desktop/out)
make desktop-package-install  # installe ce paquet (sudo)
make desktop-update           # récupère le dépôt, reconstruit le paquet et l'installe (sudo)
make beta                     # installe la version de la branche courante à la place de l'application (sudo)
make beta BRANCH=feat/…       # même chose pour une autre branche, locale ou d'origin
make android                  # APK de l'application Android (JDK 17 et SDK Android dans le dossier personnel)
```

Le paquet s'installe avec `make desktop-package-install` : l'application va dans `/opt/Bosco`, son entrée dans le menu des applications, et son bac à sable est configuré à l'installation. Elle garde les données de `~/.local/share/bosco`, comme le service lancé depuis le dépôt. Chaque paquet porte la version de l'application suivie de la date et du commit, toujours plus récente pour apt. Installé pendant que Bosco tourne, il se signale dans la barre système : « Relancer Bosco » passe à la nouvelle version. Une version plus ancienne refuse de démarrer sur des données qu'une plus récente a mises à jour.

Sans rien construire sur le poste, les applications se téléchargent depuis la page [Télécharger](https://bosco.suitebase.dev/docs/download) du site, qui donne les fichiers de la dernière version stable et de la dernière bêta, ou depuis les [releases GitHub](https://github.com/fpasquet/bosco/releases) : le paquet `.deb`, l'AppImage (qui se met à jour seule, depuis les mêmes releases) et l'APK Android, signé avec la clé de release. Une beta paraît en pre-release. Réglages › À propos dit la version qui tourne, cherche une fois par jour au plus une version plus récente (sur le canal stable ou bêta, sans identifiant, désactivable) et affiche le journal des versions.

L'AppImage embarque FUSE (lanceur statique d'AppImage, `toolsets.appimage` d'electron-builder) : elle ne demande au poste que `fusermount`, du paquet `fuse3`. Jusqu'à la 0.1.0-beta.2, elle demandait FUSE 2 (`sudo apt install libfuse2t64`), qu'Ubuntu n'installe plus depuis la 22.04. Au lancement, elle écrit son entrée dans le menu des applications (`~/.local/share/applications/bosco-desktop.desktop`) et y copie son icône. Elle se lance sans le bac à sable de Chromium (`--no-sandbox`, ajouté par son lanceur) : une AppImage ne peut pas installer le `chrome-sandbox` privilégié ni le profil AppArmor qu'Ubuntu exige depuis la 23.10. Le paquet `.deb` les configure à l'installation : préfère-le si tu veux ce bac à sable.

Pour essayer une branche avant sa fusion, `make beta` construit le dernier commit de la branche courante dans un worktree à part (`~/.cache/bosco/beta`, remis à neuf à chaque essai, dépendances comprises) sans toucher au dépôt courant, puis installe son paquet à la place de l'application, sur les vraies données. Les modifications non commitées n'y sont pas. `make beta BRANCH=<branche>` en construit une autre : la branche locale si elle existe, sinon celle d'origin, qu'il n'est pas nécessaire de récupérer avant (`BRANCH=origin/<branche>` force celle d'origin). `make beta BRANCH=main` revient à la version stable, à condition que la branche essayée n'ait pas migré la base.

## Versions

Chaque version suit les [Conventional Commits](https://www.conventionalcommits.org/) de `main` : une nouveauté (`feat`) monte la version mineure, une correction (`fix`) le correctif, avant la 1.0. La version du dépôt est celle de `package.json` ; le service, l'application du poste et l'application Android la lisent.

Une release se lance à la main, depuis l'onglet Actions, workflow « Release » :

1. **Essai à blanc** (`dry_run`, coché par défaut) : la version et les notes s'affichent dans le résumé de l'exécution, les fichiers restent dans ses artefacts. Rien ne part sur le dépôt.
2. **Beta** (`channel: beta`) : la beta suivante (`0.3.0-beta.1`, puis `-beta.2`…), publiée en pre-release.
3. **Stable** (`channel: stable`) : la version des commits, ou celle donnée dans `version`.

Le workflow écrit la version dans les applications, régénère `CHANGELOG.md` (git-cliff, `cliff.toml`) et construit le `.deb`, l'AppImage, leurs fichiers de mise à jour (`latest-linux.yml`, `beta-linux.yml`) et l'APK sur ce commit. Une fois tout construit, il pousse le commit `chore(release): vX.Y.Z` et l'étiquette `vX.Y.Z` sur `main`, puis crée la release avec les notes de la version, les fichiers et `SHA256SUMS`.

L'APK ne contient que le code natif arm64 (`buildArchs` de `apps/mobile/app.json`), celui de tous les téléphones récents : il est plus léger et se construit plus vite ; un émulateur x86_64 demande d'y ajouter `x86_64`. L'APK se signe avec la clé de release, rangée dans les secrets du dépôt : `ANDROID_KEYSTORE_BASE64` (le keystore en base64), `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` et `ANDROID_KEY_PASSWORD`. Sans eux, une release s'arrête ; un essai à blanc signe avec la clé de debug.

```bash
make changelog        # régénère CHANGELOG.md
make desktop-release  # .deb, AppImage et fichiers de mise à jour, à la version exacte du dépôt (copie propre)
```

## Dépôt

| Dossier            | Contenu                                                                                                                                                                                 |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/api`         | Application serveur NestJS sur Fastify : un module par contexte (domain, application, infrastructure, interface/http), sert l'interface sur le même port ; commande `bosco` (`src/cli`) |
| `apps/web`         | Interface Next.js, design system (tokens des specs, daisyUI, shadcn/ui sur Radix, Storybook)                                                                                            |
| `apps/desktop`     | Application du poste (Electron, Linux) : fenêtre de l'interface, barre système, notifications natives ; paquet .deb                                                                     |
| `apps/mobile`      | Application Android (Expo) : interface téléphone dans une vue web, appairage par QR code, notifications locales                                                                         |
| `apps/docs`        | Site de documentation (Fumadocs), en français : installation, applications, guides, développement ; export statique dans `out/`                                                         |
| `packages/domain`  | Contrats partagés avec le web : nom de l'application, types des vues                                                                                                                    |
| `packages/configs` | Configurations partagées : TypeScript, ESLint, Vitest, Prettier                                                                                                                         |
| `tools/release`    | Outils du workflow Release : version calculée depuis les commits, écrite dans les applications, CHANGELOG.md et notes                                                                   |
| `e2e`              | Scénarios Gherkin de l'API (anglais) et du web (français), module d'enregistrement des appels sortants                                                                                  |

## Documentation

Le site de documentation (`apps/docs`, Fumadocs) est un export statique publié sur Cloudflare Pages par le workflow « Docs » (`.github/workflows/docs.yml`) : à chaque push sur `main` qui touche le site, après chaque exécution réussie du workflow « Release » (la page Télécharger lit les releases GitHub au build et donne ainsi la nouvelle version), et à la main depuis l'onglet Actions. Il est servi sur [bosco.suitebase.dev](https://bosco.suitebase.dev), domaine rattaché au projet Pages. L'adresse du projet, [bosco-c5q.pages.dev](https://bosco-c5q.pages.dev) (le nom `bosco` étant déjà pris, Cloudflare l'a suffixée), y renvoie par une redirection 301 qui garde le chemin et les paramètres : c'est le middleware `apps/docs/functions/_middleware.ts`, une Pages Function publiée avec l'export. Les déploiements de prévisualisation (`<hash>.bosco-c5q.pages.dev`) ne sont pas redirigés.

Mise en place, une seule fois :

1. Sur Cloudflare, **My Profile › API Tokens › Create Token** › « Create Custom Token », avec la permission **Account › Cloudflare Pages › Edit**, limitée à ton compte.
2. L'Account ID est dans le tableau de bord (**Workers & Pages**, colonne de droite), ou dans `pnpm --filter @bosco/docs exec wrangler whoami` après `wrangler login`.
3. Les deux secrets du dépôt :

   ```bash
   gh secret set CLOUDFLARE_API_TOKEN --repo fpasquet/bosco
   gh secret set CLOUDFLARE_ACCOUNT_ID --repo fpasquet/bosco
   ```

4. Lance **Actions › Docs › Run workflow**. Le premier passage crée le projet Pages `bosco` (branche de production `main`), les suivants le réutilisent. Sans les secrets, le workflow s'arrête sur un avertissement, sans échec.

L'adresse du site est la valeur par défaut de `SITE_URL` (`apps/docs/src/lib/constants.ts`). Le domaine se rattache dans **Workers & Pages › bosco › Custom domains**. Pour en changer : le rattacher là, modifier les deux noms d'hôte du middleware, puis `SITE_URL` ou la variable du dépôt `NEXT_PUBLIC_SITE_URL` (`gh variable set NEXT_PUBLIC_SITE_URL --repo fpasquet/bosco --body https://…`). Le nom du projet est `CLOUDFLARE_PAGES_PROJECT` dans `docs.yml` (et `DOCS_PROJECT` du Makefile). `make docs-deploy` publie depuis le poste, après `wrangler login`.

## Specs

Les specs UI et le cahier des charges ([`specs/`](specs/README.md)) se lisent sur [specs.bosco.suitebase.dev](https://specs.bosco.suitebase.dev), site statique réservé aux contributeurs et non indexé, assemblé par les skills `specs-ui` et `requirements-doc` (`stage.mjs`) et publié sur Cloudflare Pages par le workflow « Specs » (`.github/workflows/specs.yml`) :

- à chaque push sur `main` qui touche `specs/` ou `skills-lock.json`, et à la main depuis l'onglet Actions : site principal ;
- pour chaque PR de specs (qui ne touche que `specs/`) : une preview sur `pr-<n>.<projet>.pages.dev`, avec la vue des seuls changements depuis la base de la PR, résumée en commentaire. Une PR qui mêle `specs/` et le code échoue : les specs passent par leur propre PR, et le code par une PR empilée dessus.

Il utilise les mêmes secrets que le workflow « Docs » (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`). Le premier passage crée le projet Pages `bosco-specs` (branche de production `main`). Une seule fois ensuite, rattacher le domaine dans **Workers & Pages › bosco-specs › Custom domains › Set up a domain** : `specs.bosco.suitebase.dev` (la zone `suitebase.dev` étant sur le même compte, Cloudflare crée l'enregistrement DNS). Le nom du projet est `CLOUDFLARE_PAGES_PROJECT` dans `specs.yml` (et `SPECS_PROJECT` du Makefile). `make specs-site` assemble le site dans `.specs-site/` comme la CI, et `make specs-deploy` le publie depuis le poste, après `wrangler login`.

Le site ne sert qu'aux contributeurs : chaque page porte l'en-tête `X-Robots-Tag: noindex, nofollow` (fichier `_headers` écrit par le workflow et `make specs-site`), et Cloudflare Access en réserve la lecture. Une seule fois, dans **Zero Trust › Access › Applications › Add an application › Self-hosted** : les noms d'hôte `specs.bosco.suitebase.dev`, `bosco-specs.pages.dev` et `*.bosco-specs.pages.dev` (previews des PR), et une politique **Allow** dont la règle **Include › Emails** liste les contributeurs (connexion par code reçu par e-mail, la méthode par défaut). Un contributeur s'ajoute ou se retire dans cette politique.

## CI

Le workflow « CI » (`.github/workflows/ci.yml`) commence par lister les chemins modifiés (job « Changed paths », `dorny/paths-filter`), puis lance en parallèle ce qu'ils touchent :

| Job                                           | Quand                                                               | Contenu                                                       |
| --------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------- |
| Commits, format, lint, types, tests and build | toujours ; lint, types, tests et build si le code change            | commitlint sur chaque commit de la PR, Prettier, `pnpm check` |
| End-to-end tests of the API                   | `apps/api`, les paquets partagés ou les scénarios de l'API          | `pnpm e2e:api`, en rejeu                                      |
| End-to-end tests of the web                   | `apps/api`, `apps/web`, les paquets partagés ou les parcours du web | `pnpm e2e:web`, ordinateur et téléphone                       |

Une PR de specs ou de documentation du dépôt s'arrête donc au format. Lancé à la main depuis l'onglet Actions, le workflow joue tous les jobs.

Le cache de Turborepo est distant, dans le bucket R2 `bosco-turbo-cache` de Cloudflare, et commun à toutes les branches : une tâche déjà calculée sur une PR est rejouée sur `main` après la fusion. Chaque job lance un serveur de cache (`.github/actions/turbo-remote-cache`), qui écrit dans R2 par son API compatible S3.

R2 n'a pas de plafond de dépenses : avant de lancer le serveur, l'action lit l'usage R2 de tout le compte sur les 31 derniers jours (`r2-usage.mjs`, API GraphQL de Cloudflare) et ne s'en sert que sous 80 % de l'offre gratuite (1 million d'opérations de classe A, 10 millions de classe B, 10 Go). Au-delà, sans usage lisible, sans identifiants, ou si R2 refuse l'écriture d'essai, le job garde le cache de GitHub Actions, cloisonné par branche : R2 reste gratuit. Une seule fois :

1. **R2 › Create bucket** : `bosco-turbo-cache`. Dans ses **Settings › Object lifecycle rules**, supprimer les objets après 30 jours, pour que le cache ne grossisse pas.
2. **R2 › Manage API tokens › Create API token** : permission **Object Read & Write**, limitée au bucket `bosco-turbo-cache`. Ranger ses identifiants S3 dans les secrets du dépôt : `gh secret set TURBO_R2_ACCESS_KEY_ID` et `gh secret set TURBO_R2_SECRET_ACCESS_KEY`.
3. **My Profile › API Tokens › Create Token** (modèle personnalisé) : permission **Account › Account Analytics › Read**, limitée au compte. `gh secret set CLOUDFLARE_ANALYTICS_TOKEN`.

Le compte est `CLOUDFLARE_ACCOUNT_ID`, déjà là pour les workflows « Docs » et « Specs ». Chaque job affiche l'usage lu dans l'étape « Turborepo remote cache ».

## Commandes

`make help` liste toutes les commandes. Les plus courantes :

```bash
make check            # lint, types, tests et build de chaque paquet (Turborepo)
make e2e              # scénarios de l'API, puis parcours du web (ordinateur et téléphone)
make storybook        # http://localhost:6006
make docs-dev         # site de documentation sur http://127.0.0.1:4890
make docs-build       # export statique du site dans apps/docs/out
make docs-preview     # l'export servi comme sur Cloudflare Pages, http://127.0.0.1:4891
make docs-screenshots # captures du site, prises sur Bosco avec les données du fil rouge
make format
make specs            # construit les specs et le cahier des charges (specs/)
make tokens           # recopie les tokens des specs (specs/ui)
make claude-compat    # vérifie le hook d'autorisation sur le Claude Code installé (NF-09)
```

À chaque nouvelle version de Claude Code, `make claude-compat` lance deux sessions courtes sur Haiku, sur l'abonnement : « Autoriser » doit laisser la commande s'exécuter, « Refuser » doit transmettre son motif à l'agent, et la fin de session doit arriver. Le comportement du hook n'est pas documenté par Claude Code (RQ-01).

Les specs vivent dans `specs/` (voir [`specs/README.md`](specs/README.md)) : le code et ses agents y lisent le cahier des charges sur place, et la copie des tokens (`tokens.mjs` du skill `design-system`) se régénère depuis ce dossier.
