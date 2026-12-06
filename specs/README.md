# Specs de Bosco

Référence fonctionnelle de Bosco : specs UI maquettées et cahier des charges, produits avec les skills [`specs-ui`](https://github.com/fpasquet/skills/tree/main/skills/specs-ui) et [`requirements-doc`](https://github.com/fpasquet/skills/tree/main/skills/requirements-doc), épinglés par `skills-lock.json` à la racine du dépôt (`make skills`).

| Dossier | Contenu | Lecture |
|---|---|---|
| [`ui/`](ui/) | specs UI : sources par écran, `tokens.css`, mémoire `CONTEXTE.md` | [site](https://specs.bosco.suitebase.dev/ui/), [artifact](https://claude.ai/artifact/Uxbwu4Wk8Qs3SVn4RjZFz1) |
| [`requirements/`](requirements/) | cahier des charges : sources Markdown, extraction des specs, `requirements.md` | [site](https://specs.bosco.suitebase.dev/requirements/), [artifact](https://claude.ai/artifact/8ze73zWxiHUVDx99xfQqC4) |

Importées le 06/12/2026 depuis le dépôt de specs `fpasquet/specs` (dossier `bosco/`, commit `2c24e9d2`), sans leur historique, qui se lit toujours là-bas.

Le site [specs.bosco.suitebase.dev](https://specs.bosco.suitebase.dev) (réservé aux contributeurs par Cloudflare Access, non indexé) réunit les deux, avec la vue des écrans à développer et des écarts. Il est construit et déployé sur Cloudflare Pages par le workflow « Specs » à chaque push sur `main` ; une PR de specs a sa preview (`pr-<n>.<projet>.pages.dev`) et sa vue des changements, en commentaire de la PR.

## Commandes

Depuis la racine du dépôt :

```bash
make specs            # construit les specs (specs/ui/site) et le cahier des charges (specs/requirements/requirements.html)
make tokens           # recopie specs/ui/tokens.css dans apps/web
```

Les scripts des skills se lancent aussi directement, avec le dossier du livrable : `node .claude/skills/specs-ui/scripts/build.mjs specs/ui`, `node .claude/skills/requirements-doc/scripts/extract.mjs specs/requirements`.

## Lire le cahier des charges

Le code et ses agents lisent le cahier des charges sur place, sans export. Ne jamais ouvrir `requirements/requirements.md` (assemblé, près de 500 Ko) ni `ui/site/` (construit) : lire seulement la partie utile.

| Question | Fichier |
|---|---|
| Écrans, états et statut d'implémentation | `requirements/sources/generated/inventaire.md` |
| Règles fonctionnelles (RF) et écrans d'une fonctionnalité | `requirements/sources/generated/lot-<fonctionnalité>.md` |
| Critères d'acceptation (CA) d'une fonctionnalité | `requirements/sources/lots/<fonctionnalité>-criteres.md` |
| Règles et critères mis de côté avec les tâches | `requirements/sources/lots/mis-de-cote.md` |
| Exigences non fonctionnelles (NF) | `requirements/sources/50-exigences-non-fonctionnelles.md` |
| Architecture et décisions techniques (DT) | `requirements/sources/60-architecture.md` |
| Stack, infrastructure | `requirements/sources/70-stack.md`, `requirements/sources/80-infrastructure.md` |
| Identité visuelle, tokens | `requirements/sources/40-interface.md`, `ui/tokens.css` |
| Maquette d'un état d'écran | `ui/sources/<fonctionnalité>/NNN-<état>.html` |

Les fonctionnalités : `sessions` (Sessions), `contexte` (Projets, groupes et contexte), `apps` (Applications), `reglages` (Réglages). Les fichiers de `generated/` se régénèrent par `make specs` et ne se modifient jamais à la main.

## Travailler sur les specs

- Les sites construits (`ui/site/`, `requirements/requirements.html`) ne se commitent pas ; seuls les `.published.json` le sont.
- Une PR de specs ne touche que `specs/` ; le code part d'une branche créée depuis la branche de specs, dans sa propre PR vers elle (`specs-ui`, `references/depot-specs.md` §3). `node .claude/skills/specs-ui/scripts/pr-scope.mjs specs` dit ce que touche une branche.
- Un écart entre le code et les specs se tranche, puis se reporte ici : statut de l'écran dans `ui/sources/<groupe>/lot.json`, extraction du cahier des charges, export.
- Les identifiants (écrans, états, RF, CA, NF, DT) ne sont jamais renumérotés ni réutilisés.
