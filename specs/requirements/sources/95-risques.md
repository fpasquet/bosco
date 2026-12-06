## 10. Risques et points ouverts

### 10.1 Risques

| Id | Risque | Probabilité | Impact | Parade |
|---|---|---|---|---|
| **RQ-01** | Une version de Claude Code change le comportement du hook d'autorisation, non documenté | Moyenne | Fort | NF-09 à chaque version ; repli : seul le terminal répond |
| **RQ-02** | Le format des transcripts change | Forte | Moyen | NF-08, priorité aux hooks, source marquée « À mettre à jour » |
| **RQ-03** | 2 à 3 jours trop courts pour le lot 1a, surtout pour la relecture | Moyenne | Moyen | Périmètre ordonné ; E1d et E1e peuvent glisser au lot 1b |
| **RQ-04** | Les tâches du worker épuisent les limites de l'abonnement, y compris pour les sessions interactives | Moyenne | Moyen | Quota de l'abonnement lu à chaque tour : seuils d'attente et d'arrêt (DT-39), plafond d'agents, relance |
| **RQ-05** | Un agent lit la copie de l'accès Claude et l'envoie vers un domaine autorisé | Faible | Fort | Liste blanche stricte, copie supprimée à la fin, tâches relues |
| **RQ-06** | Le Wi-Fi du bureau isole les appareils : le téléphone ne joint pas le poste | Moyenne | Faible | Essai dès le lot 1b |
| **RQ-07** | Connexion du téléphone interceptée sur le réseau : le certificat n'est pas vérifiable | Faible | Fort | Appairage par code, usage sur réseau de confiance, confirmation avant d'autoriser |
| **RQ-08** | Mémoire insuffisante avec des services lourds (`api-contenus`) | Moyenne | Moyen | Admission selon la mémoire libre, mesure au lot 2 |
| **RQ-09** | Un secret apparaît dans un transcript copié dans Bosco | Moyenne | Moyen | Base sur le poste seulement, droits restreints |
| **RQ-10** | Le passage à TypeScript 7 tarde (typescript-eslint pas prêt) ou révèle des écarts, ou une mise à jour de NestJS, MikroORM, Next.js ou Vitest casse la compatibilité ESM (stack vérifiée le 07/11/2026, DT-18) | Moyenne | Faible | TypeScript 6 reste pris en charge en attendant ; contrôle TypeScript 7 non bloquant en CI (DT-20) ; versions figées dans le fichier de verrouillage ; essai de DT-18 rejoué en CI ; mapping MikroORM sans décorateur dans les adaptateurs |
| **RQ-11** | `eslint-plugin-jsx-a11y` n'est plus mis à jour (6.10.2, octobre 2024) et déclare ESLint 9 au plus : une version d'ESLint peut le casser (DT-23) | Moyenne | Faible | Il fonctionne avec ESLint 10.14 (essai du 07/11/2026) ; vérifié à chaque montée d'ESLint ; s'il casse, retirer ses règles et garder le contrôle axe des scénarios (NF-17), qui couvre l'essentiel |
| **RQ-12** | Le socle de qualité (DT-23, DT-24) porte le lot 0 à 1 à 1,5 j : les lots 0 et 1a font 3 à 4 jours pour une échéance de 2 à 3 jours | Haute | Faible | Accepté le 07/11/2026 : socle complet dès le lot 0. L'outillage de l'essai est repris tel quel (configurations, frontières, tests) pour limiter le dépassement |
| **RQ-13** | Les bacs à sable occupent le disque : un clone complet par session, plus ce que l'agent installe | Moyenne | Faible | Disque affiché dans E2j, suppression du bac à sable, suppression 7 jours après le dernier message |
| **RQ-14** | Claude Code retire ou renomme le champ non documenté qui donne l'usage de l'abonnement | Moyenne | Moyen | `make claude-compat` le vérifie à chaque version ; sans lui, le quota n'est plus lu et le worker ne retient plus les tâches : le plafond d'agents et de tours reste |
| **RQ-15** | Les sessions pilotées s'appuient sur des comportements non documentés de Claude Code : outil de demande d'autorisation passé en ligne de commande (`--permission-prompt-tool stdio`), libellés « Approuver pour moi » et « Accès complet » déduits des modes `auto` et `bypassPermissions` | Moyenne | Fort | `make claude-compat` vérifie l'autorisation pilotée à chaque version ; repli documenté à étudier (`canUseTool` du SDK) ; mode `auto` grisé si le modèle ne le permet pas |
| **RQ-16** | « Accès complet » sur le poste laisse l'agent modifier et lancer des commandes sans rien demander | Moyenne | Fort | Confirmation à chaque session sur le poste ([E16e](#e16e)), bac à sable proposé à la place, puce en orange pendant toute la session |
| **RQ-17** | Anthropic restreint l'usage de l'abonnement par un outil tiers, ou ses conditions visent la copie de l'accès dans un bac à sable | Faible | Fort | Bosco lance le binaire de Claude Code non modifié avec la connexion du profil (DT-46) et ne relaie ni ne rafraîchit aucun jeton ; la copie de l'accès dans un bac à sable (règle 12) se réexamine à chaque évolution des conditions ; un jeton longue durée (`claude setup-token`, règle 7 du lot 5) se lit dans le fichier déclaré et passe par l'environnement du tour, sans copie dans le bac à sable ; repli : clé d'API par profil |

### 10.2 Points ouverts des specs

<!-- include: generated/points-ouverts.md -->
