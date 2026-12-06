---
paths:
  - 'skills-lock.json'
  - '.claude/skills/**'
  - 'scripts/install-skills.mjs'
---

# Skills

Les skills viennent du catalogue `fpasquet/skills` et **ne sont pas versionnés** dans ce dépôt (`.claude/skills/` est
ignoré) : `skills-lock.json` les épingle sur un commit (`ref`) et `make skills` les installe en copies, à ces versions.
`scripts/install-skills.mjs` ne les réinstalle que si le lock a changé, et vérifie l'empreinte des fichiers reçus.

- Ne pas modifier `.claude/skills/` à la main : corriger le skill dans son dépôt (`~/www/skills`), le pousser, puis
  épingler le nouveau commit avec
  `npx skills@1.7.6 add fpasquet/skills#<commit> --skill specs-ui requirements-doc design-system github-tickets -a claude-code -y --copy`
  et commiter `skills-lock.json` seul.
- Pas de `npx skills update` (il passerait en liens symboliques) ni d'`experimental_install` (il installerait dans
  `.agents/`).
- Une montée de version des skills régénère souvent des fichiers des specs (`make specs`) : ils partent dans une PR de
  specs, avec `skills-lock.json`.
