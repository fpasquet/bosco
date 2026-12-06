## 11. Annexes

### 11.1 Inventaire des écrans

<!-- include: generated/inventaire.md -->

### 11.2 Décisions produit

| Date | Décision |
|---|---|
| 06/11/2026 | Proposition A retenue, avec les colonnes d'état de B |
| 06/11/2026 | Claude Code seulement ; filtre par profil ; coût estimé |
| 06/11/2026 | « Autoriser / Refuser » dans Bosco ; mobile pour tous les écrans |
| 06/11/2026 | Inactivité 15 min réglable ; pas de « toujours autoriser » ; notifications du bureau |
| 06/11/2026 | PR en brouillon à la validation : Jamais par défaut, Demander à chaque fois, Toujours |
| 07/11/2026 | Bosco autonome : il gère ses décisions ; intégrations GitHub, Jira et Confluence |
| 07/11/2026 | Isolation : conteneur jetable et services de test, mode unique |
| 07/11/2026 | Worker sur l'abonnement Claude ; téléphone sur le réseau local, sans VPN |
| 07/11/2026 | Pas de prototype ; développement par Claude Code, relecture humaine |
| 09/11/2026 | Conteneurs en cours visibles : agents, services de test et tours pilotés, avec leur consommation, sans démarrage à la main |
| 09/11/2026 | Enchaînement des tâches dessiné, rangé seul ; capacité du worker dans le formulaire de tâche |
| 17/11/2026 | Projets choisis par un navigateur de dossiers au lieu des dépôts découverts ; groupes de projets (n‑n) qui remplacent les socles, avec des instructions ; contexte rangé dans la page d'un projet ; session pilotée à plusieurs projets (DT-41) |
| 17/11/2026 | Navigation par lieux : clic sur un projet ou un groupe = sa page, menu ⋯ d'actions, Réglages en un seul endroit (Sources compris), fil d'Ariane sur chaque page ; lots des specs regroupés par zone (DT-42) |
| 17/11/2026 | Les tâches et le worker sortent des specs et du cahier des charges, rétablis par une PR brouillon ; la source « worker » laisse la place à « Bacs à sable » (DT-43) |
| 17/11/2026 | Valeurs par défaut des sessions (profil, autorisations, modèle, effort) à chaque niveau : profil, projet, groupe, session ; cinq modes d'autorisation avec icônes, dont « Approuver pour moi » et « Accès complet » confirmé sur le poste (DT-44) |
| 17/11/2026 | Page Usage : activité de Bosco, tokens, cache, coût estimé, graphique quotidien, quota et répartition, avec filtres ; remplace l'onglet Coûts de l'historique (DT-45) |
| 18/11/2026 | Chaque dépôt git où une session a tourné devient un projet de lui-même ; l'Usage liste tous les projets et détaille le hors projet par dossier (DT-47) |
| 18/11/2026 | Un bac à sable démarre les services de données du fichier Compose de son projet (bases, caches), isolés et propres à la session ; un mode d'autorisation choisi pendant un tour vaut pour ce tour (DT-48) |
| 18/11/2026 | Versions publiées par un workflow Release, en stable ou en bêta, avec un journal des versions ; onglet À propos, version plus récente signalée, AppImage qui se met à jour seule (DT-49) |
| 19/11/2026 | Chaque session choisit la branche ou le worktree de chaque projet, la branche active par défaut ; sur le poste, une autre branche reçoit son worktree plutôt que de changer la branche du dossier du projet (DT-50) |
| 19/11/2026 | Sans choix, le modèle et l'effort d'une nouvelle session affichent « Défaut : … » et leur menu coche cette option, l'origine passant dessous ; la page d'un profil dit « Défaut : … » à la place de « Celui du profil Claude Code » (demande de l'utilisateur) |

<!-- include: lots/mis-de-cote.md -->
