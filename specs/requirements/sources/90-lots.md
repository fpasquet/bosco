## 9. Découpage en lots et estimations

### 9.1 Principes

L'ordre suit la dépendance réelle : observer avant d'agir. Le lot 0 pose le dépôt et le socle, le lot 1 livre l'usage quotidien, le lot 2 confie du travail, le lot 3 l'encadre. L'isolation (E11, E12) est spécifiée au lot 3, mais elle est développée avec le worker, au lot 2 : aucun agent ne tourne sans elle.

### 9.2 Lots

#### Lot 0 · Socle

- **Objectif** : dépôt dédié et application vide qui démarre.
- **Périmètre** : dépôt, monorepo ESM (pnpm et Turborepo, `turbo.json`, `.gitignore` des fichiers générés), configurations partagées de `packages/configs` (TypeScript, ESLint avec les frontières de l'architecture, Vitest, Prettier), husky, lint-staged et commitlint (DT-23), règles pour les agents : `AGENTS.md`, `.claude/rules/` et sous-agent de relecture des specs (DT-24), design system du web avec daisyUI sur les tokens, shadcn/ui et Storybook, posé par le skill `design-system` (DT-25), outillage de tests repris de l'essai (DT-21), CI, service systemd, structure hexagonale, MikroORM et migrations, API, coquille web, tokens, déplacement des specs (DT-01, DT-14 à DT-16, DT-19, DT-21 à DT-25). Rejouer en premier l'essai de compatibilité de DT-18 avec les versions figées, puis le garder en CI (RQ-10).
- **Critères de fin** : `bosco start` ouvre la coquille ; la CI passe (`turbo run lint typecheck test build`, les deux suites e2e) ; le lint refuse un import de framework dans le domaine ou l'application d'un contexte, et un import entre contextes ; `AGENTS.md` et les règles de `.claude/rules/` sont en place.
- **Estimation** : 1 à 1,5 j.

#### Lot 1a · Première version

- **Objectif** : savoir qui attend et répondre, sur le poste. Échéance : 2 à 3 jours.
- **Périmètre** : [E1a](#e1a), [E1b](#e1b), [E1c](#e1c), [E1d](#e1d), [E1e](#e1e), [E2a](#e2a), [E2b](#e2b), E2c, E2d, [E4a](#e4a), [E4b](#e4b). Règles RF-SESS-01 à RF-SESS-09 sauf RF-SESS-07 pour le téléphone.
- **Dépendances** : lot 0, DT-05, DT-06, DT-07.
- **Livrables** : ingestion, hooks, états, autorisations, notifications, écrans desktop.
- **Critères de fin** : critères des écrans du périmètre passés, NF-01, NF-05, NF-06, NF-09.
- **Estimation** : 2 à 2,5 j.

#### Lot 1b · Suite des sessions

- **Objectif** : historique, coûts, téléphone.
- **Périmètre** : [E1f](#e1f), [E3a](#e3a), [E3b](#e3b), [E4c](#e4c), mobile du lot 1.
- **Dépendances** : lot 1a, DT-10.
- **Critères de fin** : critères du périmètre, NF-02, NF-03, NF-14, NF-17, essai sur un vrai téléphone.
- **Estimation** : 1,5 à 2 j.

#### Lot 2 · Tâches et worker

- **Statut** : mis de côté le 17/11/2026 (DT-40, fpasquet/bosco#47) ; retour préparé dans fpasquet/bosco#48. L'isolation (E11a) et le quota restent, recentrés sur les bacs à sable.
- **Objectif** : confier du travail et le relire, en isolation.
- **Périmètre** : E5, E6, E7, E8, E13, ainsi que [E11a](#e11a), E11b, E12a du lot 3. Règles RF-TACH, RF-CONT-06 à RF-CONT-09, RF-CONT-12.
- **Dépendances** : lot 1a, Docker, DT-03, DT-08, DT-09, DT-11.
- **Livrables** : worker, proxy, services de test, serveur MCP, revue, PR.
- **Critères de fin** : critères du périmètre, NF-07, NF-10, NF-11, NF-12, une tâche réelle sur `api-tarifs` et sur `api-contenus`.
- **Estimation** : 3 à 5 j.

#### Lot 3 · Contexte et isolation

- **Objectif** : décisions, socles, liens enrichis.
- **Périmètre** : E9, E10, E14. Règles RF-CONT-01 à RF-CONT-05, RF-CONT-10, RF-CONT-11.
- **Dépendances** : lot 2.
- **Critères de fin** : critères du périmètre, contexte reçu par une session et par un agent.
- **Estimation** : 1,5 à 2,5 j.

#### Lot 4 · Applications

- **Objectif** : Bosco installé sur le poste Linux et sur Android, autour de l'interface existante.
- **Périmètre** : E17, E18. Critères CA-APPS-01 à CA-APPS-10 (DT-33).
- **Dépendances** : lots 1 (accès téléphone, notifications).
- **Critères de fin** : critères du périmètre, application du poste lancée depuis le dépôt (`make desktop`, `make desktop-install`) et installée par son paquet .deb (`make desktop-package`, mis à jour par `make desktop-update`, essayé sur une branche avec `make beta`), APK construit localement (`make android`).
- **Estimation** : 2 à 4 j.

#### Lot 5 · Ressources du worker et enchaînement dessiné

- **Statut** : en partie mis de côté le 17/11/2026 (DT-40) : le panneau des conteneurs (E19a, E19c) reste, recentré sur les bacs à sable et les tours pilotés ; E19b, E19d, E13d et l'enchaînement dessiné partent avec les tâches.
- **Objectif** : voir ce que Bosco fait tourner et ce que chaque tâche consomme ; lire l'enchaînement d'un coup d'œil.
- **Périmètre** : [E19a](#e19a), E19b, [E19c](#e19c), E19d, E13d, évolutions d'E5b, E5c et E6a. Règle RF-CONT-13. Critères CA-CONT-70 à critère CONT-85 des tâches, critère 73 des tâches à critère 82 des tâches.
- **Dépendances** : lot 2 (worker, services de test), lot 1 pour les sessions pilotées, DT-34, DT-35.
- **Livrables** : mesure des conteneurs, panneau des conteneurs, nettoyage des conteneurs restés, ressources d'une tâche, enchaînement dessiné, capacité dans le formulaire.
- **Critères de fin** : critères du périmètre ; une vraie tâche avec ses services de test mesurée, un service redémarré, Docker arrêté puis revenu.
- **Estimation** : 1,5 à 2,5 j.

#### Lot 6 · Sessions en bac à sable

- **Objectif** : piloter une session isolée du poste, avec la sortie réseau du dépôt, sans perdre l'interface des sessions.
- **Périmètre** : [E16b](#e16b), [E2j](#e2j), évolution d'[E16a](#e16a). Règle RF-SESS-12. Critères CA-SESS-106 à CA-SESS-115 (DT-37).
- **Dépendances** : lot 1 (sessions pilotées), lot 2 (worker, image, proxy), lot 5 (mesure des conteneurs).
- **Livrables** : port et adaptateur Docker du bac à sable, volume de la session, cycle de vie du conteneur, refus réseau dans le fil, récupération de la branche, suppression.
- **Critères de fin** : critères du périmètre ; une vraie session en bac à sable sur un dépôt du poste, un refus réseau vu dans le fil, le conteneur arrêté puis relancé sans perte, la branche récupérée.
- **Estimation** : 2 à 3 j.

#### Lot 7 · Une tâche se lit comme une session

- **Statut** : livré, puis mis de côté le 17/11/2026 avec les tâches (DT-40).
- **Objectif** : voir tout ce que fait l'agent d'une tâche, comme pour une session, et lui demander une correction à la relecture.
- **Périmètre** : évolutions d'E13a, E13b, E13c, E13d, E7a, E7b. Règle règle 10 des tâches. Critères critère 86 des tâches à critère 95 des tâches (DT-38).
- **Dépendances** : lot 1 (lecture du fil), lot 2 (worker, revue).
- **Livrables** : écran unique de la tâche sur les composants du détail d'une session, consigne transmise gardée, reprise de l'agent par un message à la relecture, rejet sans relance.
- **Critères de fin** : critères du périmètre ; une vraie tâche relue dans son fil, corrigée par un message, puis validée.
- **Estimation** : 1,5 à 2,5 j.

#### Lot 8 · Quota de l'abonnement

- **Statut** : livré, puis repris par le lot 9 : le quota retient désormais les sessions pilotées (DT-40).
- **Objectif** : protéger les sessions interactives par le quota de l'abonnement plutôt qu'un budget en dollars par tâche.
- **Périmètre** : évolutions d'E5b, E6a, E6b, E7a, E8a, [E11a](#e11a), E13b, E13d. Règle règle 05 des tâches. Critères critère 96 des tâches à critère 102 des tâches, CA-CONT-98 et CA-CONT-99 (DT-39).
- **Dépendances** : lot 2 (worker), lot 7 (reprise d'une tâche).
- **Livrables** : lecture du quota dans le flux des tours, seuils d'attente et d'arrêt, réglages, retrait du budget, plafond de tours global.
- **Critères de fin** : critères du périmètre ; une vraie tâche retenue par le quota puis lancée, le champ vérifié par `make claude-compat`.
- **Estimation** : 1 à 2 j.

#### Lot 9 · Les sessions d'abord

- **Statut** : livré le 17/11/2026 (fpasquet/bosco#47) ; le retour des tâches reste en brouillon dans fpasquet/bosco#48.
- **Objectif** : stabiliser Bosco autour des sessions pilotées et de leur bac à sable, les tâches mises de côté.
- **Périmètre** : retrait des écrans E5 à E8, E13, E19b, E19d (DT-40) ; [E11a](#e11a) recentré sur le bac à sable, [E11c](#e11c) nouveau (abonnement par défaut, quota et portée des seuils), [E19a](#e19a) et [E19c](#e19c) recentrés. Règle RF-SESS-13. Critères CA-SESS-116 et CA-SESS-117.
- **Dépendances** : lots 6 (bac à sable) et 8 (quota).
- **Livrables** : contexte d'isolation séparé du worker, abonnement par défaut, quota appliqué aux tours pilotés, panneau des conteneurs sur les bacs à sable, serveur MCP réduit au contexte, PR de retour des tâches en brouillon.
- **Critères de fin** : critères du périmètre ; scénarios de l'API et du web verts ; aucune table retirée de la base.
- **Estimation** : 1 j.

#### Lot 10 · Projets, groupes et navigation

- **Statut** : proposé le 17/11/2026 (DT-41, DT-42), livré le 18/11/2026 (fpasquet/bosco#51 à #55, écarts fermés dans #59 et #60). Specs : lot 3 « Projets, groupes et contexte », lot 5 « Réglages », évolutions du lot 1.
- **Objectif** : choisir ses projets au lieu de dépôts découverts, les réunir en groupes (un client, une technologie), démarrer une session sur plusieurs projets, et une navigation où chaque page dit où elle est.
- **Périmètre** : [E20a](#e20a) à [E20d](#e20d), [E21a](#e21a) à [E21c](#e21c), [E22a](#e22a) à [E22d](#e22d) ; évolutions de la barre latérale et des fils d'Ariane (tous les écrans), d'[E1b](#e1b), [E1d](#e1d), [E1g](#e1g), [E2k](#e2k), [E3a](#e3a), [E15b](#e15b), [E16a](#e16a) à [E16d](#e16d), [E9a](#e9a) à [E9f](#e9f), [E4a](#e4a), [E4c](#e4c), [E11a](#e11a), [E11c](#e11c) ; retrait d'[E1c](#e1c), [E4d](#e4d) et [E14a](#e14a). Règles RF-CONT-16 à RF-CONT-24, RF-SESS-14, RF-SESS-15, RF-CONT-15, RF-REGL-01 et RF-REGL-02 ; RF-CONT-03 retirée.
- **Dépendances** : lots 1b (sessions pilotées), 3 (contexte), 6 (bac à sable).
- **Livrables** : renommage `repository` → `project` dans un changement à part ; table des projets et migration des dépôts affichés ; route du navigateur de dossiers ; groupes, instructions et migration des socles ; barre latérale (groupes, projets épinglés ou actifs, menu d'actions, Réglages en pied), pages d'un projet et d'un groupe, fils d'Ariane, réglages en cinq onglets (six depuis le lot 13) ; session pilotée à plusieurs projets, sur le poste puis en bac à sable.
- **Critères de fin** : critères du périmètre ; essai préalable de DT-41 (instructions des dossiers ajoutés, reprise) consigné ; une vraie session démarrée avec un groupe de trois projets, sur le poste puis en bac à sable, branches récupérées ; chaque page atteinte par la barre latérale montre son fil d'Ariane et son entrée active.
- **Estimation** : 4 à 6 j.

#### Lot 11 · Valeurs par défaut des sessions et modes d'autorisation

- **Statut** : proposé le 17/11/2026 (DT-44), livré le 18/11/2026 (fpasquet/bosco#56) ; un mode choisi pendant un tour vaut pour ce tour depuis fpasquet/bosco#67 (DT-48).
- **Objectif** : régler une fois le profil, les autorisations, le modèle et l'effort d'une session, par profil, projet ou groupe, et choisir parmi cinq modes d'autorisation.
- **Périmètre** : [E4g](#e4g), [E16e](#e16e) ; évolutions d'[E4a](#e4a), [E11c](#e11c), [E16a](#e16a) à [E16d](#e16d), [E2e](#e2e), [E21a](#e21a), [E22a](#e22a). Règles RF-SESS-04, RF-SESS-12, RF-SESS-16, RF-SESS-17, RF-CONT-22, RF-REGL-03.
- **Dépendances** : lot 10 (projets et groupes).
- **Livrables** : résolution des valeurs par défaut avec leur origine, réglages d'un profil, sélecteurs à héritage du projet et du groupe, menu des cinq modes, confirmation de l'accès complet sur le poste, ligne du fil quand « Approuver pour moi » est suspendu ; essai de `auto` et `bypassPermissions` en tour piloté ajouté à `make claude-compat`.
- **Critères de fin** : critères du périmètre ; une session lancée avec le groupe Club des Trois Lacs part en « Approuver pour moi » avec le modèle du projet, chaque valeur affichant son origine.
- **Estimation** : 2 à 3 j.

#### Lot 12 · Usage

- **Statut** : proposé le 17/11/2026 (DT-45), livré le 18/11/2026 (fpasquet/bosco#57) ; usage des sous-agents dans fpasquet/bosco#64.
- **Objectif** : voir ce que consomment les sessions et ce que fait Bosco, sur une période, par projet, groupe, modèle et profil.
- **Périmètre** : [E23a](#e23a), [E23b](#e23b) ; évolution d'[E3a](#e3a) ; retrait d'[E3b](#e3b). Règle RF-SESS-18.
- **Dépendances** : lot 10 (projets et groupes), lot 8 (quota de l'abonnement).
- **Livrables** : agrégats d'usage par jour et par dimension, repérage des PR dans les fils, page Usage avec filtres, graphique quotidien accessible (légende, info-bulle, vue en tableau), quota et répartition, entrée de navigation et bascule du téléphone.
- **Critères de fin** : critères du périmètre ; les totaux d'une période égalent la somme des sessions de l'historique sur la même période.
- **Estimation** : 2 à 3 j.

#### Lot 13 · Sources, historique importé et réinitialisation

- **Statut** : proposé le 18/11/2026 (demande de l'utilisateur, selon la recommandation), livré le 18/11/2026 (fpasquet/bosco#63).
- **Objectif** : retirer une source dont on ne veut plus, importer tout l'historique encore présent sur le poste au lieu des seuls 30 derniers jours, et repartir de zéro en réinitialisant Bosco, sans jamais toucher aux dossiers de Claude Code.
- **Périmètre** : [E4h](#e4h), [E4i](#e4i), [E4j](#e4j) ; évolutions d'[E4a](#e4a) (menu ⋯, sixième onglet) d'[E1a](#e1a) (période importée) et d'[E4g](#e4g) (accès par jeton longue durée). Règles RF-REGL-04 à RF-REGL-07.
- **Dépendances** : lots 10 (projets et groupes), 11 (valeurs par défaut), 12 (usage).
- **Livrables** : retrait d'une source (sessions, usage, notifications et réglages du profil oubliés, désinstallation du suivi en direct, du canal et du serveur de Bosco, repli des groupes sur l'abonnement par défaut) ; période importée gardée en réglage, lecture en arrière-plan des transcripts plus anciens et compte de ceux qui restent ; onglet Données (taille de la base) ; réinitialisation (arrêt des tours et des bacs à sable, désinstallation dans chaque profil, effacement de la base, retour au premier lancement) ; choix de la période au premier lancement.
- **Critères de fin** : critères du périmètre ; après une réinitialisation, les profils n'ont plus aucun réglage de Bosco et leurs fichiers de sessions sont intacts ; les essais automatisés ne touchent jamais la base du poste.
- **Estimation** : 1,5 à 2,5 j.

#### Lot 14 · Projets adoptés et usage par projet

- **Statut** : proposé le 18/11/2026 (demande de l'utilisateur, selon la recommandation), livré le 18/11/2026 (fpasquet/bosco#66).
- **Objectif** : voir l'usage global par projet sans rien ajouter à la main : chaque dépôt git où une session a tourné devient un projet, et ce qui reste hors projet se lit par dossier.
- **Périmètre** : évolutions d'[E20a](#e20a), [E20c](#e20c), [E21b](#e21b) et [E23a](#e23a). Règles RF-CONT-25, RF-CONT-16, RF-CONT-18 et RF-CONT-21 amendées, RF-SESS-18 complétée.
- **Dépendances** : lots 10 (projets et groupes), 12 (usage), 13 (réinitialisation).
- **Livrables** : adoption des dépôts au démarrage, après une réinitialisation et à la lecture de chaque session ; dossier d'un projet retiré ignoré ; répartition par projet sans « autres », repliée au-delà de dix lignes, hors projet détaillé par dossier.
- **Critères de fin** : critères du périmètre ; sur une base existante, les dépôts des sessions déjà lues deviennent des projets au premier démarrage, sans action de la personne.
- **Estimation** : 0,5 à 1 j.

#### Lot 15 · Versions, releases et mises à jour

- **Statut** : proposé le 18/11/2026 (demande de l'utilisateur, selon la recommandation, DT-49), livré le 18/11/2026 (fpasquet/bosco#50, corrigé dans #68, accéléré dans #69) ; première bêta, v0.1.0-beta.1, publiée le 18/11/2026. Le site de documentation donne les fichiers de la dernière version stable et de la dernière bêta (page Télécharger, fpasquet/bosco#61 et #70).
- **Objectif** : publier des versions de Bosco comme une application qu'on installe et met à jour : un workflow Release sur les canaux stable et bêta, un journal des versions tiré des commits, et dans Bosco la version, les nouveautés et l'arrivée d'une version plus récente.
- **Périmètre** : [E4k](#e4k) ; évolutions d'[E4a](#e4a) (septième onglet), d'[E17a](#e17a) (relance pour mettre à jour) et d'[E18b](#e18b) (version de l'application Android). Règles RF-REGL-08 à RF-REGL-11, RF-APPS-05 et RF-APPS-06 ; NF-20.
- **Dépendances** : lot 4 (applications), lot 13 (onglet Données, dont la barre d'onglets s'allonge).
- **Livrables** : `cliff.toml` et `CHANGELOG.md` ; outil de version (`tools/release`) ; workflow Release (essai à blanc, beta, stable) ; AppImage, fichiers de mise à jour et APK signé ; contexte « about » du service (version, recherche des releases, bandeau) ; onglet À propos et bandeau de l'interface ; version dans l'agent utilisateur de l'application Android.
- **Critères de fin** : critères du périmètre ; un essai à blanc du workflow construit tous les fichiers sans rien publier ; aucune étiquette ni release n'est créée sans la personne.
- **Estimation** : 1 à 2 j.

#### Lot 16 · Branche ou worktree d'une session

- **Statut** : proposé le 19/11/2026 (demande de l'utilisateur, selon la recommandation, DT-50), développé dans fpasquet/bosco#72.
- **Objectif** : choisir, pour chaque projet d'une session, la branche ou le worktree où elle travaille, sur le poste comme en bac à sable, sans jamais changer la branche du dossier où la personne travaille.
- **Périmètre** : évolutions d'[E16a](#e16a) (« Branche ou worktree ») et d'[E16b](#e16b) (« Partir de » devient la même liste). Règle RF-SESS-19 ; critères CA-SESS-195 à CA-SESS-197.
- **Dépendances** : lot 6 (bacs à sable), lot 10 (projets, worktrees rangés avec leur projet).
- **Livrables** : lecture des branches et des worktrees d'un projet ; démarrage sur un worktree, ou sur une branche avec son worktree créé dans `.claude/worktrees` ; départ d'une copie depuis une branche ou un worktree ; liste groupée par type dans le formulaire.
- **Critères de fin** : critères du périmètre ; la branche active reste le défaut, et le dossier du projet garde sa branche quel que soit le choix.
- **Estimation** : 0,5 à 1 j.

#### Lot 17 · Valeur par défaut dans les menus des autorisations, du modèle et de l'effort

- **Statut** : proposé le 19/11/2026 (demande de l'utilisateur), développé dans fpasquet/bosco#74.
- **Objectif** : montrer la valeur par défaut des autorisations, du modèle et de l'effort là où on la choisit, « Défaut : Sonnet 5.5 », plutôt qu'une phrase sur son origine à côté de la puce.
- **Périmètre** : évolutions d'[E16a](#e16a) à [E16e](#e16e) et d'[E4g](#e4g). Règles RF-SESS-16 et RF-REGL-03 reformulées ; nouveau critère CA-SESS-198, et CA-SESS-157, CA-SESS-161, CA-SESS-164, CA-SESS-165, CA-REGL-19 et CA-REGL-20 reformulés.
- **Dépendances** : lot 11 (valeurs par défaut des sessions).
- **Livrables** : option « Défaut : … » cochée sans choix, avec l'origine dessous quand Bosco la règle ; plus de « choisi pour cette session » ni de « celui du profil Claude Code » à côté des puces ; page d'un profil sans « Celui du profil Claude Code ».
- **Critères de fin** : critères du périmètre ; revenir à « Défaut » rend la valeur par défaut.
- **Estimation** : 0,25 à 0,5 j.

### 9.3 Synthèse des charges

Charge en journées de relecture et de validation humaines, Claude Code écrivant le code.

| Lot | Complexité | Charge (jours) | Profils |
|---|---|---|---|
| Lot 0 · Socle | moyenne | 1 à 1,5 j | Claude Code, relecture |
| Lot 1a · Première version | forte | 2 à 2,5 j | Claude Code, relecture |
| Lot 1b · Suite des sessions | moyenne | 1,5 à 2 j | Claude Code, relecture |
| Lot 2 · Tâches et worker | forte | 3 à 5 j | Claude Code, relecture |
| Lot 3 · Contexte et isolation | moyenne | 1,5 à 2,5 j | Claude Code, relecture |
| Lot 4 · Applications | moyenne | 2 à 4 j | Claude Code, relecture |
| Lot 5 · Ressources du worker et enchaînement dessiné | moyenne | 1,5 à 2,5 j | Claude Code, relecture |
| Lot 6 · Sessions en bac à sable | moyenne | 2 à 3 j | Claude Code, relecture |
| Lot 7 · Une tâche se lit comme une session | moyenne | 1,5 à 2,5 j | Claude Code, relecture |
| Lot 8 · Quota de l'abonnement | moyenne | 1 à 2 j | Claude Code, relecture |
| Lot 9 · Les sessions d'abord | moyenne | 1 j | Claude Code, relecture |
| Lot 10 · Projets, groupes et navigation | moyenne | 4 à 6 j | Claude Code, relecture |
| Lot 11 · Valeurs par défaut des sessions et modes d'autorisation | moyenne | 2 à 3 j | Claude Code, relecture |
| Lot 12 · Usage | moyenne | 2 à 3 j | Claude Code, relecture |
| Lot 13 · Sources, historique importé et réinitialisation | moyenne | 1,5 à 2,5 j | Claude Code, relecture |
| Lot 14 · Projets adoptés et usage par projet | faible | 0,5 à 1 j | Claude Code, relecture |
| **Total** | | **28 à 44 j** | |

### 9.4 Hypothèses d'estimation

- Claude Code écrit le code et les tests ; le développeur relit, vérifie et valide. Le rythme dépend d'abord de sa disponibilité pour relire.
- Inclus : tests automatisés, recette, documentation d'installation. Exclus : macOS, distribution aux équipes.
- Ce sont des estimations indicatives, sans référence mesurée pour un développement entièrement mené par un agent.
- Ce qui fait varier : le test de NF-09 peut révéler un changement de comportement (lot 1a) ; un dépôt aux services atypiques peut allonger le lot 2 ; un Wi-Fi qui isole les appareils remet en cause [E4c](#e4c).

### 9.5 Planning indicatif

Date de départ hypothétique : lundi 9 novembre 2026. L'échéance de 2 à 3 jours porte sur les lots 0 et 1a. Avec le socle de qualité et les règles pour les agents (DT-23, DT-24), ces deux lots font 3 à 4 jours : le porteur du projet a retenu le socle complet et accepte ce jour de plus (07/11/2026, RQ-12).

```mermaid
gantt
  title Bosco
  dateFormat YYYY-MM-DD
  axisFormat %d/%m
  section Première version
  Lot 0 Socle :a0, 2026-11-09, 2d
  Lot 1a Première version :a1, after a0, 2d
  section Suite
  Lot 1b Suite des sessions :a2, after a1, 2d
  Lot 2 Tâches et worker :a3, after a1, 5d
  Lot 3 Contexte et isolation :a4, after a3, 2d
  Lot 4 Applications :a5, after a4, 3d
  Lot 5 Ressources du worker :a6, after a5, 2d
  Lot 6 Sessions en bac à sable :a7, after a6, 3d
  Lot 7 Tâche lue comme une session :a8, after a6, 2d
  Lot 8 Quota de l'abonnement :a9, after a8, 2d
```

Les lots 1b et 2 peuvent avancer en parallèle.
