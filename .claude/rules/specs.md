---
paths:
  - 'specs/**'
---

# Specs (specs/)

Comment modifier les specs. Ce qu'elles sont et où chercher une règle : AGENTS.md (CLAUDE.md) et `specs/README.md`.

## Un skill par livrable

Chaque livrable est produit et maintenu par un skill installé dans `.claude/skills/` (`make skills`, fait aussi par
`make install` et avant chaque commande des specs et des tokens) :

| Dossier              | Skill              | Mémoire à lire en premier            |
| -------------------- | ------------------ | ------------------------------------ |
| `specs/ui`           | `specs-ui`         | `specs/ui/CONTEXTE.md`               |
| `specs/requirements` | `requirements-doc` | `specs/requirements/REQUIREMENTS.md` |

Pour toute modification de ces dossiers, charger le skill concerné et suivre sa méthode (section « Maintenir pendant
les développements »). Une question ouverte s'analyse dans `specs/reflexions/` avant d'être maquettée.

## Une PR de specs, puis une PR de code

Une nouvelle fonctionnalité se maquette d'abord (écrans, règles, états, critères), validée avec la personne dans une PR
de specs, avant d'être développée.

Une PR de specs ne touche que `specs/` (branche `docs/specs-<sujet>`, titre `docs(specs): …`) ; le code part d'une
branche créée depuis la branche de specs, dans sa propre PR ouverte vers elle, et ne touche jamais `specs/`. Le
workflow « Specs » refuse une PR qui touche les deux (`pr-scope.mjs --strict`) ;
`node .claude/skills/specs-ui/scripts/pr-scope.mjs specs` dit ce que touche une branche. La PR de specs se fusionne
d'abord, puis la branche de code se met à jour depuis `main` pour retirer les commits de specs écrasés par la fusion
squash. Méthode : `.claude/skills/specs-ui/references/depot-specs.md` (§3).

## Pendant les développements

- **Statut à la fusion** : un écran ne reste pas `doing` une fois sa PR de code fusionnée. Les écrans passent à `done`
  (écarts acceptés dans la note) sur la branche de specs juste avant sa fusion, quand la PR de code est prête, sinon
  dans une petite PR de specs qui cite la PR de code fusionnée.
- **Écart entre le code et les specs**, une fois tranché avec la personne (le code a raison, les specs ont raison,
  question ouverte) : le reporter sur la branche de specs tant que sa PR est ouverte, sinon dans une petite PR de specs
  qui cite la PR de code. Mettre à jour le statut de l'écran dans `specs/ui/sources/<fonctionnalité>/lot.json`
  (`todo`, `doing`, `change`, `done`, `gap`, avec une `note` qui ne garde que ce qui reste à savoir), puis
  `make specs`.
- **Fin d'une fonctionnalité ou d'un écran** : le sous-agent `specs-gap-reviewer` confronte le code à ses règles et
  critères, et propose statuts, notes et écarts à trancher.
- **Identifiants stables** : écrans (E2), états (E2b), règles (RF-SESS-03), critères (CA-SESS-12) et exigences (NF-13)
  ne sont jamais renumérotés ni réutilisés ; un élément abandonné est marqué « Retiré ».
- **Tokens** : `specs/ui/tokens.css` est la source ; `apps/web/src/styles/tokens.css` en est une copie, qui ne se
  modifie jamais à la main (`make tokens-check`). Une identité changée dans une PR de specs se recopie dans la PR de
  code : `make tokens`.

## Construire et publier

```bash
make specs            # après toute modification des sources : specs UI et cahier des charges
make specs-site       # le site statique tel que la CI le publie, dans .specs-site/ (vue des écrans à développer)
```

Le HTML construit (`specs/ui/site/`, `specs/requirements/requirements.html`) **n'est pas versionné** : il se
reconstruit en quelques secondes. `specs/requirements/requirements.md` l'est, reconstruit avec ses sources. Le workflow
« Specs » publie le site sur https://specs.bosco.suitebase.dev (Cloudflare Pages, réservé aux contributeurs par
Cloudflare Access, non indexé) à chaque push sur `main`, et une preview par PR de specs, avec la vue de ses
changements, dont le lien arrive en commentaire. Rien ne se publie à la main : pousser la branche suffit.
