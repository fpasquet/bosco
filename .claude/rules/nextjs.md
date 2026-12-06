---
paths:
  - 'apps/web/**'
---

# Interface Next.js (apps/web)

Composants, classes et Storybook : `design-system.md`. Cette règle couvre l'organisation, les rôles des composants et
les données.

## Organisation

```
src/
  app/                 routes (chemins en anglais : /history, /tasks…) : métadonnées, coquille, puis l'écran de la
                       fonctionnalité ; providers.tsx place les emplacements de la coquille (<Nom>Slot)
  features/<nom>/      une fonctionnalité (sessions, projects, usage…)
    components/        ses composants, regroupés par partie de l'écran (history/, composer/, conversation/…),
                       chaque groupe avec un index.ts qui expose ce qui sert ailleurs
    layouts/           ses mises en page sans état, un dossier par mise en page (<nom>/<nom>-layout.tsx)
    hooks/             ses hooks : lectures, flux en direct, actions d'une partie de l'écran
    api/               ses requêtes (options de TanStack Query) et ses appels
    lib/               fonctions pures, testées
  shared/              ce qui sert à plusieurs fonctionnalités
    ui/                composants du design system (un dossier par composant)
    components/        blocs communs, un dossier par composant
    layouts/           coquille (AppShell) et mises en page communes, sans état
    hooks/             hooks partagés
    lib/               fonctions communes
  lib/                 utilitaires de bas niveau (cn, format)
```

- **Une fonctionnalité n'importe jamais une autre fonctionnalité** : la route (ou `app/providers.tsx`) les assemble,
  le code commun va dans `shared/`. Dans une fonctionnalité, imports relatifs ; vers `shared` ou depuis `app`,
  alias `@/…`.
- Une route reste fine : ses métadonnées, la coquille (`AppShell`), puis l'écran de sa fonctionnalité
  (`HistoryScreen`) avec les paramètres de l'adresse. Rien n'importe `src/app`.
- Dans une fonctionnalité, les composants se rangent **par partie de l'écran** dès qu'ils sont plus de quelques-uns
  (`sessions/components/history/` : écran, filtres, liste, ligne). Un groupe expose par son `index.ts` ce qui sert
  ailleurs (`import { HistoryList } from '../history'`) ; dans un groupe, imports directs (`./history-row`). Une route
  importe le groupe (`@/features/sessions/components/history`).
- **Jamais plus d'un composant par fichier**, nommé comme lui (`HistoryRow` dans `history-row.tsx`). Une fonction qui
  rend du JSX dans un composant (`row(session)`) devient un composant ; seules les histoires Storybook y échappent. Le
  lint le vérifie (`react/no-multi-comp`).
- Pas de dossier `types/` : les contrats avec l'API viennent de `@bosco/domain`, les types propres à l'interface
  restent à côté du code qui les porte. `layouts/` et `hooks/` n'existent que s'ils ont du contenu.

## Écrans, mises en page et contenus

- Trois rôles, pour que tout ce qui s'affiche puisse se montrer dans Storybook sans API :
  - **écran** (`<nom>-screen.tsx`) : connecté. Il lit les données, traite le chargement, l'absence et les erreurs,
    puis assemble une mise en page et un contenu. Pas d'histoire ;
  - **mise en page** (`layouts/<nom>/<nom>-layout.tsx`) : structure commune à plusieurs écrans (en-tête, onglets,
    panneau latéral). Sans état de données : tout arrive en props, le contenu par `children` ou par des emplacements
    nommés (`ReactNode`) ;
  - **contenu** (`components/`) : ce que l'écran affiche, sans état de données. Il reçoit les données en props et
    chaque modification par une fonction que l'écran lui passe (`onRename`, `onStop`), qui renvoie une promesse de
    son résultat : le contenu garde son état d'envoi et place l'erreur sur son champ. Il a son histoire.
- Est **connecté** un composant qui lit ou modifie des données (requête, mutation, cache, flux en direct, hook qui les
  enveloppe) : seuls les écrans, les emplacements (`<Nom>Slot`) et les versions connectées des mises en page le sont.
  **Un composant sans état ne rend jamais un composant connecté** : il reçoit ce qui en a besoin par un emplacement
  (`ReactNode`) que l'écran remplit.
- Les lectures et les modifications d'une partie de l'écran se regroupent dans un hook de la fonctionnalité
  (`use-<partie>-actions.ts`) : cache, relectures et navigation après succès y restent, hors des contenus.
- Le routeur (`useRouter`, `usePathname`, `useSearchParams`) reste dans l'écran : un contenu reçoit la page ouverte
  et une fonction pour en changer (`onOpen`, `onTab`, `onChange`).
- Une partie qu'une route ou `app/providers.tsx` place dans la coquille ou dans l'écran d'une autre fonctionnalité
  (cloche, état des sources, barre latérale, panneau des conteneurs) est connectée comme un écran, nommée `<Nom>Slot`
  (`notification-bell-slot.tsx`) ; son contenu sans état garde son histoire.
- Une mise en page qui a besoin des mêmes données dans tous ses écrans peut avoir une version connectée, au nom sans
  suffixe (`<Nom>` autour de `<Nom>Layout`), dans `components/`.
- Un état local d'interface (ouvert ou fermé, onglet, saisie en cours) n'est pas un état de données : un composant
  sans état peut l'avoir.

## Frontières vérifiées par le lint

`packages/configs/eslint/next.mjs`, en avertissement tant que la refonte n'est pas finie, puis en erreur :

- rien n'importe `src/app` ; une fonctionnalité n'importe pas une autre fonctionnalité ;
- `shared` et `lib` n'importent pas les fonctionnalités ; `shared/ui` n'importe rien d'autre de l'application que
  `lib` ; `shared/lib`, `shared/hooks` et `lib` n'importent pas les composants ;
- une histoire ne s'importe pas ;
- une mise en page (`layouts/`) n'importe ni TanStack Query, ni les hooks, ni l'API ;
- un composant par fichier (`react/no-multi-comp`).

## Données

- Composants serveur par défaut ; `'use client'` seulement pour ce qui réagit (navigation courante, formulaires,
  données en direct). Aucune lecture de données côté serveur : les écrans lisent l'API depuis le navigateur.
- TanStack Query porte tout ce qui vient du serveur : le cache des vues en direct est rempli par le flux (instantané
  puis changements), celui des autres écrans par l'API REST. Pas de second état à synchroniser. Une donnée encore en
  chargement est `undefined` dans les props, jamais une valeur inventée.
- Zustand ne garde que l'état de l'interface (regroupement, filtres, panneaux ouverts) ; le regroupement choisi est
  conservé d'une visite à l'autre.
- Tout formulaire passe par React Hook Form : `register` pour les champs natifs, `setValue` et `useWatch` pour les
  contrôles composés, jamais `useState` pour une valeur saisie. Un schéma zod (`zodResolver`) porte ce que le
  formulaire vérifie seul, avec les messages de l'API ; les erreurs renvoyées par l'API se posent sur leur champ avec
  `setError(champ, { type: 'server' })`. Les plafonds qui dépendent des droits restent vérifiés par l'API.

## Textes et accessibilité

- Textes de l'interface en français, repris des specs (libellés exacts des maquettes) ; le nom de l'application par
  `APP_NAME`.
- WCAG 2.2 AA (NF-18) : un état n'est jamais porté par la seule couleur ; navigation au clavier, focus visible ;
  `aria-current` sur la page courante ; logo décoratif à côté du nom, nommé quand il est seul.
- Desktop et mobile : point de rupture à 768 px (`md:`) ; sur téléphone, on consulte et on répond, on configure sur
  le poste.
