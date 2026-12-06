# Bosco · Cahier des charges

| | |
|---|---|
| Version | 0.49 · 19/11/2026 |
| Statut | Brouillon, à relire |
| Lecteurs | Claude Code (développement), le développeur (relecture et validation) |
| Specs UI | [artifact des specs](https://claude.ai/artifact/Uxbwu4Wk8Qs3SVn4RjZFz1) |
| Cadrage | [document de cadrage](https://claude.ai/artifact/5zNvQgowE6pa2zYRTJwh4J) |
| Prototype | aucun |
| Rédigé à partir de | specs du 07/11/2026 : 4 fonctionnalités, 14 écrans, 40 états |

**Sommaire**

- [1. Présentation du projet](#1-presentation-du-projet)
  - [1.1 Objet du document](#11-objet-du-document)
  - [1.2 Contexte et enjeux](#12-contexte-et-enjeux)
  - [1.3 Objectifs](#13-objectifs)
  - [1.4 Périmètre](#14-perimetre)
  - [1.5 Documents de référence](#15-documents-de-reference)
  - [1.6 Glossaire](#16-glossaire)
- [2. Utilisateurs et rôles](#2-utilisateurs-et-roles)
  - [2.1 Personas](#21-personas)
  - [2.2 Rôles et permissions](#22-roles-et-permissions)
- [3. Spécifications fonctionnelles et UI](#3-specifications-fonctionnelles-et-ui)
  - [3.1 Sessions](#31-sessions)
  - [3.2 Tâches](#32-taches)
  - [3.3 Projets, groupes et contexte](#33-projets-groupes-et-contexte)
  - [3.4 Applications](#34-applications)
  - [3.5 Réglages](#35-reglages)
- [4. Interface et identité visuelle](#4-interface-et-identite-visuelle)
  - [4.1 Principes](#41-principes)
  - [4.2 Logo](#42-logo)
  - [4.3 Identité visuelle (tokens)](#43-identite-visuelle-tokens)
  - [4.4 Composants](#44-composants)
  - [4.5 Responsive et mobile](#45-responsive-et-mobile)
  - [4.6 Accessibilité](#46-accessibilite)
- [5. Exigences non fonctionnelles](#5-exigences-non-fonctionnelles)
- [6. Architecture](#6-architecture)
  - [6.1 Vue d'ensemble](#61-vue-densemble)
  - [6.2 Composants](#62-composants)
  - [6.3 Flux principaux](#63-flux-principaux)
  - [6.4 Modèle de données](#64-modele-de-donnees)
  - [6.5 Intégrations externes](#65-integrations-externes)
  - [6.6 Sécurité applicative](#66-securite-applicative)
  - [6.7 Conception du domaine](#67-conception-du-domaine)
  - [6.8 Anti-patterns à éviter](#68-anti-patterns-a-eviter)
  - [6.9 Décisions d'architecture](#69-decisions-darchitecture)
- [7. Stack technique](#7-stack-technique)
  - [7.1 Choix](#71-choix)
  - [7.2 Structure du code](#72-structure-du-code)
  - [7.3 Qualité du code](#73-qualite-du-code)
  - [7.4 Règles pour les agents](#74-regles-pour-les-agents)
- [8. Infrastructure et exploitation](#8-infrastructure-et-exploitation)
  - [8.1 Hébergement](#81-hebergement)
  - [8.2 Environnements](#82-environnements)
  - [8.3 Topologie et réseau](#83-topologie-et-reseau)
  - [8.4 Conteneurs et exécution](#84-conteneurs-et-execution)
  - [8.5 CI/CD](#85-cicd)
  - [8.6 Configuration, secrets et infrastructure as code](#86-configuration-secrets-et-infrastructure-as-code)
  - [8.7 Observabilité](#87-observabilite)
  - [8.8 Sauvegardes et reprise](#88-sauvegardes-et-reprise)
  - [8.9 Sécurité de l'infrastructure](#89-securite-de-linfrastructure)
  - [8.10 Coûts estimés](#810-couts-estimes)
- [9. Évolutions](#9-evolutions)
  - [9.1 Retour des tâches et du worker](#91-retour-des-taches-et-du-worker)
- [10. Risques et points ouverts](#10-risques-et-points-ouverts)
  - [10.1 Risques](#101-risques)
  - [10.2 Points ouverts des specs](#102-points-ouverts-des-specs)
- [11. Annexes](#11-annexes)
  - [11.1 Inventaire des écrans](#111-inventaire-des-ecrans)
  - [11.2 Décisions produit](#112-decisions-produit)

## <a id="1-presentation-du-projet"></a>1. Présentation du projet

### <a id="11-objet-du-document"></a>1.1 Objet du document

Ce document fixe ce qu'il faut construire, comment, et dans quel ordre. Il sert de référence à Claude Code pendant le développement et au développeur pour la recette. Les specs UI restent la référence des écrans : maquettes desktop et mobile, annotations, parcours. Ce document ne les remplace pas ; il en reprend les règles et y ajoute les critères d'acceptation et la partie technique.

### <a id="12-contexte-et-enjeux"></a>1.2 Contexte et enjeux

Plusieurs sessions Claude Code tournent en même temps sur le poste, dans plusieurs dépôts : deux profils interactifs (pro et perso) et des sessions sans terminal. Rien ne dit aujourd'hui laquelle attend une réponse, où en sont les autres, ni combien elles coûtent. Il faut passer d'un terminal à l'autre pour le savoir.

Bosco est un poste de pilotage local. Son nom vient du bosco, le maître d'équipage d'un navire, qui fait travailler l'équipage et rend compte au capitaine : ici, l'équipage, ce sont les sessions, y compris celles que Bosco pilote, et le capitaine, c'est le développeur. Il découvre les sessions sans rien leur demander, signale celles qui attendent, permet d'autoriser une commande sans changer de fenêtre, puis de confier du travail à Claude Code et de le relire avant toute fusion.

### <a id="13-objectifs"></a>1.3 Objectifs

| Objectif | Vérification |
|---|---|
| Une session ouverte sur le poste apparaît sans action de l'utilisateur | [E1b](#e1b), RF-SESS-01 |
| Une session qui attend se voit en moins de 3 secondes | NF-01 |
| Une autorisation se donne depuis Bosco ou depuis le terminal | [E2b](#e2b), RF-SESS-03 |
| Une session lancée dans Bosco se pilote depuis le poste ou le téléphone, sur un ou plusieurs projets | [E16a](#e16a), [E2k](#e2k), RF-SESS-04, RF-SESS-14 |
| Un agent en bac à sable ne voit ni les autres projets ni les accès du poste | [E2j](#e2j), [E11a](#e11a), RF-SESS-12 |

### <a id="14-perimetre"></a>1.4 Périmètre

- **Inclus** : les lots des specs (sessions ; projets, groupes et contexte ; applications ; réglages), sur Linux, pour un seul utilisateur sur son poste.
- **Exclus de cette version** : macOS, distribution aux équipes, partage entre postes, autres agents que Claude Code, tâches programmées, notifications sur le téléphone, accès au téléphone hors du réseau local.

### <a id="15-documents-de-reference"></a>1.5 Documents de référence

| Document | Lien | Date |
|---|---|---|
| Specs UI | [artifact](https://claude.ai/artifact/Uxbwu4Wk8Qs3SVn4RjZFz1) | 07/11/2026 |
| Document de cadrage | [artifact](https://claude.ai/artifact/5zNvQgowE6pa2zYRTJwh4J) | 07/11/2026 |

### <a id="16-glossaire"></a>1.6 Glossaire

| Terme | Définition |
|---|---|
| Session | Une conversation Claude Code, ouverte dans un terminal ou pilotée par Bosco, sur le poste ou dans un bac à sable |
| Profil | Dossier de configuration Claude Code : pro ou perso ; les bacs à sable ont le leur, tenu par Bosco |
| T'attend | État d'une session qui a demandé une autorisation ou terminé son tour |
| Suivi en direct | Réglages ajoutés à un profil pour que Claude Code prévienne Bosco |
| Projet | Dossier de travail ajouté à Bosco, le plus souvent un dépôt git ; ses sessions s'y rangent (anciennement « dépôt ») |
| Groupe | Ensemble nommé de projets (un client, une technologie), avec des instructions transmises à leurs agents ; remplace le socle |
| Décision | Choix de projet transmis aux agents une fois accepté |

## <a id="2-utilisateurs-et-roles"></a>2. Utilisateurs et rôles

### <a id="21-personas"></a>2.1 Personas

**Le développeur**, seul utilisateur de cette version. Il fait tourner plusieurs sessions Claude Code en parallèle, garde Bosco ouvert à côté de ses terminaux, et consulte parfois son téléphone. Écrans les plus utilisés : [E1b](#e1b), [E2b](#e2b), E5b, E7a.

### <a id="22-roles-et-permissions"></a>2.2 Rôles et permissions

Bosco n'a pas de comptes. La distinction qui compte oppose l'utilisateur aux agents, et le poste au téléphone.

| Action | Sur le poste | Téléphone appairé | Agent |
|---|---|---|---|
| Autoriser ou refuser une commande | Oui | Oui, avec confirmation | Non |
| Proposer une décision | Oui | Non | Oui |
| Accepter, modifier ou abandonner une décision | Oui | Accepter ou refuser seulement | Non |
| Créer une décision, ajouter un projet, régler un groupe et ses instructions | Oui | Non | Non |
| Démarrer une session avec un groupe | Oui | Oui | Non |
| Modifier les droits, l'isolation, les intégrations, les sources | Oui | Non | Non |
| Appairer un téléphone | Oui | Non | Non |
| Ajouter un dossier surveillé | Oui | Non | Non |

## <a id="3-specifications-fonctionnelles-et-ui"></a>3. Spécifications fonctionnelles et UI

Cette partie reprend les specs UI, fonctionnalité par fonctionnalité. Chaque écran renvoie à sa page dans les specs, où se trouvent les maquettes desktop et mobile. Les règles fonctionnelles de la fonctionnalité (**RF-…**) et les règles de chaque écran sont celles des specs. Les critères d'acceptation (**CA-…**) les traduisent en vérifications pour la recette.

### <a id="31-sessions"></a>3.1 Sessions

#### Règles fonctionnelles de la fonctionnalité

- **RF-SESS-01** · **1. Une session est découverte sans action de ta part** : toute session Claude Code écrite dans un dossier de configuration surveillé apparaît dans Bosco, avec son projet, sa branche et son profil (pro ou perso, ou les bacs à sable tenus par Bosco). Elle se range dans le projet qui contient son dossier de travail, sinon sous « Hors projet » ([E20a](#e20a)). Bosco lit ces fichiers sans jamais les modifier.
- **RF-SESS-02** · **2. Une session a un seul état** : T'attend (autorisation demandée, ou tour terminé : l'agent a rendu la main), En cours, Inactive (aucun événement depuis 15 min sans être close ; délai réglable dans les sources). Un tour terminé resté sans réponse devient lui aussi Inactive après ce délai. Sans suivi en direct, Bosco ne peut pas savoir qu'une session attend : seuls En cours et Inactive sont disponibles, Terminée et En échec. T'attend passe toujours en premier.
- **RF-SESS-03** · **3. Une autorisation se donne depuis Bosco ou depuis le terminal**, au choix : la première réponse l'emporte et l'autre écran se met à jour. Les boutons « Autoriser » et « Refuser » n'existent que si le suivi en direct est installé pour ce profil ; sinon seul « Ouvrir » est proposé. Une autorisation vaut pour une seule commande : pas de « toujours autoriser » depuis Bosco.
- **RF-SESS-04** · **4. Bosco écrit aux sessions qu'il pilote** : une session démarrée dans Bosco ([E16a](#e16a)), ou une session close reprise en lui écrivant ([E2g](#e2g)), se pilote depuis Bosco, sur le poste comme sur le téléphone : messages, questions de l'agent, autorisations selon le mode choisi au démarrage, parmi cinq (Demander, Accepter les modifications, Plan, Approuver pour moi, Accès complet ; règle 17), avec des valeurs par défaut réglables (règle 16). Elle tourne sur le poste, dans le dossier du projet principal et avec l'abonnement choisi au démarrage (celui du groupe, sinon l'abonnement par défaut), comme dans un terminal, ou dans un bac à sable si on le choisit au démarrage (règle 12) ; elle peut toucher plusieurs projets (règle 14). Une session ouverte dans un terminal se répond dans son terminal : Bosco en montre le dernier message et le dossier, mais ne peut pas mettre un terminal au premier plan.
- **RF-SESS-05** · **5. Le coût est une estimation** au tarif public des modèles, calculée à partir des tokens (cache compris), même sous abonnement. Un modèle dont le tarif n'est pas connu apparaît « non chiffré ». Le coût du jour additionne les sessions commencées aujourd'hui.
- **RF-SESS-06** · **6. La vue d'ensemble se regroupe par projet, par groupe ou par état** : tableau par projet, tableau par groupe ([E1g](#e1g)), ou colonnes par état. Une session à plusieurs projets se range sous son projet principal, et apparaît dans chaque groupe qui contient l'un de ses projets. Le choix est gardé d'une visite à l'autre.
- **RF-SESS-07** · **7. Bosco reste sur le poste** : rien n'est envoyé ailleurs, et il n'écoute que sur le poste tant que l'accès téléphone n'est pas activé. L'accès depuis le téléphone est désactivé par défaut ; il s'active pour le réseau local ([E4c](#e4c)), en connexion chiffrée, avec un code d'appairage. Sur mobile, « Autoriser » demande une confirmation.
- **RF-SESS-08** · **8. Bosco notifie ce qui t'attend et ce qui est fini, selon tes réglages** : une autorisation demandée, une question de l'agent, une fin de tour qui finit par une question ; une fin de tour après un long tour (2 min par défaut), une session terminée (désactivée par défaut). La notification du bureau part même quand Bosco n'est pas au premier plan ; devant Bosco, un message bref la remplace. Le centre de notifications garde tout 7 jours (E15).
- **RF-SESS-09** · **9. Une session se reprend seulement quand elle est close** : reprendre une session encore ouverte mélangerait deux conversations. La commande de reprise n'apparaît donc que pour une session close. Entre deux tours, une session pilotée par Bosco est close : elle se reprend dans un terminal (commande de reprise) ou dans Bosco (en lui écrivant). Tant qu'un terminal l'a rouverte, Bosco ne lui écrit plus, sauf par le canal de Bosco : une session lancée avec ce canal reçoit dans son terminal les messages écrits dans Bosco, en texte seulement ([E2i](#e2i), [E4f](#e4f)).
- **RF-SESS-10** · **10. Bosco garde sa propre copie des sessions** : Claude Code efface ses fichiers après 30 jours par défaut. L'historique reste lisible et chiffré dans Bosco, mais une session effacée par Claude Code ne se reprend plus.
- **RF-SESS-11** · **11. Bosco se présente au premier lancement** : un bloc de bienvenue (logo, ce que fait Bosco, ses trois usages) précède le choix des profils, dans la page et sans fenêtre à fermer. Il se rouvre à tout moment depuis le logo (« À propos de Bosco »), avec l'origine du nom : le bosco est le maître d'équipage d'un navire.
- **RF-SESS-12** · **12. Une session pilotée peut tourner dans un bac à sable** : au démarrage ([E16b](#e16b)), on choisit où elle tourne, sur le poste ou dans un bac à sable. Le bac à sable est un conteneur sur le poste, isolé du poste ([E11a](#e11a)) : il ne voit qu'une copie de chaque projet de la session, sur la branche de la session, et l'accès à l'abonnement choisi, jamais les fichiers, les accès ni les autres projets du poste ; sa sortie réseau se limite aux domaines autorisés, et chaque refus s'affiche dans le fil ([E2j](#e2j)). Elle se pilote comme les autres sessions, en « Accepter les modifications » par défaut, seulement quand ni le profil, ni le groupe, ni le projet ne règlent les autorisations (règle 16). Le travail reste dans le bac à sable, qui survit à l'arrêt de son conteneur, jusqu'à ce que « Récupérer la branche » la rapatrie dans le projet du poste, sans toucher à la branche courante ; pour une session à plusieurs projets, « Récupérer les branches » rapatrie celles qui ont du travail, projet par projet. Le conteneur reste démarré pendant la session, s'arrête après 30 min sans message et redémarre au message suivant ; il n'est recréé que pour reprendre une session terminée, ou s'il a disparu. Elle ne se reprend que dans Bosco : la reprendre dans un terminal du poste la sortirait du bac à sable. L'accès à l'abonnement est une copie de celui du profil, gardée hors du conteneur et retirée avec le bac à sable ; rien d'autre du profil n'entre (ni ses serveurs, ni ses connecteurs) : les instructions, skills et commandes du projet viennent avec la copie. Le bac à sable est supprimé 7 jours après le dernier message, ou plus tôt à la main ; si la branche a du travail non récupéré, une notification le dit la veille. Les services de données du fichier Compose du projet (une base, un cache, sur une image toute faite) démarrent avec le bac à sable, sur son réseau privé, sans port publié sur le poste et avec leurs propres données, effacées avec lui ; l'agent les joint par leur nom de service. Ceux qui se construisent depuis le dépôt ou montent un dossier du poste ne démarrent pas : l'agent lance le code lui-même (DT-48).
- **RF-SESS-13** · **13. Le quota de l'abonnement retient les sessions pilotées** : Bosco lit à chaque tour piloté la part utilisée de la fenêtre de 5 h et de la semaine de l'abonnement de la session ([E11c](#e11c)). Au-delà du seuil d'attente (50 % de 5 h, 70 % de la semaine par défaut), un message à une session retenue est refusé avec la raison, et un message en attente n'est pas envoyé ; au-delà du seuil d'arrêt (80 %, 90 %), le tour en cours s'interrompt et le fil en dit la raison. Les seuils retiennent les sessions en bac à sable, et aussi, au choix, celles pilotées sur le poste ; une session lancée dans un terminal n'est jamais touchée. Une nouvelle session propose l'abonnement du groupe choisi, sinon l'abonnement par défaut, réglé dans [E11c](#e11c).
- **RF-SESS-14** · **14. Une session pilotée peut porter sur plusieurs projets** : au démarrage ([E16c](#e16c), [E16d](#e16d)), on choisit un groupe ou plusieurs projets. La session tourne dans le projet principal, qui est son dossier de travail, et voit les autres, qu'elle peut lire et modifier, avec leurs instructions ([E9f](#e9f)). Elle se range sous son projet principal (« api-tarifs +2 », [E2k](#e2k)) ; la page d'un projet montre aussi, à part, les sessions qui le touchent ([E21c](#e21c)). Sur le poste, l'avertissement « session déjà ouverte dans ce dossier » vaut pour chaque projet. En bac à sable, chaque projet a sa copie, sur la même branche de session ; la sortie réseau réunit les domaines de tous les projets, et un nom de branche déjà pris dans l'un d'eux est refusé. Une session lancée dans un terminal n'a qu'un projet, celui de son dossier. Claude Code ne lit les instructions des projets ajoutés qu'avec une variable d'environnement, et ne garde pas ces projets d'un tour à l'autre (essai du 17/11/2026 sur Claude Code 2.1.326) : Bosco les repasse à chaque tour avec cette variable, et la commande affichée pour reprendre la session dans un terminal les ajoute aussi. Un projet sans git ne tourne pas en bac à sable : le choix « Bac à sable » est alors grisé, avec sa raison.
- **RF-SESS-15** · **15. Chaque page dit sa place dans la navigation** : un fil d'Ariane au-dessus du titre donne à la page une place fixe, quelle que soit la façon d'y arriver (barre latérale, menu ⋯, tableau, notification), et l'entrée correspondante de la barre latérale est active. La page d'un projet est « Projets › api-tarifs » (« › Contexte » pour l'onglet Contexte, « › DEC-6 » pour une décision) ; celle d'un groupe, « Groupes › Club des Trois Lacs » ; la liste des projets, « Projets » ; une session, « Projets › api-tarifs » au-dessus de son titre, avec son projet principal (« Hors projet » sans projet), et c'est ce projet qui est actif dans la barre latérale, sinon la vue d'ensemble ; une nouvelle session, « Nouvelle session », précédé du projet ou du groupe d'où elle part ; les réglages, « Réglages › Sources » et ses autres onglets, avec « Réglages » actif. La vue d'ensemble, l'historique et l'usage, pages de premier niveau, n'ont pas de fil : leur titre dit leur place. Sur le téléphone, le fil devient le retour de l'écran poussé.
- **RF-SESS-16** · **16. Les sessions démarrent avec des valeurs par défaut, dont l'origine s'affiche** : le profil, les autorisations, le modèle et l'effort ont une valeur par défaut à chaque niveau. Pour les autorisations, le modèle et l'effort, l'ordre est : le choix fait pour la session, puis le groupe choisi (session lancée avec un groupe), puis le projet principal, puis le profil (réglé dans Bosco, [E4g](#e4g)), puis ce que dit le profil Claude Code. Le profil lui-même suit : la session, le groupe, le projet, le profil par défaut ([E11c](#e11c)). Sans choix, les autorisations, le modèle et l'effort cochent la première option de leur menu, qui donne la valeur par défaut (« Défaut : Demander », « Défaut : Sonnet 5.5 », « Défaut : effort élevé ») et, sous elle, le niveau de Bosco qui la règle (« défaut du groupe », « défaut du projet api-tarifs », « défaut en bac à sable ») ; une valeur lue dans le profil Claude Code n'a pas d'origine écrite, et rien ne s'écrit à côté des puces. En bac à sable, sans valeur réglée à aucun niveau, le mode est « Accepter les modifications » (règle 12). Les choix se font au démarrage et se changent ensuite entre deux tours ([E2e](#e2e)). Bosco garde ses réglages, sans modifier le profil Claude Code.
- **RF-SESS-17** · **17. Une session pilotée a cinq modes d'autorisation** : Demander (chaque autorisation arrive dans Bosco), Accepter les modifications (celles des fichiers passent, le reste est demandé), Plan (l'agent propose un plan avant de toucher aux fichiers), Approuver pour moi (un vérificateur examine chaque demande) et Accès complet (aucune demande). Chacun a son icône, et la puce de la barre d'outils la montre avec le libellé. Approuver pour moi dépend du modèle : il est grisé, avec sa raison (« Pas disponible avec ce modèle »), quand le modèle choisi ne le permet pas, et Claude Code le suspend après 3 refus de suite ou 20 au total : les demandes reviennent alors dans Bosco et le fil le dit ([E2e](#e2e)). Accès complet est permis partout, en orange : sur le poste, le choisir ouvre à chaque session une confirmation ([E16e](#e16e)), qui vaut aussi pour un défaut réglé à un niveau ; en bac à sable, aucune confirmation, car le bac à sable est isolé du poste. Un mode choisi pendant un tour vaut tout de suite, pour ce tour : la demande en attente passe si le nouveau mode la couvre (DT-48).
- **RF-SESS-18** · **18. La page Usage montre ce que consomment les sessions**, d'après leurs transcripts et ceux de leurs sous-agents (tokens d'entrée, de sortie, de lecture et d'écriture du cache, tours, modèle) : [E23a](#e23a), et [E23b](#e23b) une fois filtrée. Le coût est estimé au tarif public de l'API (règle 5) ; un modèle sans tarif connu est exclu du coût et signalé. La réutilisation du cache est la lecture du cache divisée par l'entrée plus la lecture du cache. Le quota de chaque abonnement est celui que Claude Code donne à chaque tour (règle 13). L'activité de Bosco compte les sessions pilotées lancées, le temps de travail des agents (durée cumulée des tours), les bacs à sable créés, les branches récupérées et les PR créées, repérées dans le fil des sessions (la commande qui crée une PR et l'adresse qu'elle rend) : une PR créée hors d'une session n'est pas comptée. Les filtres (période, profil, projet ou groupe, modèle) valent pour toute la page, sauf le quota, qui se lit par abonnement ; ils sont gardés d'une visite à l'autre, et la période ne remonte pas avant l'historique conservé. Une session à plusieurs projets compte pour chacun des projets du groupe qu'elle touche, une seule fois dans les totaux du groupe. La répartition par projet liste tous les projets, les plus gros d'abord, sans « autres » : les dix premiers d'emblée, les suivants sous « Afficher les N autres » ; une session hors projet compte pour son dossier (sa racine git, celle d'origine pour un worktree, sinon son dossier de travail ; un dossier temporaire ou de Bosco compte pour un), pour qu'aucun coût ne se perde dans un seul « Hors projet » (18/11/2026, DT-47).
- **RF-SESS-19** · **19. Une session choisit la branche ou le worktree de chaque projet** : au démarrage ([E16a](#e16a), [E16b](#e16b)), une liste par projet git propose la branche active de son dossier, le défaut, marquée d'un badge, puis ses worktrees et ses branches locales ouvertes nulle part, rangés sous leur groupe qui dit leur type, et filtrés par une recherche en tête de la liste. Sur le poste, la branche active garde le dossier du projet, un worktree fait tourner la session dans son dossier, une autre branche reçoit un worktree que Bosco crée dans .claude/worktrees du projet, exclu du statut de git par l'exclusion locale du dépôt : le dossier où la personne travaille ne change jamais de branche. En bac à sable, le choix donne le point de départ de la copie ; sans choix, la branche de départ réglée pour le projet, sinon la branche active. Une branche ou un worktree que le dépôt ne connaît pas est refusé.

#### <a id="e1"></a>E1 · Vue d'ensemble

[specs](https://specs.bosco.suitebase.dev/ui/sessions/e1.html) · `sessions/e1.html` · implémentation : **Livré (E1a : choix de la période importée, développé dans feat/data-management (fpasquet/bosco#63). Développé (feat/navigation-by-place, feat/multi-project-sessions) : barre latérale par lieu, clic sur un projet ou un groupe qui ouvre sa page, E1c retiré, vue d'ensemble par groupe (E1g), sessions à plusieurs projets rangées sous leur projet principal. Accepté (feat/session-defaults) : dans la vue par groupe, « api-tarifs +2 » suit le titre de la session, sur sa ligne. « À propos de Bosco » depuis le logo (règle 11), ajouté dans feat/finish-sandbox-and-sources.)**

##### <a id="e1a"></a>E1a · Vue d'ensemble : premier lancement

Au tout premier lancement, Bosco se présente en quelques lignes, puis demande quels profils surveiller. Aucune session n'est affichée : Bosco a repéré des dossiers de configuration de Claude Code sur le poste et demande lesquels surveiller. Rien n'est lu avant la validation. Un second encart propose d'installer le suivi en direct, sans obligation.

- **Depuis** le premier lancement de Bosco
- **Ensuite** [E1b](#e1b) après « Surveiller ces profils » · [E4b](#e4b) via l'encart « Suivi en direct » · [E1e](#e1e) pendant la lecture des sessions

Règles de l'écran :

1. Bienvenue : le logo, ce que fait Bosco en une phrase et ses trois usages (sessions qui t'attendent, autorisations, bacs à sable), au-dessus du choix des profils, sans fenêtre à fermer (règle 11). Le même texte, avec l'origine du nom, se rouvre à tout moment depuis le logo de la barre latérale ou de l'en-tête du téléphone (« À propos de Bosco »).
2. Détection automatique des dossiers de configuration de Claude Code présents sur le poste : le dossier par défaut et ceux des autres profils (règle 1). Les deux sont cochés d'office ; en décocher un l'exclut de la surveillance.
3. Rien n'est lu avant « Surveiller ces profils ». Bosco lit les sessions sans jamais modifier les fichiers des profils (règles 1 et 7) ; les nombres de dossiers et la date de la dernière session viennent d'un simple aperçu des dossiers.
4. Sessions passées importées : celles des 30 derniers jours par défaut, ou tout l'historique encore présent dans les profils, rejoignent l'historique ([E3a](#e3a)) ; le choix se change ensuite dans l'onglet Données des Réglages ([E4i](#e4i), règle 5 de la fonctionnalité « Réglages »). Les sessions encore ouvertes apparaissent dans la vue d'ensemble.
5. Le suivi en direct est facultatif, mais indispensable pour savoir qu'une session t'attend : sans lui, Bosco lit les sessions mais ne voit pas les attentes en temps réel, et le bandeau T'attend n'apparaît pas. L'installation se fait par profil dans [E4b](#e4b) ; « Plus tard » masque l'encart, qui reste disponible dans les sources.

**Mobile** : le même bloc en pleine largeur, avec le bouton principal collé en bas (44 px). L'ajout d'un autre dossier se fait depuis le poste, comme l'installation du suivi en direct.

##### <a id="e1b"></a>E1b · Vue d'ensemble : regroupée par projet

L'écran d'accueil, ouvert toute la journée à côté des terminaux. Le bandeau du haut réunit les sessions qui t'attendent, avec leur dernier message : on peut autoriser une commande sans quitter l'écran. Dessous, toutes les sessions ouvertes, groupées par projet, se comparent ligne à ligne.

- **Depuis** l'ouverture de Bosco, l'entrée « Vue d'ensemble », ou [E1a](#e1a) une fois une source activée · le fil d'Ariane des autres pages quand elles y renvoient
- **Ensuite** [E2b](#e2b) au clic sur une session qui t'attend · [E2a](#e2a) sur une session en cours · [E1d](#e1d) avec « Regrouper par : État » · [E1f](#e1f) si Bosco ne répond plus · [E21c](#e21c) au clic sur un projet de la barre latérale, [E22d](#e22d) sur un groupe · [E20d](#e20d) avec le ⋯ d'un projet ou d'un groupe

Règles de l'écran :

1. Le bandeau n'apparaît que si au moins une session t'attend ; il disparaît quand la dernière reçoit sa réponse. Tri : la plus ancienne attente en premier. Il reste en tête même en regroupement par projet, parce que c'est la première chose à traiter. Une notification du bureau signale chaque nouvelle attente (règle 8). Sans suivi en direct, pas de bandeau : une ligne discrète propose de l'installer ([E4b](#e4b)).
2. « Autoriser » et « Refuser » n'existent que pour une **autorisation demandée** quand le suivi en direct est installé (règle 3). Un tour terminé n'a que « Voir la session » (règle 4) : la réponse se donne dans le terminal de la session. « Refuser » ouvre le détail [E2b](#e2b) pour écrire un motif, transmis à l'agent. Si la réponse a déjà été donnée dans le terminal, la ligne disparaît et un message bref l'indique.
3. « Regrouper par » bascule entre trois choix : ce tableau par projet, le tableau par groupe ([E1g](#e1g)) et les colonnes par état ([E1d](#e1d)). Une session à plusieurs projets se range sous son projet principal (« api-tarifs +2 », [E2k](#e2k)). Le choix est gardé d'une visite à l'autre (règle 6).
4. Le coût du jour additionne les sessions commencées aujourd'hui, terminées comprises. Il est estimé au tarif public des modèles à partir des tokens, cache compris, même quand le compte est sous abonnement (règle 5).
5. Toute la ligne ouvre le détail de la session ([E2](#e2a)). Dans chaque projet, tri par état (T'attend, En cours, Inactive), puis par activité la plus récente. La marque « perso » distingue la session lancée avec le second dossier de configuration de Claude Code. Les sessions terminées ne sont pas ici : elles vont dans l'historique ([E3a](#e3a)). Un monodépôt (creneaux, sejours, maison) est un seul projet : ses sessions se rangent sous lui, et le paquet qu'elles touchent se lit dans le chemin (« creneaux/packages/paiement »).
6. « Nouvelle session » démarre une session sans terminal : formulaire [E16a](#e16a). Sur mobile, le bouton rond « + » en bas à droite fait la même chose.

**Mobile** : la ligne du tableau devient une ligne de liste (état, titre, branche et dernière action, activité). « Autoriser » et « Refuser » passent en grands boutons de 44 px ; sur mobile, « Autoriser » demande une confirmation ([E2b](#e2b)). Les profils de la barre latérale passent dans le bouton de filtres de l'en-tête ; les projets et les groupes s'ouvrent depuis l'onglet « Projets » ([E20a](#e20a)).

##### <a id="e1c"></a>E1c · Vue d'ensemble : filtrée par projetRetiré

Ancienne vue d'ensemble limitée à un projet ou à un groupe, ouverte par un clic dans la barre latérale. L'identifiant est gardé pour ne pas le réutiliser.

##### <a id="e1d"></a>E1d · Vue d'ensemble : regroupée par état, en colonnes

Le même regroupement lu par état : une colonne par situation, chaque session en carte. La colonne T'attend remplace le bandeau d'E1b ; les cartes « En cours » montrent les trois dernières actions de l'agent pour voir d'un coup d'œil s'il avance.

- **Depuis** [E1b](#e1b) avec « Regrouper par : État »
- **Ensuite** [E2b](#e2b) au clic sur une session qui t'attend · [E2a](#e2a) sur une session en cours

Règles de l'écran :

1. Les mêmes sessions qu'en [E1b](#e1b), lues par état. Une carte change de colonne d'elle-même quand l'état de la session change (règle 2). Les terminées du jour sont en bas de la dernière colonne et renvoient à l'historique ([E3a](#e3a)) pour le reste ; les cartes d'une colonne sont triées par activité la plus récente.
2. Mini-fil : les trois dernières actions de l'agent, la plus récente en haut, pour voir s'il avance ou s'il tourne en rond. Sur mobile, un balayage horizontal passe d'une colonne à l'autre, en plus des puces d'état en haut.
3. La colonne T'attend remplace le bandeau d'E1b : mêmes boutons et mêmes règles. « Autoriser » et « Refuser » n'existent que pour une autorisation demandée (règle 3) ; un tour terminé n'a que « Voir la session » (règle 4). Une carte entière ouvre le détail de la session ([E2](#e2b)).
4. « Regrouper par » propose trois choix (projet, groupe, état) et garde le dernier d'une visite à l'autre (règle 6). Il n'y a pas de bande d'indicateurs ici : le coût du jour (estimé, règle 5) passe dans le sous-titre pour laisser la hauteur aux colonnes.
5. Les terminées du jour restent sous la colonne Inactives, la plus calme.

**Mobile** : les colonnes deviennent des puces d'état défilantes en haut ; une seule colonne est affichée à la fois, en cartes, avec des boutons de 44 px. L'écran montre la colonne T'attend.

##### <a id="e1e"></a>E1e · Vue d'ensemble : chargement

Le premier affichage après l'activation des profils : Bosco lit encore l'historique des sessions. L'écran garde sa forme avec des blocs animés, une barre de progression réelle (le total est connu) et les sessions déjà arrivées, pour ne pas rester vide.

- **Depuis** [E1a](#e1a) après « Surveiller ces profils »
- **Ensuite** [E1b](#e1b) quand la lecture est finie

Règles de l'écran :

1. Les sessions ouvertes sont lues en premier et apparaissent dès qu'elles sont prêtes ; l'historique se lit ensuite, sans bloquer l'écran. Ici, deux lignes sont déjà arrivées, les suivantes sont des blocs animés.
2. La progression est réelle : le nombre total de sessions est connu avant la lecture (« 1 240 sessions lues sur 3 180 »). Le bandeau disparaît quand la lecture est finie.
3. On peut quitter l'écran à tout moment : la lecture continue et la progression se retrouve au retour. Les attentes détectées pendant la lecture sont signalées par la notification du bureau (règle 8).
4. Le chargement ordinaire, hors premier lancement, n'affiche que ces blocs animés, sans bandeau ni barre : moins d'une seconde est attendue. Les indicateurs et le coût du jour n'ont de valeur qu'une fois la lecture finie (règle 5).

**Mobile** : le bandeau de lecture passe en tête, en version compacte (progression, nombre de sessions lues, rappel qu'on peut quitter l'écran). Les blocs animés et les lignes déjà arrivées reprennent la liste mobile de [E1b](#e1b).

##### <a id="e1f"></a>E1f · Vue d'ensemble : Bosco injoignable

Bosco ne répond plus : l'écran ne se vide pas, il garde les dernières informations reçues, atténuées et datées, et le dit en tête. Les réponses aux autorisations sont désactivées tant que Bosco est injoignable. La reconnexion est automatique.

- **Depuis** n'importe quel écran de Bosco, quand la connexion est perdue · [E1b](#e1b)
- **Ensuite** [E1b](#e1b) dès que Bosco répond de nouveau

Règles de l'écran :

1. Bosco détecte la coupure en moins de 5 s et tente de se reconnecter toutes les 5 s sans rien demander. « Réessayer » force une tentative immédiate. Rien n'est effacé de l'écran.
2. Les données sont figées avec leur heure : la colonne « Vu à » remplace les durées, qui seraient fausses. Les pastilles « En cours » ne sont plus animées, et le bloc d'état de la barre latérale disparaît : il ne pourrait afficher qu'une information périmée.
3. « Autoriser » et « Refuser » sont désactivés : une réponse qui n'arriverait pas à l'agent serait trompeuse. Les autorisations se donnent alors dans le terminal (règle 3). « Voir la session » reste disponible.
4. Au retour de Bosco, le bandeau disparaît et l'écran se remet à jour tout seul, sans rechargement. Une autorisation donnée entre-temps dans le terminal fait disparaître sa ligne ([E1b](#e1b)).

**Mobile** : le même bandeau passe en tête, avec un bouton « Réessayer » de 44 px. Si le téléphone a quitté le réseau, le message devient « Le poste ne répond pas » : Bosco ne tourne que sur le poste (règle 7).

##### <a id="e1g"></a>E1g · Vue d'ensemble : regroupée par groupe

Le même regroupement lu par groupe : un intertitre par groupe, avec ses projets et ses sessions, pour suivre d'un coup d'œil tout ce qui touche un client ou une technologie. Une session à plusieurs projets apparaît dans chaque groupe de ses projets, avec la mention de l'autre groupe.

- **Depuis** [E1b](#e1b) avec « Regrouper par : Groupe »
- **Ensuite** [E2b](#e2b) au clic sur une session qui t'attend · [E2a](#e2a) et [E2k](#e2k) sur une session en cours · [E22d](#e22d) au clic sur un groupe de la barre latérale · [E22a](#e22a) via « Réglages du groupe »

Règles de l'écran :

1. « Regrouper par » propose trois choix : projet ([E1b](#e1b)), groupe et état ([E1d](#e1d)). Le dernier choix est gardé d'une visite à l'autre (règle 6). Le bandeau T'attend, les indicateurs et le tri des lignes sont ceux d'E1b.
2. Une session apparaît dans chaque groupe qui contient l'un de ses projets : api-tarifs est dans Club des Trois Lacs et dans Node.js, donc sa session est montrée dans les deux, avec la mention « aussi dans … ». Le compte des sessions de chaque intertitre compte donc une session par groupe où elle figure.
3. Une session à plusieurs projets se nomme d'après son projet principal et le nombre des autres (« api-tarifs +2 »). Elle s'ouvre dans [E2k](#e2k). En regroupement par projet, elle reste rangée sous api-tarifs, son projet principal (règle 14).
4. Les groupes se suivent dans l'ordre de la barre latérale. « Sans groupe » (projets qu'aucun groupe ne contient) puis « Hors projet » ferment la liste, seulement s'ils ont des sessions : ils n'apparaissent pas ici. « Tous les projets » n'a pas d'intertitre, puisqu'il contient tout.
5. Un clic sur un groupe de la barre latérale n'applique pas de filtre : il ouvre la page du groupe ([E22d](#e22d)), avec les sessions de ses projets. Un lien « Réglages du groupe » ouvre [E22a](#e22a). Un groupe masqué de la barre latérale s'ouvre depuis « Tous les projets » ([E20a](#e20a)).

**Mobile** : la bascule « Regrouper par » garde ses trois choix en puces au-dessus de la liste ; les intertitres sont ceux des groupes, avec le nombre de projets. Les lignes suivent [E1b](#e1b), avec la mention « aussi dans … » dans la ligne du bas.

#### <a id="e2"></a>E2 · Détail d'une session

[specs](https://specs.bosco.suitebase.dev/ui/sessions/e2.html) · `sessions/e2.html` · implémentation : **Livré (Développé (jusqu'à feat/finish-sandbox-and-sources) : fil d'Ariane, cinq modes, sessions à plusieurs projets, suivi en direct proposé depuis le détail, choix recommandé coché d'office, session effacée refusée, marque « Bac à sable », refus réseau à leur heure (une ligne par domaine et par tour, avec le nombre de tentatives), consommation du conteneur, onglet « Bac à sable » et aide sous la zone de message sur le téléphone. Acceptés : « Arrêter » en bouton contour ; serveur du canal `bosco-channel` ; sur le téléphone, fichiers dans l'onglet Usage, carte d'autorisation sans feuille du bas, pas de barre de branche au-dessus de la zone de message (« Récupérer » est dans l'onglet Bac à sable) ; la carte du bac à sable ne montre ni disque ni réseau.)**

##### <a id="e2c"></a>E2c · Détail d'une session : à relire, usage et diff

Une session sans terminal vient de se terminer : l'écran sert à relire son travail. Le compte rendu de l'agent dit ce qui reste à vérifier, les onglets donnent les fichiers modifiés et un diff lisible, avec le résultat des tests tel que l'agent le déclare. Pour une session liée à une tâche, la relecture se fait dans la revue de la tâche.

- **Depuis** [E1B](#e1b) au clic sur une session « À relire » · [E3A](#e3a)
- **Ensuite** [E7A](#e7a) après « Ouvrir la revue »

Règles de l'écran :

1. « À relire » est posé automatiquement quand une session sans terminal se termine, ou à la main sur n'importe quelle session (règle 2).
2. Le diff est calculé depuis le point de départ de la branche : lignes ajoutées en vert, retirées en rouge, avec le numéro de ligne. Les blocs suivants se lisent en défilant.
3. « Ouvrir la revue » mène à la revue de la tâche T-12 ([E7a](#e7a)) : pour une session liée à une tâche, la relecture se fait dans la revue. « Marquer comme relue » n'existe que pour une session sans tâche : elle passe alors en Terminée, quitte la vue d'ensemble et reste consultable dans l'historique ([E3A](#e3a)).
4. Usage détaillé : tokens par type (entrée, sortie, cache lu, cache écrit), coût estimé au tarif public (règle 5) et durée. Une seule ligne de modèle ici, plusieurs s'il y en avait.
5. « Copier la reprise » copie la commande de reprise, par exemple pour traiter le point « À vérifier » : une session du worker doit être réinstallée dans le profil, d'où bosco resume. Pour une session interactive close, la commande affichée est claude --resume avec l'identifiant complet, précédée du dossier de configuration pour le profil perso. Sur téléphone, pas de copie : on ne colle rien dans un terminal depuis le téléphone.

**Mobile** : écran poussé ; les onglets (Modifications, Fil, Usage) passent en haut. La liste des fichiers précède le diff, en pleine largeur, dont le code défile horizontalement. « Ouvrir la revue » reste dans la barre du bas.

##### <a id="e2d"></a>E2d · Détail d'une session : en échec

Une session du worker s'est arrêtée avant la fin. L'écran dit pourquoi en tête, garde le fil entier pour comprendre où elle en était, et propose soit de reprendre la session dans un terminal, soit d'ouvrir la tâche pour la relancer.

- **Depuis** [E3a](#e3a) au clic sur une session « En échec » · [E5b](#e5b)
- **Ensuite** [E13b](#e13b) au clic sur « Voir la tâche » · [E11b](#e11b) depuis le refus réseau

Règles de l'écran :

1. Le bandeau donne la raison de l'arrêt. Les raisons possibles : quota de l'abonnement atteint (seuil d'arrêt dépassé), plafond de tours atteint, limite de l'abonnement Claude atteinte, erreur de l'agent, interruption par toi, session coupée (poste éteint ou Docker arrêté). Le même motif apparaît sous le titre dans l'historique ([E3a](#e3a)).
2. Le fil reste entier, jusqu'à la ligne d'arrêt : on voit où la session en était. Les onglets « Modifications » et « Usage » fonctionnent comme dans [E2c](#e2c).
3. Un refus de sortie réseau est signalé dans le fil, à l'heure où il s'est produit, avec un lien vers la liste des domaines autorisés ([E11b](#e11b)), où on peut l'ajouter si c'était voulu.
4. « Voir la tâche » ouvre la tâche T-9 ([E13b](#e13b)), où on la relance, de la branche ou de zéro, une fois le quota repassé sous le seuil d'attente. Ce bouton n'existe que pour une session du worker : une session interactive en échec n'a pas de tâche et n'a que « Copier la reprise ».
5. « Copier la reprise » copie la commande qui poursuit la session : pour une session du worker, bosco resume la réinstalle dans le profil. Pour une session interactive close, la commande affichée est claude --resume avec l'identifiant complet, précédée du dossier de configuration pour le profil perso. La reprise reste possible après un échec, tant que Claude Code n'a pas effacé la session (règle 10). Sur téléphone, pas de copie : on ne colle rien dans un terminal depuis le téléphone.

**Mobile** : écran poussé ; les onglets (Fil, Modifications, Usage) passent en haut. Le bandeau de raison précède le fil, et la barre du bas garde « Voir la tâche ».

##### <a id="e2a"></a>E2a · Détail d'une session : en cours

Le fil d'une session qui travaille, mis à jour au fil de l'eau : ce que l'agent dit, ce qu'il lit et modifie, ce que tu lui as demandé. À droite, la consommation et les fichiers touchés ; l'écran se lit sans rien faire et sert surtout à garder un œil sur une session sans retourner dans son terminal.

- **Depuis** [E1B](#e1b), [E1D](#e1d), [E21c](#e21c) ou [E22d](#e22d) au clic sur une session
- **Ensuite** [E2B](#e2b) quand l'agent demande une autorisation (même écran, le fil se prolonge d'une carte) · [E1B](#e1b) par la barre latérale · [E21c](#e21c) par le fil d'Ariane (« Projets › creneaux »)

Règles de l'écran :

1. Le fil se met à jour sans recharger, le plus récent en bas. Tes demandes sont des bulles à droite, mises en forme comme les réponses (code, listes), chaque retour à la ligne gardé ; les réponses de l'agent se lisent mises en forme (titres, listes, tableaux, code coloré). Chaque étape tient sur une ligne qui se déplie : une réflexion et sa durée, une commande et sa sortie, des tests et leurs cas en échec, une erreur et sa pile d'appels, une modification et ses lignes ajoutées ou retirées, un sous-agent et ses propres étapes, avec son modèle, sa consigne et son résultat. Plus de trois étapes à la suite se replient sous une ligne qui les résume, ouverte tant que l'agent y travaille. Le plan de l'agent se lit à la fin de chaque tour qui l'a changé (ce qui reste à faire, puis ce qui est fait), et les pages qu'il a consultées sont listées sous le tour. L'étape en cours tourne ; une étape restée sans résultat dans une session arrêtée est marquée « interrompu ». Une très longue session ne montre que ses derniers échanges, et une session dont Claude Code a effacé le transcript garde le fil résumé par Bosco.
2. « Revenir au direct » n'apparaît que lorsqu'on remonte dans le fil ; tant qu'on est en bas, le fil suit les nouveaux événements automatiquement.
3. Usage estimé au tarif public (règle 5), même sous abonnement. Le cache est la part des tokens lus depuis le cache plutôt que recalculés. Les chiffres bougent avec le fil.
4. Fichiers modifiés depuis le début de la session, comparés à l'état de la branche au démarrage. Les fichiers viennent des actions de l'agent : les changements faits par une commande shell n'y figurent pas.
5. Une session encore ouverte ne se reprend pas : la reprise mélangerait deux conversations (règle 9). La commande de reprise n'apparaît que lorsque la session est close ; d'ici là, la colonne ne garde que l'identifiant. « Copier le chemin du dossier » copie le dossier du projet pour ouvrir un terminal dessus.
6. Une session ouverte dans un terminal ne reçoit pas de message de Bosco : la reprendre ici mélangerait deux conversations (règle 9). On y répond dans le terminal ; la bande remplace le composer. Lancée avec le canal de Bosco ([E4f](#e4f)), elle reçoit au contraire les messages écrits ici, en texte seulement ([E2i](#e2i)). Une fois la session close, elle se reprend aussi bien dans un terminal que dans Bosco ([E2g](#e2g)).

**Mobile** : écran poussé depuis la liste, avec le retour au projet (« creneaux »), qui reprend le fil d'Ariane du poste. Trois onglets (Fil, Usage, Fichiers) remplacent la colonne de droite ; le fil occupe tout l'écran, sans barre du bas : « Copier le chemin du dossier » est une action du poste.

##### <a id="e2b"></a>E2b · Détail d'une session : t'attend, autoriser ou refuser

Même écran qu'une session en cours, mais le fil s'arrête sur une carte : l'agent demande l'autorisation de lancer une commande. Tout ce qu'il faut pour décider est dans la carte (la commande, le dossier, ce que l'agent en dit), et on répond sans quitter Bosco.

- **Depuis** [E1B](#e1b) par « Autoriser » / « Refuser », ou au clic sur une session qui t'attend
- **Ensuite** [E1B](#e1b) une fois la réponse donnée

Règles de l'écran :

1. La carte n'existe que si le suivi en direct est installé (règle 3). Sans suivi en direct, il n'y a pas de carte : rien ne signale l'attente dans Bosco, qui propose seulement d'installer le suivi ([E4B](#e4b)).
2. La première réponse l'emporte, dans le terminal ou dans Bosco. Si l'autorisation a été donnée ailleurs, la carte devient « Répondu ailleurs à 15:15 » et ses boutons disparaissent. Si l'autorisation reste sans réponse trop longtemps, les boutons disparaissent de Bosco et le dialogue reste dans le terminal.
3. Le motif du refus est facultatif. Il est envoyé à l'agent comme consigne : il peut ainsi corriger sa demande au lieu de s'arrêter.
4. « Autoriser » vaut pour cette commande seulement. Pas de « toujours autoriser » depuis Bosco : une règle permanente se règle dans Claude Code (règle 3). Sur mobile, une confirmation précède l'envoi.
5. Après la réponse, retour à la vue d'ensemble s'il reste d'autres sessions en attente, avec un message bref (« Autorisé · Budget du foyer »). Sinon, on reste sur le fil, qui repart.
6. Les fichiers de la colonne « Branche » viennent des actions de l'agent : les changements faits par une commande shell n'y figurent pas.

**Mobile** : écran poussé ; la carte d'autorisation se colle en bas en feuille, avec deux boutons de 44 px. Un appui sur « Autoriser » ouvre d'abord une confirmation qui rappelle la commande ; « Refuser » envoie directement, avec le motif s'il est rempli (règle 7).

##### <a id="e2e"></a>E2e · Détail d'une session : pilotée par Bosco

Une session démarrée depuis Bosco : on lui écrit directement depuis l'interface, sur le poste comme sur le téléphone. Le point focal est le composer sous le fil : un éditeur de texte avec mentions de fichiers et commandes, des images en pièces jointes, et une barre d'outils pour les autorisations, le modèle et l'effort. Un message écrit pendant que l'agent travaille attend la fin du tour ; « Arrêter » interrompt le tour. À droite, la consommation, les fichiers touchés et la commande pour reprendre la session dans un terminal entre deux tours.

- **Depuis** [E16A](#e16a) « Démarrer » · [E1B](#e1b) au clic sur la session
- **Ensuite** [E2F](#e2f) quand l'agent pose une question · [E2B](#e2b) quand il demande une autorisation · [E2H](#e2h) en tapant @ ou /

Règles de l'écran :

1. L'éditeur est un vrai champ de texte : plusieurs lignes, qui grandit avec le texte jusqu'à 10 lignes, puis défile. Entrée envoie, Maj+Entrée ajoute une ligne. @ mentionne un fichier du projet et / en tête de message choisit une commande : les deux deviennent des puces non modifiables, le reste est du texte simple (un bloc de code s'affiche en police à chasse fixe). Voir [E2h](#e2h). Si l'agent travaille, le message ne part pas tout de suite : il part au tour suivant.
2. Un message écrit pendant que l'agent travaille attend la fin du tour : « partira à la fin du tour ». « Annuler » le retire tant qu'il n'est pas parti. Il n'y a qu'un message en attente : un second s'ajoute au même.
3. Le bouton rond envoie le message (flèche). Pendant un tour, avec le champ vide, il devient un carré « Arrêter » : il interrompt le tour, comme Échap dans le terminal ; le message en attente reste et part aussitôt après. Champ rempli pendant un tour, c'est la flèche : le message part en attente.
4. La barre d'outils montre le mode d'autorisations avec son icône et propose les cinq (Demander, Accepter les modifications, Plan, Approuver pour moi, Accès complet ; règle 17), puis le modèle et l'effort. Le mode change tout de suite, y compris pendant un tour : la demande en attente passe si le nouveau mode la couvre (toutes en Accès complet, les modifications de fichiers en Accepter les modifications). Le modèle et l'effort valent dès le tour suivant. Passer à Accès complet sur le poste ouvre la confirmation d'[E16e](#e16e) ; le mode passe alors en orange. Quand Claude Code suspend Approuver pour moi après 3 refus de suite ou 20 au total, une ligne du fil le dit, à la fin du tour où c'est arrivé : « Approuver pour moi suspendu après 3 refus : les demandes reviennent dans Bosco ». Avec « Demander », chaque autorisation arrive dans Bosco sous la forme de la carte [E2b](#e2b). Le bouton « + » ajoute une image.
5. Pièces jointes : des images seulement (capture collée, glissée dans l'éditeur ou ajoutée par « + »), cinq au plus. Chaque puce se retire avec sa croix.
6. Entre deux tours, la session est close : elle se reprend dans un terminal avec la commande affichée, ou ici en écrivant. Tant qu'un terminal l'a rouverte, Bosco ne lui écrit plus (règle 9) : elle se lit alors comme une session ouverte dans un terminal ([E2a](#e2a)).

**Mobile** : écran poussé depuis la liste, onglet Fil. Le composer est une carte réduite collée en bas : « + », un éditeur d'une à trois lignes et le bouton rond ; pendant un tour, « Arrêter » remplace la flèche tant que le champ est vide. Les menus (autorisations, modèle, effort) s'ouvrent depuis une rangée de puces au-dessus de l'éditeur, qui défile horizontalement. Le message en attente s'affiche sous le fil, avec « Annuler ».

##### <a id="e2f"></a>E2f · Détail d'une session : question de l'agent

Même session, un peu plus tard : l'agent a besoin d'un choix et le fil se termine par une carte de question. On répond sans quitter Bosco ; la session reprend aussitôt. L'état est « T'attend », comme pour une autorisation.

- **Depuis** [E2E](#e2e)
- **Ensuite** [E2E](#e2e) quand l'agent reprend

Règles de l'écran :

1. Une question de l'agent se répond dans Bosco. Les choix sont des boutons radio ; une question à choix multiples s'affiche en cases à cocher, et plusieurs questions se suivent dans la même carte. Le choix recommandé par l'agent est coché d'office et porte l'étiquette « Recommandé ».
2. « Autre » donne un champ de texte libre : la réponse écrite est transmise telle quelle à l'agent.
3. « Passer » laisse l'agent continuer sans réponse, comme Échap dans le terminal.
4. Tant que la question est sans réponse, le composer est désactivé, avec ses boutons : « Réponds d'abord à la question ».
5. La question arrive aussi en notification « Question de l'agent » et dans le centre de notifications ([E15a](#e15a)). Dans une session ouverte dans un terminal, une question se répond dans le terminal : Bosco n'affiche alors que « répondu dans le terminal ».

**Mobile** : la carte de question occupe le bas du fil ; les choix sont de grandes lignes tactiles et « Répondre » prend toute la largeur. Le composer, désactivé, reste visible dessous.

##### <a id="e2g"></a>E2g · Détail d'une session : close, reprise dans Bosco

Une session terminée (ici celle d'un terminal) n'est pas un cul-de-sac : le composer en bas du fil la reprend en un message, dans Bosco. La commande de reprise pour un terminal reste proposée à droite.

- **Depuis** [E1B](#e1b) · [E3A](#e3a) (historique)
- **Ensuite** [E2E](#e2e) une fois le premier message envoyé

Règles de l'écran :

1. Le premier message relance la session : la flèche ronde l'envoie, et Bosco reprend la session sur ce poste, dans le dossier du projet, pour un tour. Elle devient alors une session pilotée dans Bosco (icône message-square) et se lit comme [E2e](#e2e). L'éditeur est le même (fichiers par @, commandes par /, images).
2. Le bandeau rappelle où la session tourne (ce poste, ce dossier) et avec quel profil : le profil de la session, ici pro. Les réglages de la barre d'outils (autorisations, modèle, effort) valent pour ce premier message.
3. Deux façons de continuer la même conversation : écrire ici, ou copier la commande de reprise dans un terminal. Une fois rouverte dans un terminal, Bosco ne lui écrit plus (règle 9).
4. Une session effacée par Claude Code ne se reprend plus (règle 10) : le composer est alors remplacé par « Effacée par Claude Code : elle ne se reprend plus ».

**Mobile** : le composer est la carte réduite collée en bas, sous le bandeau court « Session close · ton message la reprend ». Les menus d'autorisations, de modèle et d'effort sont dans la rangée de puces au-dessus de l'éditeur. Pas de commande à copier sur le téléphone.

##### <a id="e2h"></a>E2h · Détail d'une session : mentionner un fichier ou lancer une commande

Dans l'éditeur du composer, « @ » ouvre la liste des fichiers du projet et « / » en tête de message celle des commandes et skills. Le choix devient une puce dans le message. L'exemple montre la session entre deux tours, pendant qu'on tape une mention.

- **Depuis** [E2E](#e2e)
- **Ensuite** [E2E](#e2e)

Règles de l'écran :

1. « @ » propose les fichiers suivis du projet, les plus proches du texte tapé d'abord, avec la partie tapée en gras. Le fichier choisi devient une puce non modifiable dans le message, et l'agent le lit.
2. « / » en tête de message propose les commandes et skills du profil et du projet, chacun avec son origine. Les commandes propres au terminal (réglages, connexion…) n'y sont pas. La commande choisie devient une puce en tête du message.
3. Au clavier : ↑ ↓ pour choisir, Entrée pour insérer, Échap pour fermer le menu sans rien insérer.
4. Sur le téléphone, une feuille remonte au-dessus du clavier à la place du menu : les lignes sont plus hautes et se touchent.

**Mobile** : l'éditeur contient « / » et la feuille « Commandes et skills » remonte au-dessus du clavier : un nom en mono, son origine et sa description par ligne. Pour « @ », la même feuille liste les fichiers du projet.

##### <a id="e2i"></a>E2i · Détail d'une session : ouverte dans un terminal, avec le canal de Bosco

La session d'un terminal, lancée avec le canal de Bosco : on peut lui écrire d'ici, en texte seulement. Le fil est celui de E2a, avec les messages envoyés depuis Bosco signalés comme tels ; la zone de message est une version réduite du composer, sans réglages, puisque ceux-ci se font dans le terminal.

- **Depuis** [E1B](#e1b), [E1D](#e1d), [E21c](#e21c) ou [E22d](#e22d) au clic sur une session
- **Ensuite** [E2B](#e2b) quand l'agent demande une autorisation

Règles de l'écran :

1. L'étiquette « Canal de Bosco » est présente tant que la session du terminal a son canal ouvert, c'est-à-dire lancée avec le canal ([E4f](#e4f)). Elle disparaît à la fermeture de la session ; sans elle, l'écran est celui de [E2a](#e2a).
2. Un message envoyé par le canal s'affiche dans le fil comme ta demande, avec la mention « depuis Bosco ». Dans le terminal, il arrive sous la forme ← bosco-channel : … et l'agent y répond comme à une saisie.
3. La zone de message est réduite : du texte seulement, sans images, sans « + », sans réglages d'autorisations, de modèle ou d'effort, sans « Arrêter » : tout cela se règle dans le terminal. Si l'agent travaille, le message attend la fin du tour, dans le terminal. Les fichiers par @ et les commandes par / se choisissent comme dans [E2h](#e2h).
4. Les autorisations et le reste du fil continuent de passer par le suivi en direct : une autorisation demandée arrive en carte T'attend ([E2b](#e2b)).

**Mobile** : écran poussé depuis la liste, onglet Fil. La zone de message réduite est collée en bas : le rappel « Ouverte dans un terminal · ton message y arrive par le canal de Bosco », un champ de texte et le bouton rond d'envoi, sans « + » ni puces de réglages.

##### <a id="e2j"></a>E2j · Détail d'une session : dans un bac à sable

Une session pilotée qui tourne dans un bac à sable : même fil, même zone de message, mêmes autorisations qu'[E2e](#e2e). Ce qui change est à droite : l'état du bac à sable et ce qu'il consomme, puis la branche de la session, avec ce qu'elle contient et « Récupérer la branche », qui ramène le travail dans le projet du poste. Dans le fil, une sortie réseau refusée s'affiche à l'endroit où l'agent l'a tentée.

- **Depuis** [E16B](#e16b) « Démarrer » · [E1B](#e1b) au clic sur la session
- **Ensuite** [E11a](#e11a) pour ajouter un domaine · [E19A](#e19a) dans les conteneurs en cours

Règles de l'écran :

1. La marque « Bac à sable » suit la session partout : en-tête, vue d'ensemble ([E1b](#e1b)), notifications, historique. L'agent ne voit qu'une copie du projet, sur la branche de la session, et l'accès à l'abonnement : ni les fichiers du poste, ni ses accès, ni les autres projets (règle 12). La session ne se reprend que dans Bosco : aucune commande de reprise dans un terminal n'est proposée.
2. Une sortie réseau refusée s'affiche dans le fil, à son heure, avec le domaine et la commande qui l'a tentée ; l'agent reçoit le refus comme une erreur de sa commande. « Ajouter à la liste » propose les domaines du projet ([E21a](#e21a)) ou la liste générale d'[E11a](#e11a), avec le domaine rempli (sur le poste seulement) ; il vaut au tour suivant. Plusieurs refus du même domaine dans un tour se regroupent en une ligne.
3. Le conteneur reste démarré pendant la session : chaque tour s'y exécute sans le recréer, et ce que l'agent lance en arrière-plan (serveur de développement, surveillance des fichiers) continue d'un tour à l'autre. Après 30 min sans message, il s'arrête (« En veille ») ; le message suivant le redémarre en quelques secondes, sans rien perdre : la copie du projet, la conversation et ce que l'agent a installé sont gardés hors du conteneur. Il n'est recréé que pour reprendre une session terminée, après un changement d'image du projet ou s'il a disparu. Ses plafonds sont ceux de l'isolation du bac à sable ([E11a](#e11a)) ; démarré, il apparaît dans les conteneurs en cours ([E19a](#e19a)).
4. « Récupérer la branche » enregistre le travail en cours de la session dans sa branche, puis rapatrie la branche dans le projet du poste, sans changer la branche courante ni toucher aux fichiers du poste. Elle se récupère entre deux tours, autant de fois qu'on veut : la dernière version remplace la précédente, et une branche du poste qui a avancé de son côté n'est jamais écrasée (message bref « Branche modifiée sur le poste : récupérée sous bosco/s-typescript-6-2 »). Après, la carte dit « récupérée à 15:16 » et la liste des fichiers ce qui a changé depuis.
5. Zone de message, autorisations et questions comme en [E2e](#e2e) et [E2f](#e2f). « Accepter les modifications » est le mode par défaut ; une commande demandée en « Demander » arrive comme une carte [E2b](#e2b). Un message envoyé pendant que le bac à sable redémarre attend « Démarrage du bac à sable », puis part.
6. Le menu « … » propose « Arrêter le bac à sable » et « Supprimer le bac à sable » : la suppression se confirme, prévient si la branche a du travail non récupéré, puis efface le conteneur et la copie du projet ; la session reste lisible dans l'historique, mais ne se reprend plus. Sans suppression à la main, le bac à sable est supprimé 7 jours après le dernier message ; si la branche a du travail non récupéré, une notification le dit la veille, avec « Récupérer la branche ».
7. « Services de données » : ceux du fichier Compose du projet, démarrés avec le bac à sable (règle 12), chacun avec son image et son état (Prêt, Démarre, En échec avec sa raison). L'agent les joint par leur nom (db:5432), sans passer par le proxy ; il sait par son contexte de lancement qu'il n'a pas Docker. Un fichier Compose illisible se dit ici, sans bloquer le tour.

**Mobile** : le même fil, avec la sortie refusée en ligne d'avertissement. Une barre au-dessus de la zone de message rappelle la branche et porte « Récupérer » ; l'onglet Bac à sable reprend l'état, la consommation et les actions du menu, l'onglet Fichiers la liste de la branche. Ajouter un domaine à la liste ne se fait que sur le poste.

##### <a id="e2k"></a>E2k · Détail d'une session : à plusieurs projets

Une session pilotée qui porte sur plusieurs projets, ici ceux du groupe Club des Trois Lacs : même fil, même zone de message qu'[E2e](#e2e). Ce qui change est à droite : la carte « Projets » dit où la session tourne (le projet principal) et ce qu'elle touche ailleurs, et la commande de reprise dans un terminal ajoute les autres projets.

- **Depuis** [E16c](#e16c) « Démarrer » · [E1b](#e1b) et [E1g](#e1g) au clic sur la session
- **Ensuite** [E22a](#e22a) pour le groupe

Règles de l'écran :

1. La session tourne dans le projet principal, api-tarifs : c'est son dossier de travail, et l'étoile le marque. Elle voit aussi site-clubs et creneaux, qu'elle peut lire et modifier, avec leurs instructions ; chaque projet montre sa branche et ses fichiers modifiés (règle 14).
2. Elle se range sous api-tarifs dans la vue d'ensemble (« api-tarifs +2 », [E1b](#e1b)), et apparaît dans la page de chacun de ses projets, sous « Aussi dans ce projet » ([E21c](#e21c)), et dans les groupes qui les contiennent ([E1g](#e1g)).
3. La commande de reprise ajoute les autres projets, précédée de la variable qui fait lire leurs instructions, pour retrouver le même contexte dans un terminal ; elle n'apparaît qu'entre deux tours, comme pour toute session pilotée (règle 9). Une session lancée dans un terminal n'a qu'un projet, celui de son dossier.
4. En bac à sable ([E16d](#e16d)), la carte devient « Branches » : une ligne par projet, avec ce que la branche contient. « Récupérer les branches » rapatrie celles qui ont du travail, un projet à la fois ou toutes ; les projets sans changement sont laissés (comme [E2j](#e2j)).
5. Le contexte transmis à l'agent est celui de chaque projet, le projet principal d'abord : instructions de « Tous les projets » et des groupes, puis décisions du projet ([E9f](#e9f)).

**Mobile** : un onglet « Projets » à côté de « Fil » et « Usage » reprend la carte des projets et la commande de reprise ; le fil et la zone de message sont ceux d'[E2e](#e2e).

#### <a id="e3"></a>E3 · Historique

[specs](https://specs.bosco.suitebase.dev/ui/sessions/e3.html) · `sessions/e3.html` · implémentation : **Livré (Développé (feat/usage-page) : onglet « Coûts » retiré, l'usage a sa page (E23) ; filtre par groupe. Écart : « Tout afficher » d'un jour chargé n'existe pas, toutes ses sessions sont montrées. CA-SESS-50 sans objet tant qu'une session n'a pas d'état « En échec » (parti avec E2d).)**

##### <a id="e3a"></a>E3a · Historique : recherche et liste

Toutes les sessions passées et ouvertes des profils surveillés, jour par jour. On y retrouve une session par un mot de son titre, d'un message ou d'une commande, et on voit ce que chaque journée a coûté.

- **Depuis** l'entrée « Historique » de la navigation · [E21c](#e21c) (« Voir l'historique ») · [E1b](#e1b) pour les sessions terminées
- **Ensuite** [E2g](#e2g) au clic sur une session terminée · [E2a](#e2a) sur une session ouverte

Règles de l'écran :

1. La recherche porte sur les titres, les messages et les commandes de toutes les sessions des profils surveillés. Elle s'applique pendant la frappe ; le raccourci « / » place le curseur dans le champ.
2. Les filtres en puces se cumulent (période, projet, groupe, profil, état) et se retirent un par un. Filtrer sur un groupe garde les sessions de tous ses projets, celles à plusieurs projets comprises (règle 14). Tout l'historique des profils surveillés est conservé (réglable dans les [sources](#e4a)). Une session plus vieille que la rétention de Claude Code reste lisible, sans reprise (règle 10).
3. Chaque jour a son total : nombre de sessions et coût estimé (règle 5). Les jours se suivent du plus récent au plus ancien ; la liste se charge par jour au défilement.
4. L'état affiché est l'état final. Une session toujours ouverte garde son état actuel (T'attend, En cours). Pour une session « En échec », la raison (quota de l'abonnement atteint, interrompue…) est visible sous le titre et au survol du badge.
5. Toute la ligne ouvre le détail : [E2g](#e2g) pour une session terminée, [E2a](#e2a) ou [E2b](#e2b) pour une session ouverte.
6. L'historique n'est plus que la recherche des sessions : l'usage (tokens, coût estimé, quota) a sa page, [E23a](#e23a), sous « Usage » dans la barre latérale. Sur le téléphone, la bascule « Sessions | Usage » en tête de l'onglet y mène.

**Mobile** : recherche en haut, puces de filtre défilantes, liste par jour en lignes compactes (état, titre, projet et profil, heure, coût). La bascule « Sessions | Usage » est en tête de l'onglet ; les cibles font 44 px.

##### <a id="e3b"></a>E3b · Historique : coûts par jour et par projetRetiré

Ancien onglet « Coûts » de l'historique : un total, un coût par jour empilé par projet, puis la répartition par projet et par modèle. L'identifiant est gardé pour ne pas le réutiliser.

#### <a id="e15"></a>E15 · Notifications

[specs](https://specs.bosco.suitebase.dev/ui/sessions/e15.html) · `sessions/e15.html` · implémentation : **Livré (Développé : onglet Notifications, fil « Réglages › Notifications », lecture seule sur le téléphone. Accepté : le titre d'une session sans titre est sa première demande, coupée à la fin d'un mot.)**

##### <a id="e15a"></a>E15a · Notifications : centre de notifications

La cloche de la barre latérale ouvre un tiroir avec les notifications récentes, lues ou non : ce qui t'attend en tête, puis ce qui est fini. On y répond à une autorisation sans quitter l'écran.

- **Depuis** la cloche de la barre latérale, sur tous les écrans · une notification du bureau, au clic
- **Ensuite** [E2b](#e2b) en ouvrant une session · [E15b](#e15b) avec « Réglages »

Règles de l'écran :

1. La cloche porte le nombre de notifications non lues ; elle ouvre un tiroir à droite, sur toute la hauteur, au-dessus de l'écran en cours, qui reste visible en retrait. La croix, Échap ou un clic à côté le referment. « Tout marquer comme lu » vide le compteur sans rien effacer. « À traiter » ne garde que ce qui attend encore une réponse ; « Toutes » montre aussi ce qui est fini ou déjà répondu.
2. Une notification dit son type (Autorisation, Question de l'agent, Question de fin de tour, En échec, Fin de tour, Session terminée), la session, et un extrait : la commande, la question ou la fin du message. Une autorisation se répond ici : « Autoriser » et « Refuser » comme dans le bandeau T'attend (règle 3) ; une question n'a que « Ouvrir » (règle 4). Un clic sur la ligne ouvre la session ([E2b](#e2b)) et marque la notification lue.
3. Une notification déjà traitée le dit (« répondu dans le terminal ») et sort de « À traiter ». Le centre garde exactement ce que les réglages notifient ([E15b](#e15b)), même quand la notification du bureau est coupée ou que Bosco était devant toi.
4. Les notifications sont gardées 7 jours. « Réglages des notifications » ouvre [E15b](#e15b).
5. Sur le téléphone, la cloche est dans la barre du haut ; la liste s'ouvre en écran poussé. Une autorisation s'y répond comme dans [E2b](#e2b), avec la confirmation du téléphone.

**Mobile** : écran poussé depuis la cloche de la barre du haut, mêmes filtres, réponses possibles aux autorisations.

##### <a id="e15b"></a>E15b · Réglages : notifications

L'onglet « Notifications » des Réglages, à côté de Sources, Téléphone, Abonnement Claude et Bac à sable ([E4a](#e4a)). Ce qui mérite une notification : une question qui t'attend, un travail fini. Chaque cas se coupe ou se garde ; une fin de tour ne notifie que si l'agent a travaillé longtemps. L'aperçu montre la notification du bureau.

- **Depuis** « Réglages » en bas de la barre latérale, onglet « Notifications » · « Réglages des notifications » de [E15a](#e15a)
- **Ensuite** [E15a](#e15a), qui suit les mêmes réglages

Règles de l'écran :

1. La notification du bureau est envoyée par le service, même sans onglet ouvert (règle 8) ; elle se coupe sans toucher au tiroir des notifications ([E15a](#e15a)), qui garde tout. Quand l'onglet Bosco est au premier plan, un message bref ([E15c](#e15c)) la remplace : inutile de doubler ce qui est déjà sous tes yeux.
2. « Une question t'attend » : une autorisation demandée, une question de l'agent (il propose des choix) et une fin de tour dont le dernier message finit par une question. Les trois sont activées par défaut.
3. « Un travail est fini » : une fin de tour sans question et une session terminée (désactivée par défaut). La fin de tour propose Jamais, Après un long tour (par défaut, à partir de 2 min, réglable de 1 à 30 min) ou Toujours : un tour se mesure de ta demande jusqu'à la main rendue.
4. La notification du bureau porte l'icône de Bosco ; son titre dit le type (Question, Autorisation, En échec, Fin de tour, Session terminée) et le projet ; son texte donne la session en gras, coupée à la fin d'un mot, puis un extrait : les dernières phrases entières du message, sans mise en forme, ou la commande à autoriser. « Ouvrir » ou un clic ouvre la session dans Bosco. Une seule notification par session : la suivante remplace la précédente au lieu de s'empiler. Une question ou une autorisation passe en priorité haute et reste affichée ; le reste disparaît seul.
5. Sur le téléphone, les réglages se lisent sans se changer ; la mention « Modifiable depuis le poste » l'explique.

**Mobile** : écran poussé en lecture seule, ouvert depuis Réglages.

##### <a id="e15c"></a>E15c · Notifications : messages brefs

Les messages en bas de l'écran : la confirmation d'une action, et la notification qui remplace celle du bureau quand Bosco est devant toi. Ils disent leur sujet en une ligne, proposent au plus une action et se ferment seuls.

- **Depuis** une action (« Autoriser ») · une notification quand Bosco est au premier plan ([E15b](#e15b))
- **Ensuite** l'action du message : [E2b](#e2b)

Règles de l'écran :

1. Un message bref a une couleur selon son sens (réussi, information, à traiter), une icône, un titre d'une ligne (l'action ou le type, puis la session) et une ligne d'extrait. Il se ferme seul après 5 secondes, ou d'un clic sur la croix ; le survol le garde ouvert.
2. Un message qui propose une action (« Ouvrir ») la garde 8 secondes, une seule par message. Quand l'onglet Bosco est au premier plan, une notification arrive en message bref au lieu de la notification du bureau ([E15b](#e15b)), avec « Ouvrir » ; une question reste affichée jusqu'à ce qu'on l'ouvre ou la ferme. Trois messages au plus, le plus récent en bas ; un message de plus fait partir le plus ancien. Chacun est annoncé aux lecteurs d'écran.
3. Sur le téléphone, le message prend toute la largeur au-dessus de la barre d'onglets.

**Mobile** : mêmes messages, sur toute la largeur, au-dessus de la barre d'onglets.

#### <a id="e16"></a>E16 · Nouvelle session

[specs](https://specs.bosco.suitebase.dev/ui/sessions/e16.html) · `sessions/e16.html` · implémentation : **Livré (Développé (feat/multi-project-sessions, feat/session-defaults) : champ « Projets », valeurs par défaut avec leur origine, cinq modes, confirmation de l'accès complet sur le poste. Haiku 4.5, seul modèle sans « Approuver pour moi », figure au menu des modèles ; la confirmation de l'accès complet est demandée par l'interface, l'API ne la vérifie pas. Branche ou worktree de chaque projet (règle 19, fpasquet/bosco#72) : liste à la place du champ « Partir de » saisi, sur le poste comme en bac à sable. Sans choix, le modèle et l'effort affichent « Défaut : … », leur menu cochant cette option avec l'origine dessous (fpasquet/bosco#74).)**

##### <a id="e16a"></a>E16a · Nouvelle session : formulaire

Démarrer une session sans ouvrir de terminal, comme on ouvre un nouveau fil : le projet et l'abonnement en haut, puis le premier message dans le composer, avec ses réglages (autorisations, modèle, effort) dans la barre d'outils. Le récapitulatif de droite rappelle où la session tourne et comment elle se poursuit. Le fil d'Ariane dit d'où l'on vient : « Nouvelle session » depuis la vue d'ensemble, « Projets › api-tarifs › Nouvelle session » depuis un projet (règle 15).

- **Depuis** [E1B](#e1b) avec « Nouvelle session » · [E21c](#e21c) avec « Nouvelle session » d'un projet (projet déjà rempli) · [E20d](#e20d) avec « Nouvelle session dans … » du menu ⋯ d'un projet
- **Ensuite** [E2E](#e2e) avec « Démarrer » · [E16B](#e16b) avec « Bac à sable » · [E16c](#e16c) avec un groupe · [E16e](#e16e) avec « Accès complet »

Règles de l'écran :

1. La liste propose d'abord les groupes, puis les projets que tu as ajoutés, les plus récents d'abord. Un seul projet ici : sa puce porte l'étoile du projet principal, et le dossier, la branche courante et les fichiers modifiés s'affichent dessous. Plusieurs projets, ou un groupe, se choisissent comme en [E16c](#e16c).
2. Le profil proposé suit l'ordre des valeurs par défaut (règle 16) : le groupe choisi, sinon le projet principal, sinon le profil par défaut réglé dans [E11c](#e11c) ; ici « pro · profil par défaut ». On peut en choisir un autre pour cette session.
3. Le premier message se rédige dans le même éditeur que pour écrire à une session ([E2e](#e2e)) : plusieurs lignes, fichiers par @, commandes par /, images en pièces jointes ([E2h](#e2h)).
4. Avertissement non bloquant : si une session est déjà ouverte dans ce dossier, dans un terminal, les deux agents modifieraient les mêmes fichiers. On peut démarrer quand même ; « Voir la session » ouvre l'autre session.
5. La barre d'outils règle les autorisations, le modèle et l'effort (règle 16). Sans choix, chaque puce affiche sa valeur par défaut, « Défaut : Demander », « Défaut : Sonnet 5.5 » et « Défaut : effort élevé », sans rien écrire à côté : son menu coche cette première option, avec dessous le niveau qui la règle (« défaut du profil pro », « défaut du projet api-tarifs »), et y revenir rend la valeur par défaut. Une valeur lue dans le profil Claude Code n'a pas d'origine écrite. Le menu des autorisations propose ensuite les cinq modes, chacun avec son icône (règle 17) : Demander, Accepter les modifications, Plan, Approuver pour moi (grisé, avec sa raison, si le modèle choisi ne le permet pas) et Accès complet, en orange. Choisir Accès complet sur le poste ouvre la confirmation d'[E16e](#e16e). Ces choix se font au démarrage et se changent ensuite entre deux tours depuis la session ([E2e](#e2e)).
6. « Démarrer » ouvre [E2e](#e2e) et lance le premier tour. La session apparaît dans la vue d'ensemble ([E1b](#e1b)) avec l'icône message-square. « Annuler » revient à la vue d'ensemble.
7. « Sur le poste » est le défaut : la session tourne dans le dossier du projet principal, comme dans un terminal (règle 4). « Bac à sable » la fait tourner dans un conteneur isolé, sur une copie du projet (règle 12) : le formulaire devient celui d'[E16b](#e16b). Le choix est gardé pour la nouvelle session suivante du même projet principal.
8. « Branche ou worktree » (règle 19) propose en tête la branche active du dossier du projet, le défaut, marquée du badge « active », puis ses worktrees sous « Worktrees », chacun avec son dossier, et ses autres branches sous « Branches » : le groupe dit le type, sans le répéter dans chaque nom. Une recherche en tête de la liste filtre les branches par leur nom et les worktrees par leur nom ou leur dossier. Un worktree fait tourner la session dans son dossier ; une autre branche reçoit un worktree créé par Bosco dans .claude/worktrees du projet : le dossier du projet ne change jamais de branche. L'aide sous le champ dit où la session travaillera, le récapitulatif nomme le choix. Plusieurs projets : une liste par projet, dans un tableau. Un projet sans git n'a pas de choix.

**Mobile** : écran poussé « Nouvelle session » (retour « Vue d'ensemble »), dans le même ordre : projet, avertissement, abonnement, où elle tourne, puis le composer pleine largeur. Les autorisations, le modèle et l'effort s'ouvrent depuis la rangée de puces au-dessus de l'éditeur, et « Démarrer » est pleine largeur sous la carte.

##### <a id="e16b"></a>E16b · Nouvelle session : dans un bac à sable

La même session, mais dans un bac à sable : un conteneur sur le poste, qui ne voit qu'une copie du projet, sur sa propre branche. Le formulaire ajoute la branche de départ et le nom de la branche de la session ; le récapitulatif dit ce que l'agent voit, où il peut se connecter, et comment le travail revient dans le projet.

- **Depuis** [E16A](#e16a) avec « Bac à sable »
- **Ensuite** [E2J](#e2j) avec « Démarrer »

Règles de l'écran :

1. Même champ « Projets » qu'en [E16a](#e16a) ; avec un groupe, le formulaire est celui d'[E16d](#e16d). Pas d'avertissement pour une session ouverte dans le même dossier : le bac à sable travaille sur sa propre copie, les deux agents ne se gênent pas.
2. « Partir de » propose en tête la branche active du projet, ou la branche de départ réglée pour lui, avec son badge (« active » ou « départ du projet »), puis ses worktrees et ses autres branches sous leur groupe (règle 19) ; un worktree donne sa branche, ou son commit s'il est détaché. La copie prend la branche telle qu'elle est enregistrée : les fichiers modifiés du poste, non commités, ne sont pas copiés, et le formulaire le dit. Le nom de la branche de la session est proposé d'après le premier message, sous le préfixe bosco/s- ; il se modifie, et un nom déjà pris dans le projet est refusé.
3. « Bac à sable » est indisponible, grisé avec sa raison, dans deux cas : Docker ne répond pas (« Docker ne répond pas »), ou un projet de la session n'est pas un dépôt git (« notes-clubs n'est pas un dépôt git »).
4. Quand aucun niveau (profil, groupe, projet) ne règle les autorisations, la puce affiche « Défaut : Accepter les modifications », que le menu dit « défaut en bac à sable » sous cette option : l'agent ne peut abîmer que sa copie (règle 12). Si un niveau en règle un, il l'emporte, y compris « Approuver pour moi » ou « Accès complet », sans confirmation puisque le bac à sable est isolé (règle 17). Les cinq modes restent possibles, et le mode se change ensuite entre deux tours depuis la session.
5. « Démarrer » prépare le bac à sable (copie du projet, démarrage du conteneur, quelques secondes affichées « Préparation du bac à sable » dans le fil), puis lance le premier tour : [E2j](#e2j).
6. Le bac à sable est isolé du poste ([E11a](#e11a)) : image de l'agent, plafonds de mémoire, de processeur et de processus, sortie réseau limitée aux domaines autorisés (règle 12). L'accès à l'abonnement choisi est une copie de celui du profil, gardée hors du conteneur et retirée avec le bac à sable. Rien d'autre du profil n'entre, ni ses serveurs ni ses connecteurs : les instructions, skills et commandes du projet viennent avec la copie.

**Mobile** : le même ordre qu'[E16a](#e16a), avec la branche de départ et celle de la session côte à côte à la place de l'avertissement. Le récapitulatif n'est pas repris : ce que voit l'agent se lit sur la session ([E2j](#e2j)).

##### <a id="e16c"></a>E16c · Nouvelle session : avec un groupe

Démarrer une session sur plusieurs projets en choisissant un groupe : ses projets remplissent le champ, le projet principal en tête, et la session tourne sur le poste. On retire ou on ajoute un projet pour cette session seulement, sans changer le groupe. Le récapitulatif dit où elle tourne et ce qu'elle voit d'autre. Ici la session part de la page du groupe, ce que dit le fil d'Ariane (règle 15).

- **Depuis** [E16a](#e16a) en choisissant un groupe · [E22d](#e22d) avec « Nouvelle session dans ce groupe » · [E20d](#e20d) avec le menu ⋯ d'un groupe
- **Ensuite** [E2k](#e2k) avec « Démarrer » · [E16d](#e16d) avec « Bac à sable »

Règles de l'écran :

1. Choisir un groupe (puce « Club des Trois Lacs ») remplit le champ avec ses projets, le projet principal en tête. On retire un projet avec la croix de sa puce, ou on en ajoute un avec « + Projet », pour cette session seulement : le groupe ne change pas. Le champ propose les groupes avant les projets.
2. Le projet principal, marqué d'une étoile, est le dossier de travail de la session : elle y tourne et voit les autres, qu'elle peut lire et modifier. On le change en cliquant l'étoile d'un autre projet (règle 14).
3. L'avertissement s'applique à chaque projet : ici une session est déjà ouverte dans le dossier de creneaux, dans un terminal. Il ne bloque pas ; « Voir la session » ouvre l'autre session.
4. L'abonnement proposé est celui du groupe (« défaut du groupe »), réglé dans [E22a](#e22a) ; à défaut, l'abonnement par défaut de [E11c](#e11c). « Où elle tourne » reprend le dernier choix du projet principal.
5. Le récapitulatif nomme le projet principal et ceux que la session voit en plus. Pour chaque projet, l'agent reçoit son contexte, le projet principal d'abord ([E9f](#e9f)). « Démarrer » ouvre [E2k](#e2k).
6. Les valeurs par défaut suivent l'ordre de la règle 16 : « Défaut : Approuver pour moi », que le menu dit « défaut du groupe » (le groupe Club des Trois Lacs le règle), « Défaut : Sonnet 5.5 » et « Défaut : effort élevé », « défaut du projet api-tarifs » (le groupe ne règle ni le modèle ni l'effort, le projet principal les règle). Le menu propose ensuite les cinq modes (règle 17) ; Approuver pour moi est grisé avec sa raison si le modèle choisi ne le permet pas.

**Mobile** : démarrer une session avec un groupe est permis sur le téléphone. Le champ « Projets » garde ses puces, qui passent à la ligne ; le récapitulatif n'est pas repris, la session se lit ensuite dans [E2k](#e2k).

##### <a id="e16d"></a>E16d · Nouvelle session : groupe dans un bac à sable

Un groupe lancé dans un bac à sable : une copie de chacun de ses projets, sur une même branche de session. Le tableau dit, pour chaque projet, d'où part la copie et ce qui n'y entre pas ; le récapitulatif dit ce que l'agent voit, les domaines réunis, et comment le travail revient.

- **Depuis** [E16c](#e16c) avec « Bac à sable »
- **Ensuite** [E2k](#e2k) avec « Démarrer », avec la carte « Branches » · [E16b](#e16b) pour un seul projet

Règles de l'écran :

1. Une copie par projet, toutes sur la même branche de session, créée à partir de la branche de départ de chacun. Les fichiers modifiés du poste, non commités, ne sont pas copiés, et le tableau le dit. Le nom de la branche est refusé s'il existe déjà dans l'un des projets du groupe (règle 14).
2. Si un projet de la sélection n'est pas un dépôt git, « Bac à sable » est grisé avec sa raison : « notes-clubs n'est pas un dépôt git ». Sans bac à sable, la session tourne sur le poste ([E16c](#e16c)).
3. La sortie réseau réunit les domaines de la liste générale et ceux de chacun des 3 projets : 11 domaines, ouverts par « Voir » dans [E11a](#e11a). Les accès et les fichiers du poste restent hors du bac à sable (règle 12).
4. Après le travail, « Récupérer les branches » ([E2k](#e2k)) rapatrie dans le poste la branche de chaque projet qui a du travail, un projet à la fois ou tous ensemble ; les autres sont laissés. « Démarrer » prépare une copie par projet, puis lance le premier tour.
5. Les puces prennent les mêmes valeurs par défaut qu'en [E16c](#e16c) : un mode réglé par le groupe, ici « Défaut : Approuver pour moi », s'applique aussi en bac à sable ; « Accepter les modifications », « défaut en bac à sable », ne vaut que si aucun niveau ne règle les autorisations (règles 12 et 16). Un groupe réglé sur « Accès complet » s'applique sans confirmation dans le bac à sable (règle 17).

**Mobile** : le même ordre qu'[E16c](#e16c), avec le tableau des projets resserré en liste à la place du récapitulatif.

##### <a id="e16e"></a>E16e · Nouvelle session : accès complet sur le poste

Choisir « Accès complet » pour une session qui tourne sur le poste demande une confirmation, à chaque session : l'agent modifiera les fichiers et lancera des commandes sans rien demander, partout où ses outils peuvent aller. Le formulaire reste visible derrière, avec la puce passée à « Accès complet ». En bac à sable, cette confirmation n'existe pas : le bac à sable est isolé du poste (règle 17).

- **Depuis** [E16A](#e16a) avec « Accès complet » dans le menu des autorisations, sur le poste
- **Ensuite** [E2E](#e2e) avec « Donner l'accès complet » · [E16B](#e16b) avec « Utiliser un bac à sable »

Règles de l'écran :

1. La confirmation s'ouvre à chaque session démarrée sur le poste avec « Accès complet », y compris quand ce mode vient d'un réglage par défaut (profil, projet ou groupe) : on le confirme au démarrage, jamais une fois pour toutes (règles 16 et 17). Elle n'existe pas en bac à sable, isolé du poste.
2. « Utiliser un bac à sable » bascule le formulaire en [E16b](#e16b) en gardant le mode « Accès complet » : l'agent peut alors tout faire sans rien demander, mais seulement dans sa copie du projet (règle 12).
3. « Annuler » ferme la confirmation et rend le formulaire [E16a](#e16a), avec le mode précédent.
4. « Donner l'accès complet » ferme la confirmation ; le formulaire garde la puce orange, et « Démarrer » lance la session, dont la barre d'outils montre la puce orange ([E2e](#e2e)).

**Mobile** : la confirmation est une feuille du bas, avec le même texte ; « Donner l'accès complet » est en tête, pleine largeur.

#### <a id="e23"></a>E23 · Usage

[specs](https://specs.bosco.suitebase.dev/ui/sessions/e23.html) · `sessions/e23.html` · implémentation : **Livré (Développé (feat/usage-page) : filtres dans l'adresse, graphique quotidien en SVG (jours au clavier, vue en tableau), quota, répartition (cinq lignes puis « N autres »), PR créées ; sur le téléphone, le graphique montre les 7 derniers jours de la période. Sous-agents comptés (fix/subagent-usage) : leurs transcripts sont lus pour l'usage, « dont … de sous-agents » sous le coût, colonne « Sessions et sous-agents » dans la répartition, et « dont sous-agents » dans le détail d'une session. Tous les projets et hors projet par dossier (feat/auto-projects, fpasquet/bosco#66) : « Par projet » sans « autres », repliée au-delà de dix lignes, une session hors projet comptée pour son dossier (dossiers temporaires et de Bosco réunis).)**

##### <a id="e23a"></a>E23a · Usage : 30 derniers jours

La page qui répond à « qu’ont consommé mes sessions ? » : l’activité de Bosco, les tokens et le coût estimé, un graphique par jour, le quota de chaque abonnement et la répartition par projet, par modèle et par profil. Une seule ligne de filtres vaut pour toute la page, sauf pour le quota.

- **Depuis** l’entrée « Usage » de la navigation · « Usage » du menu ⋯ d’un projet ou d’un groupe, déjà filtrée ([E20d](#e20d), [E23b](#e23b)) · le téléphone, onglet Historique › Usage
- **Ensuite** [E23b](#e23b) dès qu’un filtre de projet ou de groupe est choisi, ou au clic sur un projet de la répartition · [E11c](#e11c) au clic sur « Seuils »

Règles de l'écran :

1. Les chiffres viennent des transcripts des sessions, relus par Bosco : tokens d’entrée, de sortie, de lecture et d’écriture du cache, tours et modèle (règle 18). Les données ne remontent pas avant l’historique conservé ; le sous-titre dit depuis quand.
2. Une seule ligne de filtres : période (7 j, 30 j par défaut, 90 j, depuis le début), profil, projet ou groupe, modèle. Ils valent pour toute la page, sauf le quota, qui se lit par abonnement. Les choix sont gardés d’une visite à l’autre. « Voir en tableau » ouvre les mêmes données, une ligne par jour.
3. Cinq tuiles disent ce que Bosco a fait : sessions pilotées lancées, temps de travail des agents (durée cumulée des tours), bacs à sable créés, branches récupérées et PR créées. Les PR sont repérées dans le fil des sessions, par la commande qui en crée une et l’adresse qu’elle rend : une PR créée hors d’une session n’est pas comptée.
4. La réutilisation du cache est la lecture du cache divisée par l’entrée plus la lecture du cache ; « tours sans lecture du cache » compte les tours qui n’ont rien relu. Le coût est estimé au tarif public de l’API, même sous abonnement (règle 5) : un modèle sans tarif connu est exclu du total et signalé sous le chiffre.
5. Un seul axe vertical, gradué en millions de tokens ; les quatre séries sont empilées dans un ordre fixe (lecture du cache en bas, entrée en haut), séparées de 2 px, et la légende reste toujours affichée. Le total n’est inscrit que sur le pic et sur le dernier jour, marqué « en cours ». Au survol d’un jour, les autres barres s’estompent et une info-bulle détaille les quatre séries, le total et le coût estimé. « Coût estimé » remplace les tokens par le coût sur le même axe unique : jamais deux mesures sur deux axes. Un segment trop fin pour se voir garde 2 px de haut.
6. Une ligne par abonnement : la part utilisée de la fenêtre de 5 h et de la semaine, telle que Claude Code la donne à chaque tour (règle 13), et l’heure de remise à zéro. Deux repères marquent le seuil d’attente et le seuil d’arrêt. La jauge passe en orange au-delà du seuil d’attente, avec l’icône « main » et la conséquence : les messages aux sessions retenues attendent. « Seuils » ouvre le réglage.
7. Les plus gros d’abord. « Par projet » liste tous les projets, sans « autres » : les dix premiers d’emblée, les suivants sous « Afficher les 10 autres » ; une session hors projet compte pour son dossier (« ~/scripts hors projet »), jamais dans un seul bloc (18/11/2026). Ailleurs, les petits sont regroupés en « autres » ; la barre est la part du total, d’une seule couleur car c’est une grandeur et non une identité. Un clic sur un projet filtre toute la page sur lui. Un modèle sans tarif connu s’y affiche « non chiffré ». « Sessions et sous-agents » sépare ce que coûtent les sessions elles-mêmes de ce que coûtent leurs sous-agents.
8. Les sous-agents d’une session (outil Agent de Claude Code) comptent dans ses tokens et son coût, chacun au tarif de son propre modèle : leurs transcripts sont lus à côté de celui de la session. Leur part se lit sous le coût, et dans le détail de la session (« dont sous-agents »). Les tours restent ceux des sessions.

**Mobile** : l’onglet Historique s’ouvre sur la bascule « Sessions | Usage », avec « Usage » actif. Les filtres sont des puces défilantes, les tuiles passent sur deux colonnes, le graphique se limite aux 7 derniers jours avec une barre lisible par jour (toucher une barre ouvre son détail) ; le quota et la répartition suivent en dessous, la page défile.

##### <a id="e23b"></a>E23b · Usage : filtrée sur un groupe, survol d’un jour

La même page limitée à un groupe sur 7 jours : les filtres affichent leur valeur, la puce du groupe se retire d’un clic ou toute la ligne se réinitialise, et le survol du dernier jour détaille ses quatre séries. Le quota ne bouge pas : il vaut pour l’abonnement entier.

- **Depuis** « Usage » du menu ⋯ du groupe Club des Trois Lacs ([E20d](#e20d)) · un filtre de groupe ou de projet choisi dans [E23a](#e23a) · un clic sur un projet de la répartition
- **Ensuite** [E23a](#e23a) avec « Réinitialiser » · [E11c](#e11c) au clic sur « Seuils »

Règles de l'écran :

1. On arrive déjà filtré depuis le menu ⋯ d’un groupe ou d’un projet (« Usage »), ou en choisissant un groupe ou un projet dans le filtre de [E23a](#e23a). Le groupe se lit dans la puce et dans les chiffres : tout ce qui suit ne porte que sur ses projets.
2. La puce « Groupe : Club des Trois Lacs » se retire d’un clic sur la croix ; « Réinitialiser » remet tous les filtres à leur valeur par défaut (30 j, tous). Les filtres restent gardés d’une visite à l’autre.
3. Le quota ne se filtre pas : il vaut pour tout l’abonnement, quel que soit le groupe, et il est toujours montré en entier. Le graphique couvre 7 jours ; le survol du 17 nov. donne ses quatre séries (18,2 M de tokens), le total et le coût estimé (7,90 $).
4. Une session qui touche plusieurs projets du groupe compte pour chacun de ces projets dans la répartition, mais une seule fois dans les totaux du groupe : la somme des projets peut dépasser le total.
5. La répartition par projet se limite aux projets du groupe : api-tarifs, creneaux et site-clubs. Un clic sur l’un d’eux remplace le groupe par ce projet dans le filtre.

**Mobile** : même logique que [E23a](#e23a) : la puce du groupe s’ajoute aux puces défilantes (toucher la croix la retire) et le graphique garde 7 jours.

#### Critères d'acceptation

##### E1 · Vue d'ensemble

- **CA-SESS-01** · [E1a](#e1a) · Étant donné le tout premier lancement de Bosco avec des dossiers de configuration de Claude Code présents sur le poste, quand la personne ouvre Bosco, alors aucune session n'est affichée et Bosco demande quels dossiers surveiller, le dossier par défaut et ceux des autres profils étant cochés d'office (RF-SESS-01).
- **CA-SESS-02** · [E1a](#e1a) · Étant donné l'écran de premier lancement, quand la personne n'a pas encore cliqué sur « Surveiller ces profils », alors aucune session n'est lue et seul un aperçu (nombre de dossiers, date de la dernière session) est montré (RF-SESS-01).
- **CA-SESS-03** · [E1a](#e1a) · Étant donné un dossier décoché, quand la personne clique sur « Surveiller ces profils », alors ce dossier est exclu de la surveillance et les sessions des autres rejoignent l'historique, sur la période choisie (RF-SESS-01, RF-REGL-05).
- **CA-SESS-187** · [E1a](#e1a) · Étant donné le premier lancement, quand la personne regarde « Importer dans l'historique », alors « les 30 derniers jours » est choisi d'office et « tout l'historique » importe toutes les sessions encore présentes dans les profils cochés ; ce choix devient la période importée de l'onglet Données (E4i) (RF-REGL-05).
- **CA-SESS-04** · [E1a](#e1a) · Étant donné l'encart « Suivi en direct », quand la personne clique sur « Plus tard », alors l'encart est masqué et reste disponible dans les sources (RF-SESS-02).
- **CA-SESS-71** · [E1a](#e1a) · Étant donné le tout premier lancement de Bosco, quand la personne ouvre Bosco, alors un bloc de bienvenue (logo, une phrase sur ce que fait Bosco, ses trois usages) s'affiche au-dessus du choix des profils, dans la page, sans fenêtre à fermer ni clic supplémentaire avant « Surveiller ces profils » (RF-SESS-11).
- **CA-SESS-72** · [E1a](#e1a) · Étant donné Bosco déjà configuré, quand la personne clique sur le logo de la barre latérale ou de l'en-tête du téléphone, alors « À propos de Bosco » s'ouvre avec le même texte de bienvenue et l'origine du nom (le bosco, maître d'équipage d'un navire), et se ferme sans rien changer (RF-SESS-11).
- **CA-SESS-05** · [E1b](#e1b) · Étant donné au moins une session qui t'attend et le suivi en direct installé, quand la personne ouvre la vue d'ensemble, alors le bandeau T'attend est en tête, avec la plus ancienne attente en premier et le dernier message de chaque session, même en regroupement par projet (RF-SESS-02).
- **CA-SESS-06** · [E1b](#e1b) · Étant donné une autorisation demandée avec le suivi en direct installé, quand la personne regarde la ligne du bandeau, alors « Autoriser » et « Refuser » sont proposés, tandis qu'un tour terminé n'a que « Voir la session » (RF-SESS-03, RF-SESS-04).
- **CA-SESS-07** · [E1b](#e1b) · Étant donné une autorisation déjà donnée dans le terminal, quand la vue d'ensemble se met à jour, alors la ligne disparaît du bandeau et un message bref l'indique (RF-SESS-03).
- **CA-SESS-08** · [E1b](#e1b) · Étant donné aucune session qui t'attend, ou le suivi en direct non installé, quand la personne ouvre la vue d'ensemble, alors le bandeau n'apparaît pas et, sans suivi en direct, une ligne discrète propose de l'installer (RF-SESS-02).
- **CA-SESS-09** · [E1b](#e1b) · Étant donné la vue regroupée par projet, quand la personne la parcourt, alors dans chaque projet les sessions sont triées par état (T'attend, En cours, Inactive) puis par activité la plus récente, et les sessions terminées n'y figurent pas (RF-SESS-02, RF-SESS-06).
- **CA-SESS-10** · [E1b](#e1b) · Étant donné des sessions commencées aujourd'hui, dont des terminées, quand la personne lit le coût du jour, alors il additionne toutes ces sessions et est présenté comme une estimation au tarif public des modèles (RF-SESS-05).
- **CA-SESS-11** · ~~[E1c](#e1c) · Étant donné la vue filtrée sur le projet creneaux, quand la personne clique sur un projet de la barre latérale, alors une puce de filtre s'affiche à côté du titre et le bandeau T'attend, les indicateurs et le tableau ne portent que sur ce projet (RF-SESS-02).~~ Retiré (17/11/2026, E1c remplacé par la page d'un projet (E21c)).
- **CA-SESS-12** · ~~[E1c](#e1c) · Étant donné la vue filtrée sur un projet, quand la personne clique sur la croix de la puce, alors le filtre est retiré et la vue d'ensemble [E1b](#e1b) revient.~~ Retiré (17/11/2026, E1c remplacé par la page d'un projet (E21c)).
- **CA-SESS-13** · ~~[E1c](#e1c) · Étant donné la vue filtrée sur un projet, quand la personne regarde le tableau, alors la colonne « Dossier » remplace les intertitres de projet et les sessions terminées aujourd'hui dans ce projet sont listées des plus récentes aux plus anciennes, avec « Voir l'historique » qui ouvre [E3a](#e3a) déjà filtré sur le projet.~~ Retiré (17/11/2026, E1c remplacé par la page d'un projet (E21c)).
- **CA-SESS-14** · [E1d](#e1d) · Étant donné « Regrouper par : État », quand la personne ouvre la vue d'ensemble, alors une colonne par état s'affiche, chaque session en carte, et la colonne T'attend remplace le bandeau avec les mêmes boutons et règles (RF-SESS-06, RF-SESS-03).
- **CA-SESS-15** · [E1d](#e1d) · Étant donné une session En cours, quand la personne regarde sa carte, alors les trois dernières actions de l'agent sont montrées, la plus récente en haut.
- **CA-SESS-16** · [E1d](#e1d) · Étant donné une session dont l'état change, quand la mise à jour a lieu, alors sa carte change de colonne d'elle-même (RF-SESS-02).
- **CA-SESS-17** · ~~[E1d](#e1d) · Étant donné une session À relire, quand la personne regarde sa carte, alors le compte rendu de l'agent et le résumé des modifications sont affichés et « Voir le diff » ouvre E2c.~~ Retiré (17/11/2026, tâches et worker retirés des specs, DT-43).
- **CA-SESS-18** · [E1d](#e1d) · Étant donné le choix « Regrouper par : État », quand la personne quitte Bosco puis y revient, alors le choix est conservé (RF-SESS-06).
- **CA-SESS-76** · [E1d](#e1d) · Étant donné la vue regroupée par état sur le téléphone, quand la personne choisit une puce d'état ou balaie l'écran, alors une seule colonne s'affiche, celle de la puce, la première qui a des sessions à l'ouverture ; une colonne vide le dit.
- **CA-SESS-19** · [E1e](#e1e) · Étant donné le premier affichage après « Surveiller ces profils », quand Bosco lit encore l'historique, alors un bandeau avec une barre de progression réelle (par exemple « 1 240 sessions lues sur 3 180 ») s'affiche et disparaît quand la lecture est finie.
- **CA-SESS-20** · [E1e](#e1e) · Étant donné la lecture en cours, quand des sessions ouvertes sont prêtes, alors elles apparaissent aussitôt, avant l'historique, et les suivantes sont des blocs animés.
- **CA-SESS-21** · [E1e](#e1e) · Étant donné la lecture en cours, quand la personne quitte l'écran puis revient, alors la lecture a continué et la progression se retrouve ; une attente détectée pendant la lecture déclenche la notification du bureau (RF-SESS-08).
- **CA-SESS-22** · [E1e](#e1e) · Étant donné un chargement ordinaire hors premier lancement, quand l'écran se charge, alors seuls des blocs animés s'affichent, sans bandeau ni barre, pendant moins d'une seconde.
- **CA-SESS-23** · [E1f](#e1f) · Étant donné que Bosco ne répond plus, quand la coupure est détectée (moins de 5 s), alors l'écran garde les dernières informations reçues, atténuées et datées, avec un bandeau en tête et la colonne « Vu à » à la place des durées.
- **CA-SESS-24** · [E1f](#e1f) · Étant donné Bosco injoignable, quand la personne regarde le bandeau T'attend, alors « Autoriser » et « Refuser » sont désactivés, « Voir la session » reste disponible et les autorisations se donnent dans le terminal (RF-SESS-03).
- **CA-SESS-25** · [E1f](#e1f) · Étant donné Bosco injoignable, quand la personne clique sur « Réessayer » ou attend, alors une reconnexion est tentée aussitôt par le bouton, ou toutes les 5 s sans action.
- **CA-SESS-26** · [E1f](#e1f) · Étant donné Bosco qui répond de nouveau, quand la connexion revient, alors le bandeau disparaît et l'écran se met à jour sans rechargement, une autorisation donnée entre-temps dans le terminal ayant fait disparaître sa ligne.
- **CA-SESS-118** · [E1b](#e1b) · Étant donné la vue d'ensemble, quand la personne ouvre « Regrouper par », alors trois choix sont proposés (Projet, Groupe, État), le tableau par projet étant celui d'E1b, et le dernier choix est conservé d'une visite à l'autre (RF-SESS-06).
- **CA-SESS-119** · [E1b](#e1b) · Étant donné une session pilotée à plusieurs projets, quand la personne regarde la vue regroupée par projet, alors elle est rangée sous son projet principal, nommée d'après lui et le nombre des autres (« api-tarifs +2 »), et s'ouvre dans [E2k](#e2k) (RF-SESS-06, RF-SESS-14).
- **CA-SESS-120** · [E1b](#e1b) · Étant donné une session dont le dossier de travail n'est dans aucun projet ajouté, quand la personne regarde la vue d'ensemble, alors elle se range sous « Hors projet » (RF-SESS-01).
- **CA-SESS-121** · ~~[E1c](#e1c) · Étant donné la vue d'ensemble, quand la personne clique sur un groupe de la barre latérale, alors la puce « Groupe : Club des Trois Lacs » s'affiche et le bandeau T'attend, les indicateurs et le tableau portent sur les sessions des projets du groupe ; la croix de la puce ramène à [E1b](#e1b) (RF-SESS-06).~~ Retiré (17/11/2026, E1c remplacé par la page d'un projet (E21c)).
- **CA-SESS-122** · ~~[E1c](#e1c) · Étant donné la vue filtrée sur un projet, quand la personne regarde le tableau, alors les sessions à plusieurs projets qui touchent ce projet y figurent aussi (RF-SESS-14).~~ Retiré (17/11/2026, E1c remplacé par la page d'un projet (E21c)).
- **CA-SESS-143** · [E1b](#e1b) · Étant donné la vue d'ensemble, quand la personne clique sur un projet de la barre latérale, alors la page du projet s'ouvre ([E21c](#e21c)) au lieu d'une vue filtrée, et un clic sur un groupe ouvre la page du groupe ([E22d](#e22d)) (RF-SESS-15).
- **CA-SESS-144** · [E1b](#e1b) · Étant donné la vue d'ensemble, l'historique ou l'usage, pages de premier niveau, quand la personne lit le haut de la page, alors il n'y a pas de fil d'Ariane et le titre dit la place de la page (RF-SESS-15).
- **CA-SESS-145** · [E1b](#e1b) · Étant donné le téléphone, quand la personne cherche un projet ou un groupe, alors les profils sont dans le bouton de filtres de l'en-tête et les projets et les groupes s'ouvrent depuis l'onglet « Projets » ([E20a](#e20a)).
- **CA-SESS-123** · [E1g](#e1g) · Étant donné « Regrouper par : Groupe », quand la personne ouvre la vue d'ensemble, alors un intertitre par groupe, dans l'ordre de la barre latérale, montre ses projets et ses sessions, avec le bandeau T'attend, les indicateurs et le tri des lignes d'[E1b](#e1b) ; le choix est conservé d'une visite à l'autre (RF-SESS-06).
- **CA-SESS-124** · [E1g](#e1g) · Étant donné une session à plusieurs projets dont les projets sont dans deux groupes, quand la personne lit la vue par groupe, alors elle apparaît dans chacun de ces groupes avec la mention « aussi dans … », et le compte de chaque intertitre compte une session par groupe où elle figure (RF-SESS-06, RF-SESS-14).
- **CA-SESS-125** · [E1g](#e1g) · Étant donné des projets qu'aucun groupe ne contient ou des sessions hors projet, quand la personne lit la vue par groupe, alors « Sans groupe » puis « Hors projet » ferment la liste seulement s'ils ont des sessions, et « Tous les projets » n'a pas d'intertitre (RF-SESS-06).
- **CA-SESS-126** · [E1g](#e1g) · Étant donné la vue par groupe, quand la personne clique sur « Réglages du groupe », alors [E22a](#e22a) s'ouvre ; un clic sur un groupe de la barre latérale n'applique aucun filtre : il ouvre la page du groupe ([E22d](#e22d)), et un groupe masqué de la barre latérale s'ouvre depuis « Tous les projets » ([E20a](#e20a)) (RF-SESS-06, RF-SESS-15).

##### E2 · Détail d'une session

- **CA-SESS-27** · [E2a](#e2a) · Étant donné une session En cours, quand la personne ouvre son détail, alors le fil se met à jour sans rechargement, le plus récent en bas, les actions repliées sur une ligne et dépliables, et l'action en cours porte une pastille animée.
- **CA-SESS-28** · [E2a](#e2a) · Étant donné un fil dans lequel la personne a remonté, quand de nouveaux événements arrivent, alors « Revenir au direct » est affiché ; tant qu'elle est en bas, le fil suit les événements sans ce bouton.
- **CA-SESS-29** · [E2a](#e2a) · Étant donné une session En cours, quand la personne regarde l'usage, alors il est présenté comme une estimation au tarif public, même sous abonnement, et les chiffres bougent avec le fil (RF-SESS-05).
- **CA-SESS-30** · [E2a](#e2a) · Étant donné une session encore ouverte, quand la personne regarde la colonne de droite, alors la commande de reprise n'apparaît pas, seul l'identifiant est gardé, et « Copier le chemin du dossier » copie le dossier du projet (RF-SESS-09).
- **CA-SESS-73** · [E2a](#e2a) · Étant donné une session dont le transcript existe, quand la personne ouvre son détail, alors ses demandes sont des bulles, les réponses de l'agent sont mises en forme (titres, listes, tableaux, code coloré), et chaque étape tient sur une ligne qui se déplie : réflexion et sa durée, commande et sa sortie, tests et leurs cas en échec, erreur et sa pile d'appels, modification et ses lignes ajoutées ou retirées, un sous-agent avec son modèle, sa consigne, ses étapes et son résultat ; plus de trois étapes à la suite se replient sous une ligne qui les résume ; le plan de l'agent (à faire, fait) et les pages consultées suivent chaque tour qui les concerne.
- **CA-SESS-74** · [E2a](#e2a) · Étant donné une session dont Claude Code a effacé le transcript, quand la personne ouvre son détail, alors le fil montre le résumé gardé par Bosco ; étant donné une très longue session, alors seuls ses derniers échanges sont montrés, avec une mention qui le dit.
- **CA-SESS-31** · [E2b](#e2b) · Étant donné une autorisation demandée avec le suivi en direct installé, quand la personne ouvre la session, alors le fil s'arrête sur une carte montrant la commande, le dossier et ce que l'agent en dit, avec « Autoriser » et « Refuser » (RF-SESS-03).
- **CA-SESS-32** · [E2b](#e2b) · Étant donné le suivi en direct non installé, quand la personne ouvre la session, alors il n'y a pas de carte d'autorisation et Bosco propose seulement d'installer le suivi (RF-SESS-03).
- **CA-SESS-33** · [E2b](#e2b) · Étant donné une autorisation déjà donnée dans le terminal, quand la personne regarde la carte, alors elle indique « Répondu ailleurs à 15:15 » et ses boutons ont disparu ; la première réponse l'emporte (RF-SESS-03).
- **CA-SESS-34** · [E2b](#e2b) · Étant donné un refus avec un motif, quand la personne clique sur « Refuser », alors le motif, facultatif, est envoyé à l'agent comme consigne.
- **CA-SESS-35** · [E2b](#e2b) · Étant donné un clic sur « Autoriser », quand la réponse est envoyée, alors elle ne vaut que pour cette commande et aucune option « toujours autoriser » n'est proposée (RF-SESS-03).
- **CA-SESS-36** · [E2b](#e2b) · Étant donné une réponse donnée, quand il reste d'autres sessions en attente, alors la vue d'ensemble s'ouvre avec un message bref (« Autorisé · Créneaux libres du planning »), sinon la personne reste sur le fil qui repart.
- **CA-SESS-37** · [E2b](#e2b) · Étant donné un téléphone, quand la personne appuie sur « Autoriser », alors une confirmation rappelant la commande précède l'envoi, tandis que « Refuser » envoie directement (RF-SESS-07).
- **CA-SESS-146** · [E2a](#e2a) · Étant donné une session d'un projet, quand la personne ouvre son détail, alors un fil d'Ariane « Projets › api-tarifs » est au-dessus du titre, avec le projet principal de la session, et ce projet est actif dans la barre latérale ; une session sans projet porte « Hors projet » et la vue d'ensemble reste active (RF-SESS-15).
- **CA-SESS-147** · [E2a](#e2a) · Étant donné le détail d'une session, quand la personne clique sur le projet du fil d'Ariane (« Projets › creneaux »), alors la page du projet s'ouvre sur son onglet Sessions ([E21c](#e21c)) ; quelle que soit l'entrée (barre latérale, tableau, notification), le fil est le même (RF-SESS-15).
- **CA-SESS-148** · [E2a](#e2a) · Étant donné le téléphone, quand la personne ouvre le détail d'une session, alors l'écran est poussé et le fil d'Ariane devient le retour au projet (« creneaux ») (RF-SESS-15).

##### E2e à E2h, E16 · Sessions pilotées par Bosco

- **CA-SESS-91** · [E16a](#e16a) · ~~Étant donné un projet, un abonnement Claude (celui du groupe choisi, sinon l'abonnement par défaut) et un premier message, quand la personne clique sur « Démarrer », alors la session démarre sur le poste, dans le dossier du projet principal, avec le mode d'autorisations, le modèle et l'effort choisis ; elle s'ouvre dans Bosco et apparaît dans la vue d'ensemble avec l'icône des sessions pilotées. Une session déjà ouverte dans ce dossier, dans un terminal, est signalée sans bloquer (RF-SESS-04).~~ Retiré (17/11/2026, profil et valeurs par défaut en cascade, CA-SESS-155).
- **CA-SESS-92** · [E2e](#e2e) · Étant donné une session pilotée entre deux tours, quand la personne envoie un message, alors un tour commence avec ce message : texte, fichiers mentionnés, commande en tête, images jointes (5 au plus) ; à la fin du tour l'agent s'arrête et la session est close, reprenable dans un terminal comme dans Bosco (RF-SESS-04, RF-SESS-09).
- **CA-SESS-93** · [E2e](#e2e) · Étant donné un tour en cours, quand la personne envoie un message, alors il attend la fin du tour (« partira à la fin du tour ») et part avec le tour suivant ; un second message rejoint le premier ; « Annuler » le retire ; « Arrêter » interrompt le tour et garde le message en attente.
- **CA-SESS-94** · [E2e](#e2e) · Étant donné le mode d'autorisations, le modèle et l'effort de la barre d'outils, quand la personne en change, alors le changement vaut dès le message envoyé et pour les suivants ; il est gardé avec la session.
- **CA-SESS-95** · [E2e](#e2e) · Étant donné une session pilotée en mode « Demander », quand l'agent demande une autorisation, alors elle arrive dans Bosco comme une carte T'attend et une notification, et la réponse donnée dans Bosco part à l'agent ; « Accepter les modifications » laisse passer les modifications de fichiers, « Plan » fait proposer un plan avant toute modification (RF-SESS-03).
- **CA-SESS-96** · [E2f](#e2f) · Étant donné une question de l'agent dans une session pilotée, quand la personne choisit une réponse (ou plusieurs pour une question à choix multiples), écrit « Autre » ou clique sur « Passer », alors la réponse part à l'agent et le tour continue ; tant que la question attend, la zone de message est désactivée.
- **CA-SESS-97** · [E2g](#e2g) · Étant donné une session close, d'un terminal ou de Bosco, quand la personne lui écrit, alors la session reprend dans Bosco avec la même conversation et devient pilotée ; une session effacée par Claude Code ne se reprend plus (RF-SESS-09, RF-SESS-10).
- **CA-SESS-98** · [E2a](#e2a) · Étant donné une session ouverte dans un terminal, quand la personne ouvre son détail, alors la zone de message est remplacée par « Ouverte dans un terminal · réponds-y là-bas », et Bosco refuse de lui écrire tant qu'elle n'est pas close (RF-SESS-09).
- **CA-SESS-99** · [E2h](#e2h) · Étant donné l'éditeur, quand la personne tape « @ », alors Bosco propose les fichiers suivis du projet, les plus proches du texte tapé d'abord, et le fichier choisi devient une puce ; quand elle tape « / » en tête de message, Bosco propose les commandes et skills du profil et du projet avec leur origine ; ↑↓, Entrée et Échap pilotent la liste.
- **CA-SESS-100** · [E2e](#e2e) · Étant donné le téléphone, quand la personne ouvre une session pilotée ou une nouvelle session, alors elle peut écrire, joindre une image, choisir le mode, le modèle et l'effort depuis une rangée de puces, et les suggestions de « @ » et « / » s'ouvrent dans une feuille (RF-SESS-07).
- **CA-SESS-166** · [E2e](#e2e) · Étant donné la barre d'outils d'une session pilotée, quand la personne ouvre le mode d'autorisations, alors elle propose les cinq modes avec leur icône (Demander, Accepter les modifications, Plan, Approuver pour moi, Accès complet) et le changement de mode, de modèle ou d'effort vaut dès le tour suivant, le mode aussi pour le tour en cours (CA-SESS-191) (RF-SESS-04, RF-SESS-17).
- **CA-SESS-167** · [E2e](#e2e) · Étant donné une session pilotée en « Approuver pour moi », quand l'agent demande une autorisation, alors un vérificateur examine chaque demande ; en « Accès complet », aucune demande n'est posée (RF-SESS-17).
- **CA-SESS-168** · [E2e](#e2e) · Étant donné « Approuver pour moi », quand Claude Code le suspend après 3 refus de suite ou 20 au total, alors une ligne du fil dit « Approuver pour moi suspendu après 3 refus : les demandes reviennent dans Bosco » et les demandes arrivent de nouveau dans Bosco (RF-SESS-17).
- **CA-SESS-169** · [E2e](#e2e) · Étant donné une session sur le poste, quand la personne passe à « Accès complet », alors la confirmation d'[E16e](#e16e) s'ouvre et le mode passe en orange (RF-SESS-17).
- **CA-SESS-152** · [E16a](#e16a) · Étant donné une nouvelle session, quand la personne la démarre depuis la vue d'ensemble, alors le fil d'Ariane est « Nouvelle session » ; depuis un projet, il est « Projets › api-tarifs › Nouvelle session » et le projet est déjà rempli (RF-SESS-15).
- **CA-SESS-153** · [E16a](#e16a) · Étant donné le menu ⋯ d'un projet dans la liste des projets, quand la personne choisit « Nouvelle session dans … », alors le formulaire s'ouvre avec ce projet déjà rempli ([E20d](#e20d)) (RF-SESS-15).
- **CA-SESS-154** · [E16c](#e16c) · Étant donné la page d'un groupe ou le menu ⋯ d'un groupe, quand la personne choisit « Nouvelle session dans ce groupe », alors le formulaire s'ouvre avec le groupe déjà choisi et le fil d'Ariane est précédé de ce groupe ([E22d](#e22d), [E20d](#e20d)) (RF-SESS-15).
- **CA-SESS-128** · [E16a](#e16a) · Étant donné le champ « Projets », quand la personne l'ouvre, alors il propose d'abord les groupes puis les projets ajoutés, les plus récents d'abord ; avec un seul projet, sa puce porte l'étoile du projet principal et le dossier, la branche courante et les fichiers modifiés s'affichent dessous (RF-SESS-04, RF-SESS-14).
- **CA-SESS-129** · [E16a](#e16a) · ~~Étant donné un groupe choisi dans le champ, quand le formulaire se met à jour, alors l'abonnement proposé est celui du groupe, sinon l'abonnement par défaut réglé dans [E11c](#e11c), et la personne peut en choisir un autre pour cette session (RF-SESS-13).~~ Retiré (17/11/2026, profil proposé selon la cascade, CA-SESS-156).
- **CA-SESS-155** · [E16a](#e16a) · Étant donné un projet, un abonnement Claude et un premier message, quand la personne clique sur « Démarrer », alors la session démarre sur le poste, dans le dossier du projet principal, avec le profil, le mode d'autorisations, le modèle et l'effort choisis ; elle s'ouvre dans Bosco et apparaît dans la vue d'ensemble avec l'icône des sessions pilotées, et une session déjà ouverte dans ce dossier, dans un terminal, est signalée sans bloquer (RF-SESS-04, RF-SESS-16).
- **CA-SESS-156** · [E16a](#e16a) · Étant donné un projet ou un groupe choisi, quand le formulaire se met à jour, alors le profil proposé est celui du groupe choisi, sinon celui du projet principal, sinon le profil par défaut réglé dans [E11c](#e11c) (« pro · profil par défaut »), et la personne peut en choisir un autre pour cette session (RF-SESS-16, RF-SESS-13).
- **CA-SESS-157** · [E16a](#e16a) · Étant donné une nouvelle session dont la personne n'a pas choisi les autorisations, le modèle ni l'effort, quand elle regarde la barre d'outils, alors chaque puce prend la valeur du premier niveau qui la règle, dans l'ordre : groupe choisi, projet principal, profil réglé dans Bosco ([E4g](#e4g)), profil Claude Code, chacune affichant « Défaut : … » (CA-SESS-198) (RF-SESS-16).
- **CA-SESS-158** · [E16a](#e16a) · Étant donné le menu des autorisations, quand la personne l'ouvre, alors il propose cinq modes, chacun avec son icône : Demander, Accepter les modifications, Plan, Approuver pour moi et Accès complet (en orange), la puce de la barre d'outils montrant l'icône et le libellé du mode choisi (RF-SESS-17).
- **CA-SESS-159** · [E16a](#e16a) · Étant donné un modèle qui ne permet pas « Approuver pour moi », quand la personne ouvre le menu des autorisations, alors ce mode est grisé avec sa raison (« Pas disponible avec ce modèle ») (RF-SESS-17).
- **CA-SESS-160** · [E16a](#e16a) · Étant donné un mode, un modèle ou un effort choisi pour la session, quand la personne démarre, alors son choix l'emporte sur tous les niveaux de valeurs par défaut et se change ensuite entre deux tours depuis la session ([E2e](#e2e)) (RF-SESS-16).

##### E2i, E4f · Canal de Bosco

- **CA-SESS-101** · [E2i](#e2i) · Étant donné une session ouverte dans un terminal, lancée avec le canal de Bosco, quand la personne lui écrit depuis Bosco, alors le texte arrive dans le terminal comme une saisie et l'agent y répond ; une image est refusée (« texte seulement ») ; sans canal, Bosco refuse et la bande « Ouverte dans un terminal » demeure (RF-SESS-09).
- **CA-SESS-103** · [E2i](#e2i) · Étant donné une session dont le canal est ouvert, quand la personne ouvre son détail, alors l'en-tête porte « Canal de Bosco », la zone de message est réduite (texte seulement, sans réglages ni « Arrêter »), et ses demandes envoyées par le canal s'affichent dans le fil « depuis Bosco ».
- **CA-SESS-104** · [E2a](#e2a) · Étant donné une session ouverte dans un terminal sans canal, quand la personne ouvre son détail, alors la bande « Ouverte dans un terminal » mène à l'installation du canal sur le profil de la session (E4f).

##### E2k, E16c, E16d · Sessions à plusieurs projets

- **CA-SESS-132** · [E16c](#e16c) · Étant donné le groupe « Club des Trois Lacs » choisi, quand la personne regarde le champ, alors ses projets le remplissent, le projet principal en tête, et retirer un projet par sa croix ou en ajouter par « + Projet » ne vaut que pour cette session sans changer le groupe (RF-SESS-14).
- **CA-SESS-133** · [E16c](#e16c) · Étant donné plusieurs projets choisis, quand la personne clique sur l'étoile d'un autre projet, alors il devient le projet principal, dossier de travail de la session, qui voit les autres et peut les lire et les modifier (RF-SESS-14).
- **CA-SESS-134** · [E16c](#e16c) · Étant donné une session déjà ouverte dans un terminal dans le dossier d'un des projets, quand la personne prépare la session, alors un avertissement non bloquant le signale pour ce projet et « Voir la session » ouvre l'autre session (RF-SESS-14).
- **CA-SESS-135** · [E16c](#e16c) · ~~Étant donné un groupe choisi, quand la personne clique sur « Démarrer », alors la session démarre sur le poste avec l'abonnement « défaut du groupe », à défaut l'abonnement par défaut, et [E2k](#e2k) s'ouvre ; la même démarche est permise sur le téléphone (RF-SESS-13, RF-SESS-14).~~ Retiré (17/11/2026, profil proposé selon la cascade, CA-SESS-163).
- **CA-SESS-163** · [E16c](#e16c) · Étant donné un groupe choisi, quand la personne clique sur « Démarrer », alors la session démarre sur le poste avec le profil « défaut du groupe », à défaut celui du projet principal, à défaut le profil par défaut, et [E2k](#e2k) s'ouvre ; la même démarche est permise sur le téléphone (RF-SESS-13, RF-SESS-14, RF-SESS-16).
- **CA-SESS-164** · [E16c](#e16c) · Étant donné le groupe « Club des Trois Lacs » qui règle les autorisations mais ni le modèle ni l'effort, quand la personne regarde la barre d'outils, alors elle montre « Approuver pour moi · défaut du groupe », « Défaut : Sonnet 5.5 » et « Défaut : effort élevé », leur menu disant « défaut du projet api-tarifs » sous l'option cochée, le mode Approuver pour moi étant coché et grisé avec sa raison si le modèle choisi ne le permet pas (RF-SESS-16, RF-SESS-17).
- **CA-SESS-136** · [E16d](#e16d) · Étant donné un groupe lancé en « Bac à sable », quand la personne regarde le tableau, alors une copie par projet est prévue, toutes sur la même branche de session créée depuis la branche de départ de chacun, sans les fichiers modifiés non commités du poste ; un nom de branche déjà pris dans l'un des projets est refusé (RF-SESS-12, RF-SESS-14).
- **CA-SESS-137** · [E16d](#e16d) · Étant donné un groupe en bac à sable, quand la personne lit le récapitulatif, alors la sortie réseau réunit les domaines de la liste générale et ceux de chaque projet (11 domaines, ouverts par « Voir » dans [E11a](#e11a)), les accès et les fichiers du poste restant hors du bac à sable (RF-SESS-12, RF-SESS-14).
- **CA-SESS-165** · [E16d](#e16d) · Étant donné un groupe en bac à sable, quand la personne regarde les puces, alors un mode réglé par le groupe (« Approuver pour moi », « Accès complet ») s'applique sans confirmation, et « Défaut : Accepter les modifications », « défaut en bac à sable », ne vaut que si aucun niveau ne règle les autorisations (RF-SESS-12, RF-SESS-16, RF-SESS-17).
- **CA-SESS-138** · [E2k](#e2k) · Étant donné une session à plusieurs projets, quand la personne ouvre son détail, alors la carte « Projets » montre le projet principal, marqué d'une étoile, où elle tourne, et les autres qu'elle voit, chacun avec sa branche et ses fichiers modifiés ; « Voir le diff » les réunit un par un (RF-SESS-14).
- **CA-SESS-139** · [E2k](#e2k) · Étant donné une session à plusieurs projets, quand la personne regarde la vue d'ensemble, la page de ses projets et les groupes, alors elle est rangée sous son projet principal (« api-tarifs +2 »), apparaît dans la page de chacun de ses projets, sous « Aussi dans ce projet » ([E21c](#e21c)), et dans les groupes qui les contiennent (RF-SESS-06, RF-SESS-14, RF-SESS-15).
- **CA-SESS-140** · [E2k](#e2k) · Étant donné une session pilotée à plusieurs projets entre deux tours, quand la personne copie la commande de reprise, alors elle ajoute les autres projets, précédée de `CLAUDE_CODE_ADDITIONAL_DIRECTORIES_CLAUDE_MD=1` ; elle n'apparaît pas pendant un tour, et une session lancée dans un terminal n'a qu'un projet, celui de son dossier (RF-SESS-09, RF-SESS-14).
- **CA-SESS-141** · [E2k](#e2k) · Étant donné une session à plusieurs projets en bac à sable, quand la personne ouvre son détail, alors la carte devient « Branches », une ligne par projet avec ce que la branche contient, et « Récupérer les branches » rapatrie celles qui ont du travail, un projet à la fois ou toutes, les projets sans changement étant laissés (RF-SESS-12, RF-SESS-14).
- **CA-SESS-142** · [E2k](#e2k) · Étant donné une session à plusieurs projets, quand l'agent reçoit son contexte, alors celui de chaque projet lui est transmis, le projet principal d'abord : instructions de « Tous les projets » et des groupes, puis décisions du projet ([E9f](#e9f)) (RF-SESS-14).

##### E3 · Historique

- **CA-SESS-47** · [E3a](#e3a) · Étant donné la liste de l'historique, quand la personne tape un mot du titre, d'un message ou d'une commande, alors la liste se filtre pendant la frappe, et le raccourci « / » place le curseur dans le champ de recherche.
- **CA-SESS-48** · [E3a](#e3a) · Étant donné plusieurs filtres en puces (période, projet, profil, état), quand la personne les pose, alors ils se cumulent et se retirent un par un.
- **CA-SESS-49** · [E3a](#e3a) · Étant donné la liste, quand la personne la parcourt, alors les jours se suivent du plus récent au plus ancien, chacun avec son total (nombre de sessions et coût estimé), et la liste se charge par jour au défilement (RF-SESS-05).
- **CA-SESS-50** · [E3a](#e3a) · Étant donné une session « En échec », quand la personne regarde sa ligne, alors la raison est visible sous le titre et au survol du badge, et la ligne ouvre la session ; une session toujours ouverte garde son état actuel.
- **CA-SESS-51** · [E3a](#e3a) · Étant donné une session plus vieille que la rétention de Claude Code, quand la personne la consulte, alors elle reste lisible mais sans reprise (RF-SESS-10).
- **CA-SESS-52** · ~~[E3b](#e3b) · Étant donné l'onglet « Coûts », quand la personne l'ouvre, alors le total et la moyenne couvrent la période choisie, la moyenne ne comptant que les jours ouvrés, et tous les montants sont présentés comme des estimations (RF-SESS-05).~~ Retiré (17/11/2026, E3b remplacé par la page Usage (E23)).
- **CA-SESS-53** · ~~[E3b](#e3b) · Étant donné le graphique, quand la personne le lit, alors il montre une barre par jour ouvré empilée par projet, sur un axe de 0 à 8 $, avec aujourd'hui surligné et son total.~~ Retiré (17/11/2026, E3b remplacé par la page Usage (E23)).
- **CA-SESS-54** · ~~[E3b](#e3b) · Étant donné le graphique, quand la personne survole un jour, alors le coût et les sessions par projet de ce jour s'affichent.~~ Retiré (17/11/2026, E3b remplacé par la page Usage (E23)).
- **CA-SESS-55** · ~~[E3b](#e3b) · Étant donné le tableau « Par projet », quand la personne clique sur un projet, alors la liste [E3a](#e3a) s'ouvre déjà filtrée sur ce projet et sur la période ; le tableau se trie par colonne.~~ Retiré (17/11/2026, E3b remplacé par la page Usage (E23)).
- **CA-SESS-149** · [E3a](#e3a) · Étant donné la page d'un projet, quand la personne clique sur « Voir l'historique », alors l'historique s'ouvre déjà filtré sur le projet, avec les sessions terminées du projet ([E21c](#e21c)).
- **CA-SESS-127** · [E3a](#e3a) · Étant donné un filtre « groupe » posé dans l'historique, quand la personne regarde la liste, alors elle garde les sessions de tous les projets du groupe, celles à plusieurs projets comprises, et le filtre se cumule avec les autres puces (RF-SESS-14).
- **CA-SESS-175** · [E3a](#e3a) · Étant donné l'historique, quand la personne le regarde, alors il ne propose plus que la recherche des sessions, sans onglet « Coûts » : l'usage a sa page, ouverte par « Usage » dans la barre latérale ([E23a](#e23a)), et sur le téléphone par la bascule « Sessions | Usage » en tête de l'onglet (RF-SESS-18).

##### E15 · Notifications

- **CA-SESS-83** · [E15b](#e15b) · Étant donné les réglages par défaut, quand une autorisation est demandée, que l'agent pose une question ou qu'une fin de tour finit par une question, alors une notification part ; une session terminée ne notifie pas tant que son réglage est coupé, et seuls les événements nouveaux notifient, jamais l'historique relu (RF-SESS-08).
- **CA-SESS-84** · [E15b](#e15b) · Étant donné une fin de tour sans question, quand le réglage vaut « Après un long tour », alors elle ne notifie que si le tour, de la demande à la main rendue, a duré au moins le seuil (2 min par défaut, de 1 à 30) ; « Toujours » notifie chaque fin de tour, « Jamais » aucune (RF-SESS-08).
- **CA-SESS-85** · [E15b](#e15b) · Étant donné une notification du bureau, quand elle s'affiche, alors elle porte l'icône de Bosco, son type et le projet en titre (« Question · reservations »), puis la session en gras, coupée à la fin d'un mot, et un extrait : les dernières phrases entières du message, sans mise en forme ; « Ouvrir » ouvre la session dans Bosco ; la suivante d'une même session la remplace ; une question ou une autorisation passe en priorité haute (RF-SESS-08).
- **CA-SESS-86** · [E15b](#e15b) · Étant donné l'onglet Bosco au premier plan sur le poste, quand une notification arrive, alors elle s'affiche en message bref dans Bosco au lieu de la notification du bureau, tant que ce réglage est activé (RF-SESS-08).
- **CA-SESS-150** · [E15b](#e15b) · Étant donné « Réglages » en bas de la barre latérale, quand la personne ouvre l'onglet « Notifications » ou clique sur « Réglages des notifications » du tiroir, alors le fil d'Ariane est « Réglages › Notifications », « Réglages » est actif dans la barre latérale et l'onglet est à côté de Sources, Téléphone, Abonnement Claude et Bac à sable (RF-SESS-15).
- **CA-SESS-151** · [E15b](#e15b) · Étant donné le téléphone, quand la personne ouvre les réglages des notifications depuis « Réglages », alors l'écran est en lecture seule avec la mention « Modifiable depuis le poste » (RF-SESS-08).
- **CA-SESS-87** · [E15a](#e15a) · Étant donné des notifications reçues, quand la personne ouvre la cloche, alors un tiroir les liste sur 7 jours, rangées par jour, les non lues comptées sur la cloche ; « À traiter » ne garde que ce qui attend encore une réponse, et « Tout marquer comme lu » vide le compteur sans rien effacer.
- **CA-SESS-88** · [E15a](#e15a) · Étant donné une autorisation en attente dans le tiroir, quand la personne clique sur « Autoriser » ou « Refuser », alors la réponse part comme depuis le bandeau T'attend et la notification dit « autorisé dans Bosco » ; un clic sur une notification ouvre sa session et la marque lue (RF-SESS-03).
- **CA-SESS-89** · [E15c](#e15c) · Étant donné un message bref, quand il s'affiche, alors il a la couleur de son sens, un titre et un extrait, une action au plus et une croix ; il se ferme seul après 5 s (8 s avec une action), reste ouvert au survol, et une question reste affichée jusqu'à ce qu'on l'ouvre ou la ferme ; trois messages au plus.
- **CA-SESS-90** · [E15a](#e15a) · Étant donné le téléphone, quand la personne touche la cloche de la barre du haut, alors l'écran des notifications s'ouvre, avec les mêmes filtres, et une autorisation s'y répond.

##### E16e · Accès complet sur le poste

- **CA-SESS-170** · [E16e](#e16e) · Étant donné une session qui démarre sur le poste en « Accès complet », y compris quand ce mode vient d'un réglage par défaut (profil, projet ou groupe), quand la personne clique sur « Démarrer », alors une confirmation s'ouvre à chaque session, jamais une fois pour toutes (RF-SESS-17, RF-SESS-16).
- **CA-SESS-171** · [E16e](#e16e) · Étant donné la confirmation, quand la personne clique sur « Utiliser un bac à sable », alors le formulaire devient celui d'[E16b](#e16b) en gardant le mode « Accès complet », sans autre confirmation (RF-SESS-17, RF-SESS-12).
- **CA-SESS-172** · [E16e](#e16e) · Étant donné la confirmation, quand la personne clique sur « Annuler », alors elle se ferme et le formulaire reprend le mode précédent (RF-SESS-17).
- **CA-SESS-173** · [E16e](#e16e) · Étant donné la confirmation, quand la personne clique sur « Donner l'accès complet », alors elle se ferme, la puce reste orange et « Démarrer » lance la session dont la barre d'outils montre la puce orange ; sur le téléphone, la confirmation est une feuille du bas où ce bouton est en tête, pleine largeur (RF-SESS-17, RF-SESS-07).
- **CA-SESS-174** · [E16e](#e16e) · Étant donné une session lancée en bac à sable en « Accès complet », quand la personne la démarre, alors aucune confirmation n'est demandée, le bac à sable étant isolé du poste (RF-SESS-17).

##### E16b, E2j · Sessions en bac à sable

- **CA-SESS-106** · [E16b](#e16b) · ~~Étant donné le formulaire d'une nouvelle session, quand la personne choisit « Bac à sable », alors le formulaire demande la branche de départ (la branche courante par défaut) et le nom de la branche de la session (proposé sous `bosco/s-`, refusé s'il existe déjà dans le projet), dit que les fichiers modifiés du poste ne sont pas copiés, passe le mode à « Accepter les modifications » et résume ce que voit l'agent ; « Bac à sable » est indisponible, avec sa raison, quand Docker ne répond pas (RF-SESS-12).~~ Retiré (17/11/2026, mode en bac à sable conditionné par les réglages, CA-SESS-161).
- **CA-SESS-107** · [E16b](#e16b) · Étant donné une session en bac à sable démarrée, quand l'agent travaille, alors il ne voit qu'une copie de chaque projet de la session sur la branche de la session et l'accès à l'abonnement choisi : ni les fichiers du poste ni les autres projets du poste, aucun dossier n'étant monté en dehors des copies de la session, aucun autre accès n'est transmis, et le conteneur a les plafonds et l'utilisateur sans droits d'une session en bac à sable (RF-SESS-12, RF-CONT-06).
- **CA-SESS-108** · [E2j](#e2j) · Étant donné une session en bac à sable, quand l'agent joint un domaine hors de la liste du projet, alors la connexion est refusée, l'agent reçoit une erreur, et le fil affiche « Sortie réseau refusée » avec le domaine, l'heure et la commande ; « Ajouter à la liste » propose les domaines du projet ou la liste générale, avec le domaine rempli, valable au tour suivant (RF-SESS-12).
- **CA-SESS-109** · [E2j](#e2j) · Étant donné une session en bac à sable entre deux tours, quand la personne envoie un message, alors le tour s'exécute dans le conteneur déjà démarré, sans le recréer, et un processus lancé en arrière-plan au tour précédent tourne encore (RF-SESS-12).
- **CA-SESS-110** · [E2j](#e2j) · Étant donné un bac à sable sans message depuis 30 min, quand le délai passe, alors le conteneur s'arrête ; au message suivant, il redémarre (« Démarrage du bac à sable »), puis le tour part avec la même conversation, la même copie du projet et ce que l'agent avait installé (RF-SESS-12).
- **CA-SESS-111** · [E2j](#e2j) · Étant donné une session en bac à sable terminée, ou dont le conteneur a disparu, quand la personne lui écrit, alors Bosco recrée le conteneur sur la copie gardée de la session, et la conversation reprend là où elle s'était arrêtée (RF-SESS-12).
- **CA-SESS-112** · [E2j](#e2j) · Étant donné une branche de session avec du travail, quand la personne clique sur « Récupérer la branche » entre deux tours, alors le travail en cours est enregistré dans la branche, la branche arrive dans le projet du poste, et la branche courante et les fichiers du poste ne changent pas ; une branche du poste qui a avancé de son côté n'est jamais écrasée : la récupération prend un autre nom et le dit (RF-SESS-12).
- **CA-SESS-113** · [E2j](#e2j) · Étant donné une session en bac à sable, quand la personne ouvre son détail, alors l'en-tête porte « Bac à sable », aucune commande de reprise dans un terminal n'est proposée, et la colonne de droite montre l'état du bac à sable, sa consommation, l'heure d'arrêt et les fichiers de la branche ; démarré, le bac à sable apparaît dans les conteneurs en cours (RF-SESS-12, RF-CONT-13).
- **CA-SESS-114** · [E2j](#e2j) · Étant donné une session en bac à sable, quand la personne choisit « Supprimer le bac à sable » et confirme, alors le conteneur et la copie du projet sont effacés, après un avertissement si la branche a du travail non récupéré ; la session reste lisible dans l'historique et ne se reprend plus (RF-SESS-12).
- **CA-SESS-115** · [E2j](#e2j) · Étant donné un bac à sable sans message depuis 7 jours, quand le délai passe, alors le conteneur et la copie du projet sont supprimés et la session reste lisible dans l'historique ; si la branche a du travail non récupéré, une notification l'annonce la veille, avec « Récupérer la branche » (RF-SESS-12).
- **CA-SESS-130** · [E16b](#e16b) · Étant donné « Bac à sable » choisi, quand la personne regarde le champ « Projets », alors il est le même qu'en [E16a](#e16a), sans avertissement de session ouverte dans le même dossier puisque le bac à sable travaille sur sa propre copie (RF-SESS-12).
- **CA-SESS-131** · [E16b](#e16b) · Étant donné un projet de la session qui n'est pas un dépôt git, quand la personne regarde le choix « Bac à sable », alors il est grisé avec sa raison (« notes-clubs n'est pas un dépôt git ») et la session tourne sur le poste (RF-SESS-14).
- **CA-SESS-161** · [E16b](#e16b) · Étant donné « Bac à sable » choisi, quand ni le profil, ni le groupe, ni le projet ne règlent les autorisations, alors le mode passe à « Accepter les modifications » : la puce affiche « Défaut : Accepter les modifications », et le menu dit « défaut en bac à sable » sous cette option (RF-SESS-12, RF-SESS-16).
- **CA-SESS-162** · [E16b](#e16b) · Étant donné « Bac à sable » choisi et un niveau (profil, groupe ou projet) qui règle les autorisations, quand la personne regarde la puce, alors ce mode l'emporte, y compris « Approuver pour moi » ou « Accès complet », sans confirmation puisque le bac à sable est isolé du poste, et les cinq modes restent possibles (RF-SESS-12, RF-SESS-17).
- **CA-SESS-185** · [E16b](#e16b) · Étant donné « Bac à sable » choisi, quand la personne démarre la session avec un nom de branche hors du préfixe `bosco/s-`, alors le démarrage est refusé et le formulaire le dit (RF-SESS-12).

##### E23 · Usage

- **CA-SESS-176** · [E23a](#e23a) · Étant donné la page Usage, quand la personne l'ouvre, alors une seule ligne de filtres (période : 7 j, 30 j par défaut, 90 j, depuis le début ; profil ; projet ou groupe ; modèle) vaut pour toute la page sauf le quota, les choix sont gardés d'une visite à l'autre, et le sous-titre dit depuis quand les données remontent (RF-SESS-18).
- **CA-SESS-177** · [E23a](#e23a) · Étant donné cinq tuiles d'activité, quand la personne les lit, alors elles donnent les sessions pilotées lancées, le temps de travail des agents, les bacs à sable créés, les branches récupérées et les PR créées, repérées dans le fil des sessions : une PR créée hors d'une session n'est pas comptée (RF-SESS-18).
- **CA-SESS-178** · [E23a](#e23a) · Étant donné les tokens et le coût, quand la personne lit la réutilisation du cache, alors elle est la lecture du cache divisée par l'entrée plus la lecture du cache, « tours sans lecture du cache » compte les tours qui n'ont rien relu, et le coût est estimé au tarif public de l'API, un modèle sans tarif connu étant exclu du total et signalé sous le chiffre (RF-SESS-05, RF-SESS-18).
- **CA-SESS-179** · [E23a](#e23a) · Étant donné le graphique par jour, quand la personne le lit puis survole un jour, alors un seul axe gradué en millions de tokens empile les quatre séries (lecture du cache en bas, entrée en haut) avec la légende toujours affichée, les autres barres s'estompent et une info-bulle détaille les quatre séries, le total et le coût estimé ; « Coût estimé » remplace les tokens sur le même axe, et « Voir en tableau » donne les mêmes données, une ligne par jour.
- **CA-SESS-180** · [E23a](#e23a) · Étant donné un filtre de profil, de projet ou de groupe posé, quand la personne regarde le quota, alors il garde une ligne par abonnement avec la part utilisée de la fenêtre de 5 h et de la semaine et l'heure de remise à zéro ; la jauge passe en orange au-delà du seuil d'attente, avec l'icône « main » et la conséquence, et « Seuils » ouvre le réglage ([E11c](#e11c)) (RF-SESS-13, RF-SESS-18).
- **CA-SESS-181** · [E23a](#e23a) · Étant donné la répartition par projet, par modèle et par profil, quand la personne la lit, alors les plus gros viennent d'abord, les petits sont regroupés en « autres », la barre est la part du total, un modèle sans tarif connu s'affiche « non chiffré », et un clic sur un projet filtre toute la page sur lui (RF-SESS-18).
- **CA-SESS-188** · [E23a](#e23a) · Étant donné une session dont des sous-agents ont travaillé (outil Agent de Claude Code), quand la personne lit la page Usage ou le détail de la session ([E2a](#e2a)), alors leurs tokens et leur coût, chacun au tarif de son modèle, comptent dans ceux de la session, « dont … de sous-agents » se lit sous le coût, « Sessions et sous-agents » les sépare dans la répartition, et le modèle, les tours et l'état de la session ne changent pas (RF-SESS-05, RF-SESS-18).
- **CA-SESS-189** · [E23a](#e23a) · Étant donné plus de dix projets dans la période, quand la personne lit « Par projet », alors tous les projets y sont, les plus gros d'abord, sans ligne « autres » : les dix premiers d'emblée, les suivants sous « Afficher les N autres », et un clic sur un projet filtre toute la page (RF-SESS-18).
- **CA-SESS-190** · [E23a](#e23a) · Étant donné des sessions hors de tout projet, quand la personne lit « Par projet », alors chacune compte pour son dossier, écrit depuis ~ avec « hors projet » (sa racine git, celle d'origine pour un worktree, sinon son dossier de travail ; tout dossier temporaire ou de Bosco compte pour un), sous-agents compris, et ces lignes ne filtrent pas la page (RF-SESS-18).
- **CA-SESS-182** · [E23b](#e23b) · Étant donné le menu ⋯ d'un groupe ou d'un projet, quand la personne choisit « Usage », alors la page s'ouvre déjà filtrée, la puce « Groupe : Club des Trois Lacs » se lit dans la ligne de filtres, et les chiffres comme la répartition par projet ne portent que sur les projets du groupe (RF-SESS-18).
- **CA-SESS-183** · [E23b](#e23b) · Étant donné la page filtrée sur un groupe, quand la personne clique sur la croix de la puce, alors le filtre de groupe est retiré, et « Réinitialiser » remet tous les filtres à leur valeur par défaut (30 j, tous) ; le quota, lui, reste celui de l'abonnement entier, quel que soit le groupe (RF-SESS-18).
- **CA-SESS-184** · [E23b](#e23b) · Étant donné une session qui touche plusieurs projets du groupe, quand la personne lit la répartition et les totaux, alors elle compte pour chacun de ces projets dans la répartition mais une seule fois dans les totaux du groupe : la somme des projets peut dépasser le total (RF-SESS-14, RF-SESS-18).
- **CA-SESS-191** · [E2e](#e2e) · Étant donné un tour piloté qui attend une autorisation en Demander ou Accepter les modifications, quand la personne passe à Accès complet (confirmé sur le poste), alors la demande en attente est autorisée sans clic et les suivantes du même tour ne sont plus demandées (RF-SESS-17).
- **CA-SESS-192** · [E2j](#e2j) · Étant donné un projet dont le fichier Compose décrit une base sur une image toute faite et une API construite depuis le dépôt, quand une session démarre en bac à sable, alors seule la base démarre, sur le réseau privé du bac à sable, sans port publié sur le poste et avec un volume propre à la session ; la carte « Bac à sable » la montre avec son image et son état, et elle est effacée avec le bac à sable (RF-SESS-12).
- **CA-SESS-193** · [E2j](#e2j) · Étant donné une session en bac à sable, quand son tour démarre, alors son contexte de lancement dit à l'agent qu'il n'a pas Docker, qu'Internet passe par le proxy, et quels services de données il joint par leur nom (RF-SESS-12).
- **CA-SESS-194** · [E2a](#e2a) · Étant donné une demande écrite avec du code en ligne (`make test`), une liste ou plusieurs lignes, quand le fil l'affiche, alors la bulle la met en forme comme les réponses de l'agent, chaque retour à la ligne gardé (RF-SESS-04).
- **CA-SESS-195** · [E16a](#e16a) · Étant donné un projet git sur main avec un worktree sur feat/tarifs et une branche develop, quand la personne ouvre « Nouvelle session », alors « Branche ou worktree » vaut « main » avec le badge « active » et propose « feat/tarifs » sous « Worktrees », avec son dossier, et « develop » sous « Branches », le groupe disant le type, et une recherche (« tarifs ») ne garde que les branches et les worktrees qui la contiennent ; un projet sans git n'a pas de choix (RF-SESS-19).
- **CA-SESS-196** · [E16a](#e16a) · Étant donné une session sur le poste, quand la personne choisit un worktree, alors la session tourne dans le dossier du worktree ; quand elle choisit une branche ouverte nulle part, alors Bosco crée son worktree dans `.claude/worktrees` du projet, exclu du statut de git, et la session y tourne ; dans les deux cas, le dossier du projet garde sa branche, et une branche que le dépôt ne connaît pas est refusée (RF-SESS-19).
- **CA-SESS-197** · [E16b](#e16b) · Étant donné une session en bac à sable, quand la personne choisit un worktree dans « Partir de », alors la copie part de la branche du worktree (de son commit s'il est détaché) et l'aide le dit ; sans choix, de la branche de départ réglée pour le projet, sinon de la branche active (RF-SESS-19, RF-SESS-12).
- **CA-SESS-198** · [E16a](#e16a) · Étant donné une nouvelle session dont la personne n'a choisi ni les autorisations, ni le modèle, ni l'effort, quand elle ouvre leur menu, alors la première option, « Défaut : Demander », « Défaut : Sonnet 5.5 » ou « Défaut : élevé », est cochée, avec dessous le niveau de Bosco qui la règle (« défaut du groupe », « défaut du projet api-tarifs », « défaut en bac à sable ») et sans origine pour une valeur lue dans le profil Claude Code, rien ne s'écrivant à côté des puces ; choisir une autre valeur en fait le choix de la session, et revenir à « Défaut » rend la valeur par défaut (RF-SESS-16).

##### E2 · Détail d'une session (mis de côté avec les tâches)

- **CA-SESS-38** · [E2c](#e2c) · Étant donné une session sans terminal qui se termine, quand elle passe À relire, alors son compte rendu, les fichiers modifiés et un diff apparaissent, avec lignes ajoutées en vert, retirées en rouge et numéro de ligne.
- **CA-SESS-39** · [E2c](#e2c) · Étant donné une session À relire liée à une tâche, quand la personne clique sur « Ouvrir la revue », alors la revue de la tâche T-12 ([E7a](#e7a)) s'ouvre et « Marquer comme relue » n'est pas proposé.
- **CA-SESS-40** · [E2c](#e2c) · Étant donné une session À relire sans tâche, quand la personne clique sur « Marquer comme relue », alors la session passe Terminée, quitte la vue d'ensemble et reste consultable dans l'historique ([E3a](#e3a)).
- **CA-SESS-41** · [E2c](#e2c) · Étant donné l'onglet Usage, quand la personne le consulte, alors il montre les tokens par type (entrée, sortie, cache lu, cache écrit), le coût estimé au tarif public et la durée (RF-SESS-05).
- **CA-SESS-42** · [E2c](#e2c) · Étant donné une session interactive close, quand la personne clique sur « Copier la reprise », alors la commande est claude --resume avec l'identifiant complet, précédée du dossier de configuration pour le profil perso, et pour une session du worker c'est bosco resume ; sur téléphone, la copie n'existe pas (RF-SESS-09).
- **CA-SESS-43** · [E2d](#e2d) · Étant donné une session du worker en échec, quand la personne ouvre son détail, alors un bandeau en tête donne la raison de l'arrêt (quota de l’abonnement atteint, nombre de tours atteint, limite de l'abonnement Claude atteinte, erreur de l'agent, interruption par toi, session coupée) et le fil reste entier jusqu'à la ligne d'arrêt.
- **CA-SESS-44** · [E2d](#e2d) · Étant donné un refus de sortie réseau pendant la session, quand la personne lit le fil, alors il est signalé à l'heure où il s'est produit avec un lien vers la liste des domaines autorisés ([E11b](#e11b)).
- **CA-SESS-45** · [E2d](#e2d) · Étant donné une session du worker en échec, quand la personne clique sur « Voir la tâche », alors la tâche T-9 ([E13b](#e13b)) s'ouvre ; une session interactive en échec n'a pas ce bouton et n'a que « Copier la reprise ».
- **CA-SESS-46** · [E2d](#e2d) · Étant donné une session en échec que Claude Code n'a pas encore effacée, quand la personne clique sur « Copier la reprise », alors la commande de reprise est copiée ; une session effacée par Claude Code ne se reprend plus (RF-SESS-09, RF-SESS-10).

### <a id="32-taches"></a>3.2 Tâches

#### Règles fonctionnelles de la fonctionnalité

- **RF-TACH-01** · **1. Une tâche a un dépôt, une consigne et un mode** : Worker (sans terminal, dans une copie jetable du dépôt, sur une branche dédiée rapatriée dans le dépôt à la fin) ou Ma session (elle attend qu'une session Claude Code interactive la prenne, dans le dépôt, sous tes yeux). Un lien de contexte (ticket, PR, décision) est facultatif.
- **RF-TACH-02** · **2. Une tâche a un seul état** : En file, Bloquée (attend ses préalables), En attente d'une session (mode Ma session), En cours, À relire, Validée, Rejetée, En échec, Annulée.
- **RF-TACH-03** · **3. Une tâche peut attendre d'autres tâches**, de n'importe quel dépôt : elle part quand **toutes** ses préalables sont validées. Une préalable en échec, rejetée ou annulée fait échouer celles qui l'attendent, en cascade. On ne peut pas attendre une tâche déjà en échec.
- **RF-TACH-04** · **4. Même dépôt : la suite part du travail précédent**. Si une seule préalable du même dépôt n'est pas encore fusionnée, la tâche part de sa branche ; s'il y en a plusieurs, elle attend leur fusion. Dans un autre dépôt, seul l'ordre compte.
- **RF-TACH-05** · **5. Les garde-fous se resserrent de haut en bas, et le quota de l'abonnement protège tes sessions** : réglages généraux, puis dépôt, puis tâche. Une tâche peut restreindre les outils de son dépôt, jamais les dépasser ; le nombre de tours est un plafond de sécurité, 200 par défaut, réglé dans les droits (général, puis dépôt). Le dépôt fixe aussi combien d'agents travaillent en même temps. Le worker ne lance une tâche que s'il lui reste une place, assez de mémoire, et si l'abonnement Claude de la tâche reste sous ses seuils d'attente : 50 % de la fenêtre de 5 h et 70 % de la semaine par défaut. Au-delà des seuils d'arrêt (80 % et 90 % par défaut), l'agent en cours s'arrête et la tâche passe en échec, relançable. Les seuils se règlent une fois, dans l'isolation du worker, et valent pour toutes les tâches. Il n'y a plus de budget en dollars : le coût reste affiché, comme une estimation. Ces garde-fous ne valent que pour le worker : en mode Ma session, ce sont les réglages de la session qui s'appliquent.
- **RF-TACH-06** · **6. Rien n'est fusionné sans toi** : valider une tâche débloque les suivantes, mais Bosco ne fusionne jamais. Selon le réglage du dépôt, la validation peut aussi **pousser la branche et ouvrir une PR en brouillon** : Jamais (par défaut), Demander à chaque fois ou Toujours. Seule la branche de la tâche est poussée, jamais la branche principale, avec git et GitHub CLI du poste : l'ouverture de PR est réservée aux dépôts GitHub.
- **RF-TACH-07** · **7. Une tâche peut être annulée à tout moment** : le worker arrête l'agent en quelques secondes ; une session interactive est prévenue qu'elle doit s'arrêter.
- **RF-TACH-08** · **8. Une tâche se modifie tant qu'elle n'a pas démarré, et se relance après un échec** : la relance repart de sa branche ou de zéro, avec un budget revu si besoin. Annuler une tâche fait échouer celles qui l'attendent, après confirmation.
- **RF-TACH-09** · **9. Un ticket GitHub peut tenir lieu de consigne** : une tâche liée à un ticket GitHub n'a pas besoin de consigne écrite. Bosco lit le ticket au lancement et le transmet à l'agent comme consigne ; la copie transmise est gardée dans le journal de la tâche, même si le ticket change ensuite. Sans ticket, la consigne reste obligatoire.
- **RF-TACH-10** · **10. Une tâche se lit comme une session** : une tâche est une session de Claude Code avec une consigne, un contexte, des garde-fous et une revue. Son écran est celui d'une session : la consigne transmise ouvre le fil, puis tout ce que fait l'agent jusqu'à son compte rendu ; la tâche (préalables, garde-fous, consommation, ressources, suites, journal) est à droite ([E13](#e13a), [E7](#e7a)). Pendant le travail, l'agent du worker travaille seul : on peut annuler la tâche, pas lui écrire. Une fois la tâche à relire, on peut lui écrire : le message relance un tour dans la même conversation, sur la même branche, dans le budget et les tours qui restent ; « Rejeter » abandonne la tâche. Une tâche en mode Ma session montre le fil de la session qui l'a prise. La session d'une tâche, ouverte depuis la vue d'ensemble ou l'historique, mène à l'écran de la tâche.

#### <a id="e5"></a>E5 · File de tâches

[specs](https://specs.bosco.suitebase.dev/ui/taches/e5.html) · `taches/e5.html` · implémentation : **Écart (Mis de côté le 17/11/2026 avec les tâches (DT-40) : retiré dans fpasquet/bosco#47, retour préparé dans fpasquet/bosco#48.)**

##### <a id="e5a"></a>E5a · File de tâches : vide

Premier usage, aucune tâche préparée. L'écran explique en une phrase à quoi servent les tâches et présente les deux façons de les confier à Claude Code, avant de proposer d'en créer une.

- **Depuis** l'entrée « Tâches » de la navigation, tant qu'aucune tâche n'existe
- **Ensuite** [E6a](#e6a) avec « Nouvelle tâche » · [E5b](#e5b) une fois la tâche créée

Règles de l'écran :

1. Deux modes pour confier une tâche (règle 1). Worker : un agent sans terminal travaille dans une copie jetable du dépôt, puis tu relis sa branche. Ma session : la tâche attend qu'une session Claude Code interactive la prenne, sous tes yeux.
2. Le mode Worker est grisé tant que Docker ou l'accès à l'abonnement Claude manque (règle 12 de la fonctionnalité « Projets, groupes et contexte »). La carte renvoie alors vers l'isolation du worker pour le régler ([E11b](#e11b)).
3. Une session Claude Code peut aussi créer une tâche. Elle apparaît dans la file avec la mention « créée par une session » et passe par les mêmes droits que les autres.
4. Tant qu'un dépôt n'a pas ses propres droits, les réglages généraux s'appliquent aux tâches qu'on y crée. Ce lien ouvre les droits des agents ([E8a](#e8a)).

**Mobile** : même état vide, les deux cartes sont empilées. Le bouton flottant « + » crée une tâche ([E6a](#e6a)).

##### <a id="e5b"></a>E5b · File de tâches : avec dépendances

Tout le travail préparé pour Claude Code, du plus urgent au plus lointain : d'abord ce qui attend ta relecture, puis ce qui attend une session, puis ce qui est bloqué. L'enchaînement à droite montre pourquoi une tâche ne part pas encore.

- **Depuis** l'entrée « Tâches » de la navigation · [E5a](#e5a) après la première tâche
- **Ensuite** [E6a](#e6a) avec « Nouvelle tâche » · [E13a](#e13a) en ouvrant une ligne · [E7a](#e7a) avec « Relire » · [E5c](#e5c) si le worker est indisponible

Règles de l'écran :

1. Le worker fait travailler au plus 4 agents à la fois, tous dépôts confondus, et chaque dépôt peut fixer sa propre limite (1 pour api-tarifs, voir [E8a](#e8a)). Il lui faut aussi assez de mémoire libre et un quota d'abonnement sous les seuils d'attente ([E11a](#e11a)) : l'indicateur rappelle l'usage de l'abonnement par défaut (ici pro : fenêtre de 5 h et semaine). Une tâche prête mais sans place, sans mémoire suffisante ou dont l'abonnement a dépassé le seuil (T-17 : « Quota de l'abonnement : 5 h à 52 % ») reste « En file », avec la raison, et part dès que c'est possible, à la remise à zéro de la fenêtre ou quand l'usage baisse (règle 5). Quand un agent travaille, l'indicateur ouvre le panneau des conteneurs ([E19a](#e19a)).
2. « Attend » liste les tâches préalables avec leur état. Une tâche part quand toutes sont validées (règle 3). Si une préalable échoue, est rejetée ou est annulée, la tâche passe « En échec » avec le motif « Préalable T-… en échec », et celles qui l'attendent aussi.
3. L'enchaînement dessine les tâches actives liées entre elles : une flèche va d'une préalable à la tâche qui l'attend, et les tâches se rangent seules de haut en bas, sans se chevaucher. Au survol d'une ligne de la liste, sa chaîne se met en évidence : ses tâches sont entourées, ses flèches colorées, et les autres tâches et flèches s'estompent ; un clic sur une tâche du dessin ouvre son détail ([E13a](#e13a)). « même branche » sur une flèche : T-13 est dans le même dépôt que T-12 et partira de sa branche tant que celle-ci n'est pas fusionnée (règle 4). T-15 est dans un autre dépôt : seul l'ordre compte.
4. Une tâche « Ma session » attend qu'une session Claude Code la prenne : on demande dans la session « prends la prochaine tâche Bosco », dans le bon dépôt. La session reçoit la consigne et le contexte, signale ses étapes (visibles en direct ici), puis clôt la tâche, qui passe « À relire ». Deux sessions ne prennent jamais la même tâche.
5. Coût estimé de la tâche, sans plafond (la limite est le quota de l'abonnement). Toute ligne ouvre le détail de la tâche ([E13a](#e13a)) ; « Relire » ouvre directement sa revue ([E7a](#e7a)). La même tâche apparaît dans la vue d'ensemble comme une session du profil worker « À relire » ([E2c](#e2c)). Tri de la liste : à relire, en attente d'une session, en cours, en file, bloquées ; puis la plus ancienne en premier.
6. Le dessin se déplace en le faisant glisser et se zoome à la molette ou avec + et − ; « Recentrer » remet les tâches en vue, comme à l'ouverture de la page. Le cadre prend la hauteur de l'enchaînement, et le dessin ne se réduit jamais au point de rendre les tâches illisibles : un enchaînement trop large pour le cadre se parcourt en le déplaçant. Les tâches ne se déplacent pas à la main : leur place suit l'enchaînement.

**Mobile** : la liste devient des cartes dans le même ordre ; l'enchaînement est remplacé par les puces « Attend » sur chaque carte. Le bouton flottant crée une tâche ([E6a](#e6a)). Une tâche « Ma session » ne peut pas être prise depuis le téléphone, d'où la mention « À prendre depuis Claude Code sur le poste ».

##### <a id="e5c"></a>E5c · File de tâches : worker indisponible

Docker ne répond plus : le worker ne peut pas lancer d'agent. L'écran le dit clairement, rassure sur ce qui n'est pas perdu et laisse utilisable tout ce qui ne dépend pas du worker.

- **Depuis** [E5b](#e5b) quand Docker s'arrête de répondre
- **Ensuite** [E5b](#e5b) dès que Docker répond de nouveau · [E13b](#e13b) pour une tâche en échec

Règles de l'écran :

1. Aucune tâche n'échoue parce que Docker est indisponible : les tâches du worker restent en file ou bloquées, avec la raison « Worker indisponible », et rien n'est perdu. L'indicateur du haut passe en rouge. Le même état s'applique si l'accès à l'abonnement Claude manque (règle 12 de la fonctionnalité « Projets, groupes et contexte ») : les tâches du worker attendent, avec la même raison.
2. Bosco revérifie seul : dès que Docker répond, le bandeau disparaît et les tâches prêtes partent selon la place et la mémoire (règle 5). « Réessayer » force la vérification tout de suite.
3. Les tâches « Ma session » ne dépendent pas de Docker : elles se prennent depuis Claude Code comme d'habitude (T-14). « Relire » et « Valider » restent possibles aussi.
4. Une tâche en cours au moment de la coupure passe « En échec » (motif « Docker ne répond pas »). Elle apparaît dans l'onglet Échecs et se relance depuis son détail ([E13b](#e13b)), une fois Docker revenu.

**Mobile** : le même bandeau en tête de liste, avec « Réessayer » en 44 px, puis les cartes dans le même ordre. L'enchaînement n'existe pas sur mobile. Pas de pastille 4 : l'onglet Échecs n'est pas montré sur cette capture.

#### <a id="e6"></a>E6 · Nouvelle tâche

[specs](https://specs.bosco.suitebase.dev/ui/taches/e6.html) · `taches/e6.html` · implémentation : **Écart (Mis de côté le 17/11/2026 avec les tâches (DT-40) : retiré dans fpasquet/bosco#47, retour préparé dans fpasquet/bosco#48. Écart à reprendre au retour : modèle et effort ne se choisissent pas encore.)**

##### <a id="e6a"></a>E6a · Nouvelle tâche : formulaire

Le formulaire pour préparer du travail à Claude Code : où, quoi, comment, après quoi, et dans quelles limites. Le récapitulatif de droite annonce quand la tâche partira et où en est le quota de l'abonnement, avant de la créer. Les valeurs montrent la tâche T-16.

- **Depuis** [E5b](#e5b) ou [E5a](#e5a) avec « Nouvelle tâche »
- **Ensuite** [E5b](#e5b) avec « Créer la tâche » · [E6b](#e6b) si le formulaire contient des erreurs

Règles de l'écran :

1. Les dépôts proposés sont ceux des sources surveillées. Le dossier de travail est facultatif : par défaut, la racine du dépôt.
2. Un mode par tâche (règle 1). Worker : sans terminal, dans une copie jetable du dépôt. Ma session : la tâche attend qu'une session Claude Code la prenne dans le dépôt.
3. Une tâche part quand toutes ses préalables sont validées, de n'importe quel dépôt (règle 3). Si une préalable du même dépôt n'est pas encore fusionnée, la tâche part de sa branche et le champ « Branche de départ » est grisé ; sinon elle part de la branche principale du dépôt (règle 4).
4. Il n'y a plus de budget ni de nombre de tours à saisir : la tâche est limitée par le quota de l'abonnement (seuils réglés une fois dans [E11a](#e11a), état rappelé dans le récapitulatif) et par le plafond de 200 tours des droits du dépôt (règle 5). Les garde-fous sont plafonnés par les droits du dépôt : une tâche peut les resserrer, jamais les dépasser. Modèle et effort sont hérités tant qu'on n'en choisit pas d'autres ; les outils sont ceux du dépôt, qu'on peut restreindre. Voir les droits dans [E8a](#e8a). Si le mode « Ma session » est choisi, le bloc Garde-fous disparaît, remplacé par « Les réglages de ta session s'appliquent. »
5. Le contexte (ticket, PR, décision) est facultatif : il est transmis à l'agent avec la consigne. Quand un ticket GitHub est lié, la consigne devient facultative : Bosco transmet à l'agent le contenu du ticket comme consigne, et en garde une copie dans le journal de la tâche ; une consigne écrite le complète (dossier, contraintes, ce qui n'est pas à faire) (règle 9).
6. La tâche part dès que ses conditions sont remplies : préalables validées, puis une place dans le worker (plafond d'agents du worker et du dépôt, mémoire au-delà de la marge gardée libre, [E11a](#e11a)). La ligne dit ce qui la retiendra, avec la place disponible maintenant : « 2 / 4 agents » ou « api-tarifs : 1 agent sur 1, attend une place ». Elle n'apparaît que pour le worker. Pas de programmation à une heure donnée : elle est écartée de cette version.

**Mobile** : le formulaire tient en une colonne dans un écran poussé. Le mode devient un sélecteur à deux segments ; le dossier (racine du dépôt) n'est pas affiché et la branche de départ est rappelée sous les préalables ; les garde-fous sont repliés derrière un résumé « Sonnet 5.5 · effort moyen · outils du dépôt ». Le bouton « Créer la tâche » est collé en bas, à 44 px de haut.

##### <a id="e6b"></a>E6b · Nouvelle tâche : erreurs

Le même formulaire après un clic sur « Créer la tâche » avec deux erreurs : un outil que le dépôt n'autorise pas et une préalable déjà en échec. Il n'y a plus d'erreur de budget ni de tours : ces limites ne se saisissent plus. Chaque message dit quoi corriger et comment. Les valeurs sont celles de T-16, modifiées pour l'exemple.

- **Depuis** [E6a](#e6a) avec « Créer la tâche »
- **Ensuite** [E8a](#e8a) avec le lien vers les droits du dépôt · [E5b](#e5b) une fois les erreurs corrigées

Règles de l'écran :

1. Le bandeau récapitule les erreurs, chaque point renvoie à son champ. Le focus se place sur le premier champ en erreur. « Créer la tâche » reste actif : il relance la vérification.
2. Un outil hors des droits du dépôt est refusé (règle 5) : le message cite ce que le dépôt autorise.
3. On ne peut pas attendre une tâche déjà en échec (règle 3). Il faut la relancer ou retirer la préalable.
4. La vérification est refaite au lancement : si les droits du dépôt se sont resserrés depuis la création, le surplus est écarté et noté dans le journal de la tâche.

**Mobile** : le bandeau est en haut, chaque message sous son champ, le bouton « Créer la tâche » collé en bas. Le formulaire est défilé jusqu'aux erreurs, les garde-fous sont dépliés et le bandeau reste en haut.

#### <a id="e7"></a>E7 · Revue d'une tâche

[specs](https://specs.bosco.suitebase.dev/ui/taches/e7.html) · `taches/e7.html` · implémentation : **Écart (Mis de côté le 17/11/2026 avec les tâches (DT-40) : retiré dans fpasquet/bosco#47, retour préparé dans fpasquet/bosco#48. Écarts à reprendre au retour : « Voir le texte transmis » déplie le texte dans le fil au lieu d'ouvrir E9f ; pas de puces de contexte sur la consigne ; sur le téléphone, la revue se lit en une colonne, sans onglets ; le lien de la PR ne rejoint pas encore la session.)**

##### <a id="e7a"></a>E7a · Revue d'une tâche : à relire

Une tâche se lit comme une session : la consigne transmise ouvre le fil, puis tout ce que l'agent a fait, jusqu'à son compte rendu. C'est le même écran que le détail d'une tâche ([E13](#e13a)), dans l'état « À relire » : on juge le travail dans le fil ou dans l'onglet Modifications, on demande une correction à l'agent, ou on valide. À droite : ce que la tâche a consommé, ce que la validation débloque et ce qu'elle poussera.

- **Depuis** [E5b](#e5b) avec « Relire » · [E13d](#e13d) quand l'agent a fini · [E2c](#e2c)
- **Ensuite** [E7b](#e7b) avec « Rejeter » · [E7c](#e7c) après « Valider » (dépôt réglé sur « Demander à chaque fois »), sinon [E5b](#e5b) · [E13d](#e13d) en demandant une correction

Règles de l'écran :

1. Le fil est celui de la session de l'agent, complet, comme dans le détail d'une session ([E2](#e2a)) : la consigne transmise en tête, avec son contexte (décisions, socles, droits du dépôt, ticket), puis chaque lecture, modification, commande et sortie réseau refusée, jusqu'au compte rendu de l'agent, encadré, dont le point « À vérifier » est en gras. « Voir le texte transmis » ouvre l'aperçu exact ([E9f](#e9f)). Le résultat des tests est celui que l'agent déclare : Bosco ne relance pas les tests.
2. L'onglet Modifications montre les fichiers et le diff calculé depuis le point de départ de la branche : lignes ajoutées en vert, retirées en rouge. Chaque modification du fil s'y ouvre aussi d'un clic.
3. La consommation montre le coût estimé (une estimation au tarif public, sans plafond), les tours rapportés au plafond de sécurité et la part utilisée de la fenêtre de 5 h de l'abonnement, qui limite les tâches (règle 5). « Droits appliqués » ouvre les droits effectifs du dépôt ([E8a](#e8a)).
4. Valider débloque les tâches suivantes (règle 3) : T-13 part tout de suite, sur la branche de T-12 (règle 4) ; T-15 attend encore T-14. Une fois la tâche validée, sa session passe « Terminée ».
5. Bosco ne fusionne jamais (règle 6). Selon le réglage du dépôt ([E8a](#e8a)), la validation peut pousser la branche et ouvrir une PR en brouillon : ici « Demander à chaque fois », donc « Valider » ouvre la confirmation [E7c](#e7c). La commande de fusion reste à copier pour fusionner soi-même.
6. « Rejeter » abandonne la tâche, avec un motif ([E7b](#e7b)). Pour faire reprendre le travail, on écrit plutôt à l'agent (7). « Liens » ouvre les liens de la tâche ([E10b](#e10b)) ; sur mobile, depuis le menu de l'en-tête.
7. Une tâche à relire accepte un message, comme une session (règle 10) : il relance un tour dans la même conversation, sur la même branche, dans les tours qui restent. La tâche repasse « En cours » ([E13d](#e13d)), puis revient « À relire » ; le journal garde la demande. Si les 200 tours sont épuisés ou si le quota de l'abonnement a atteint son seuil d'arrêt, la zone le dit : la relance attend alors que le quota repasse sous le seuil d'attente. Pendant le travail, on ne peut pas écrire à l'agent : il travaille seul.

**Mobile** : écran poussé avec trois onglets (Fil, Modifications, Tâche). Le fil se lit comme celui d'une session, avec la zone de message en bas ; l'onglet Tâche réunit consommation, suites, PR et journal. « Rejeter » et « Valider » restent dans la barre du bas, sous le pouce.

##### <a id="e7b"></a>E7b · Revue d'une tâche : rejet avec motif

Rejeter abandonne la tâche : une fenêtre au-dessus de la revue demande pourquoi, et dit ce que cela provoque sur les suivantes. Pour faire reprendre le travail, on écrit plutôt à l'agent depuis la revue ([E7a](#e7a)) : la fenêtre le rappelle.

- **Depuis** [E7a](#e7a) avec « Rejeter »
- **Ensuite** [E5b](#e5b) avec « Rejeter » · [E7a](#e7a) avec « Écrire à l'agent » · [E7a](#e7a) avec « Annuler »

Règles de l'écran :

1. Le motif est obligatoire : sans lui, le bouton reste inactif. Il est gardé dans le journal de la tâche et à la fin de son fil.
2. Rejeter n'est plus le moyen de faire reprendre une tâche : on écrit à l'agent depuis la revue ([E7a](#e7a), règle 10), et il reprend sur la même branche, dans la même conversation. « Écrire à l'agent » ferme la fenêtre et place le curseur dans la zone de message.
3. La tâche passe « Rejetée » et celles qui l'attendent échouent en cascade (règle 3) : l'encadré les nomme avant le clic.
4. « Rejeter T-12 » est une action destructrice, en rouge. La tâche sort de la liste des tâches actives et rejoint l'onglet Terminées ; sa branche reste dans le dépôt, à supprimer soi-même.

**Mobile** : la fenêtre devient une feuille qui monte du bas, au-dessus de la revue ; les boutons font 44 px de haut et sont empilés, « Rejeter T-12 » en premier.

##### <a id="e7c"></a>E7c · Revue d'une tâche : valider et ouvrir une PR brouillon

Le dépôt api-tarifs est réglé sur « Demander à chaque fois » : avant de valider, Bosco montre exactement ce qu'il va pousser et la PR qu'il va ouvrir, en brouillon. On peut aussi valider sans rien pousser.

- **Depuis** [E7a](#e7a) avec « Valider »
- **Ensuite** [E5b](#e5b) une fois validée, avec ou sans PR · [E7a](#e7a) avec « Annuler »

Règles de l'écran :

1. Cette question n'apparaît que si le dépôt est réglé sur « Demander à chaque fois » ([E8a](#e8a), règle 6). Réglé sur « Jamais » (par défaut), « Valider » valide sans question et sans rien pousser. Réglé sur « Toujours », « Valider » pousse et ouvre la PR directement, puis un message bref donne le lien.
2. Seule la branche de la tâche est poussée, jamais la branche principale, et la PR est toujours ouverte en brouillon vers la branche de départ de la tâche (ici develop).
3. Titre et description sont préremplis avec le titre de la tâche et le compte rendu de l'agent ; on peut les modifier avant d'envoyer. Sur mobile, seul le titre se modifie.
4. Bosco pousse avec git et GitHub CLI de ce poste : aucun jeton n'est demandé ni conservé. Si GitHub CLI n'est pas connecté ou si le dépôt n'est pas sur GitHub, seule « Valider sans pousser » reste proposée. Si l'envoi échoue (droits, branche déjà existante, réseau), la tâche reste validée, un message explique la cause et propose « Réessayer ».
5. Après l'envoi, le lien de la PR s'ajoute à la tâche (revue, file, historique) et à la session correspondante. « Valider sans pousser » valide seulement : la branche reste locale, la commande de fusion est toujours disponible dans la revue.

**Mobile** : feuille en bas de l'écran, les trois actions empilées en 44 px. Pas de pastille 2 ni 4 sur mobile : la branche et la destination sont résumées sur une ligne, et la règle d'accès est la même.

#### <a id="e8"></a>E8 · Droits des agents

[specs](https://specs.bosco.suitebase.dev/ui/taches/e8.html) · `taches/e8.html` · implémentation : **Écart (Mis de côté le 17/11/2026 avec les tâches (DT-40) : retiré dans fpasquet/bosco#47, retour préparé dans fpasquet/bosco#48. Écart à reprendre au retour : l'effort n'est pas réglable.)**

##### <a id="e8a"></a>E8a · Droits des agents d'un dépôt

Ce qu'un agent peut faire dans un dépôt, ligne par ligne : la valeur générale, celle du dépôt et celle qui s'applique vraiment, avec son origine. On y modifie une valeur du dépôt ou on revient au général.

- **Depuis** [E5a](#e5a) · [E6a](#e6a) · [E6b](#e6b) · [E7a](#e7a)

Règles de l'écran :

1. Les droits se resserrent de haut en bas : réglages généraux, puis dépôt, puis tâche (règle 5). Une tâche peut restreindre les outils et le plafond de tours de son dépôt, jamais les dépasser. Il n'y a plus de budget en dollars : les tâches sont limitées par le quota de l'abonnement, dont les seuils se règlent une fois pour toutes dans l'isolation du worker ([E11a](#e11a)). Le plafond de tours est un garde-fou de sécurité : 200 au général, que le dépôt peut baisser (ici 100). Le dépôt fixe aussi combien d'agents travaillent en même temps. Le sélecteur de dépôt propose aussi « Réglages généraux », qui règle la colonne Général.
2. La colonne « Effectif » donne la valeur qui s'applique et son origine : « dépôt », « général » ou « général + dépôt » pour les interdits, qui s'additionnent. Une valeur sans réglage propre au dépôt s'affiche « hérité » en gris.
3. « Modifier » change la valeur du dépôt. « Revenir au général » supprime la valeur propre au dépôt, qui reprend alors celle des réglages généraux ; il n'apparaît que si le dépôt a sa propre valeur.
4. Ces réglages sont réservés à l'humain : une session ou un agent ne peut ni les lire ni les changer pour s'accorder plus de droits. Les interdits déjà écrits dans les réglages Claude Code du dépôt s'appliquent aussi.
5. Quand les droits se resserrent, ils s'appliquent au lancement des tâches déjà créées : le surplus est écarté et noté dans leur journal ([E6b](#e6b)).
6. Sur mobile, les droits se lisent mais ne se modifient pas.
7. « PR brouillon à la validation » a trois valeurs : **Jamais** (réglage général par défaut), **Demander à chaque fois** (confirmation à chaque validation, [E7c](#e7c)) et **Toujours** (la validation pousse et ouvre la PR sans question). Seule la branche de la tâche est poussée, toujours en brouillon (règle 6). Ce réglage est réservé aux dépôts GitHub.
8. « Abonnement Claude » : le profil Claude Code dont les tâches du worker de ce dépôt prennent l'abonnement, parmi les profils surveillés qui ont un accès, chacun avec son compte. Sans valeur propre au dépôt, c'est l'abonnement par défaut de l'isolation du worker ([E11b](#e11b)). Les tâches comptent dans les limites de l'abonnement choisi (règle 12).
9. « Compte GitHub » : le compte de GitHub CLI du poste avec lequel Bosco pousse la branche d'une tâche, ouvre sa PR en brouillon et lit les liens GitHub de ses tâches. Les comptes proposés sont ceux connectés à GitHub CLI sur le poste ; sans valeur propre au dépôt, c'est le compte par défaut ([E11b](#e11b)). Il n'est jamais transmis à l'agent.

**Mobile** : écran poussé en lecture seule. Le tableau devient une liste de réglages : valeur effective, origine, et valeur générale pour comparer. Aucun bouton de modification ; la mention « Modifiable depuis le poste » l'explique.

#### <a id="e13"></a>E13 · Détail d'une tâche

[specs](https://specs.bosco.suitebase.dev/ui/taches/e13.html) · `taches/e13.html` · implémentation : **Écart (Mis de côté le 17/11/2026 avec les tâches (DT-40) : retiré dans fpasquet/bosco#47, retour préparé dans fpasquet/bosco#48.)**

##### <a id="e13a"></a>E13a · Détail d'une tâche : bloquée

Une tâche n'est qu'une session avec une consigne, un contexte, des garde-fous et une revue : son écran est celui d'une session, le fil de ce que fait l'agent au centre, la tâche à droite. Une tâche qui n'a pas encore démarré a un fil à peine commencé : la consigne qui sera transmise, puis l'attente. On voit ce qu'elle attend et de quelle branche elle partira ; tant qu'elle n'a pas démarré, on peut la modifier ou l'annuler.

- **Depuis** [E5b](#e5b) en ouvrant une ligne
- **Ensuite** [E13c](#e13c) avec « Annuler la tâche » · [E6a](#e6a) avec « Modifier » · [E7a](#e7a) avec « Voir T-12 »

Règles de l'écran :

1. Le même écran sert à toutes les tâches, de En file à En cours, et il garde la disposition du détail d'une session. À la fin, la revue ([E7a](#e7a)) en est l'état « À relire », et l'échec ([E13b](#e13b)) un autre. Le worker travaille seul : pendant le travail, il n'y a pas de zone de message ; on pourra écrire à l'agent à la relecture.
2. « Elle attend » liste les tâches préalables avec leur état : une tâche part quand toutes sont validées (règle 3). T-13 est dans le même dépôt que T-12 : elle partira de sa branche, et T-15, qui l'attend à son tour, viendra ensuite (règle 4). « Voir T-12 » ouvre sa revue. « Départ » donne la branche de départ et les garde-fous qui s'appliqueront.
3. « Modifier » ouvre le formulaire de la tâche prérempli ([E6a](#e6a)) tant qu'elle n'a pas démarré (règle 8). Une fois démarrée, le bouton disparaît ; il reste l'annulation.
4. Le journal de la tâche garde chaque changement d'état avec son heure : création, attente, départ, relances, échec, validation. Il ne se vide jamais, même après une relance.
5. « Annuler la tâche » ouvre la confirmation ([E13c](#e13c)) : T-15 attend T-13 et passerait En échec (règle 7).
6. L'écran d'une tâche est celui d'une session : le fil s'ouvre sur la consigne transmise à l'agent, avec son contexte (décisions, socles, droits, ticket). « Voir le texte transmis » ouvre le texte exact envoyé ([E9f](#e9f)). Tant que l'agent n'a pas démarré, le fil n'a que cette consigne et l'attente, et l'onglet Modifications est grisé.

**Mobile** : écran poussé avec trois onglets (Fil, Modifications, Tâche). Le fil est sur l'onglet actif ; « Elle attend », le départ, les garde-fous et le journal sont dans l'onglet Tâche. « Modifier » et « Annuler la tâche » restent dans la barre du bas, sous le pouce.

##### <a id="e13b"></a>E13b · Détail d'une tâche : en échec et relance

Une tâche du worker s'est arrêtée avant la fin. Comme pour une session, le fil montre tout ce que l'agent a fait jusqu'à l'arrêt ; à droite, la tâche propose de la relancer, avec si besoin une consigne en plus. Ici l'agent a été arrêté par le quota de l'abonnement.

- **Depuis** [E5b](#e5b) (onglet Échecs) · [E2d](#e2d) avec « Voir la tâche »
- **Ensuite** [E5b](#e5b) avec « Relancer la tâche »

Règles de l'écran :

1. La cause est dite en toutes lettres dans la dernière ligne du fil : quota de l'abonnement atteint, plafond de tours dépassé, erreur de l'agent, interruption ou session coupée. Le fil est celui de la session de la tâche, du départ à l'arrêt, avec les sorties réseau refusées à l'heure où l'agent les a tentées ; il n'y a pas de zone de message, puisque l'agent est arrêté.
2. Repartir de la branche garde le travail déjà fait (proposé par défaut tant que la branche existe) ; repartir de zéro reprend une copie propre du dépôt, au point de départ de la tâche.
3. Il n'y a pas de budget à revoir : le formulaire de relance ne demande que le point de départ et une consigne. Une phrase dit que la tâche repart quand le quota de l'abonnement repasse sous le seuil d'attente (50 % pour la fenêtre de 5 h, 70 % pour la semaine, réglés dans [E11a](#e11a)) ; d'ici là, elle attend en file avec la raison « Quota de l'abonnement ».
4. Relancer ne crée pas de nouvelle tâche : T-9 repasse « En file », avec le même numéro, et le journal garde l'échec (règle 8). Elle part dès qu'une place et assez de mémoire sont libres.
5. Si des tâches attendaient celle-ci et ont échoué en cascade (règle 3), elles se relancent avec elle et redeviennent « Bloquées » ; la ligne sous le journal les nomme.

**Mobile** : écran poussé avec trois onglets (Fil, Modifications, Tâche). Le fil est sur l'onglet actif ; le formulaire de relance, la consommation et le journal sont dans l'onglet Tâche, et « Relancer la tâche » reste dans la barre du bas. Pas de pastille 3 ni 5 ici : le quota et la cascade se lisent dans l'onglet Tâche, la cascade étant signalée par un message après la relance.

##### <a id="e13c"></a>E13c · Détail d'une tâche : annulation

Annuler une tâche dont d'autres dépendent a un effet en cascade : la confirmation le dit avant de le faire. Une tâche que personne n'attend s'annule directement.

- **Depuis** [E13a](#e13a) avec « Annuler la tâche »
- **Ensuite** [E5b](#e5b) une fois annulée (onglet Terminées) · [E13a](#e13a) avec « Garder la tâche »

Règles de l'écran :

1. Annuler une tâche fait échouer en cascade celles qui l'attendent, avec le motif « Préalable T-13 annulée » (règle 3). L'encadré les nomme avant que tu confirmes.
2. La confirmation n'apparaît que si des tâches attendent celle-ci. Sinon l'annulation est directe, suivie d'un message bref avec « Annuler l'annulation » pendant quelques secondes : la tâche revient dans la file, comme avant. Une tâche déjà démarrée ne se rétablit pas ainsi, son agent est arrêté : elle se relance (règle 8).
3. Une tâche déjà démarrée dans le worker : l'agent s'arrête en quelques secondes et la branche reste disponible pour la relire ou la reprendre (règle 7).
4. Une tâche prise par une session interactive : la session est prévenue à sa prochaine étape qu'elle doit s'arrêter (règle 7). Elle n'est pas coupée de force.
5. La tâche passe « Annulée » et rejoint l'onglet Terminées de la file ([E5b](#e5b)), barrée. Le journal garde l'annulation et son motif.

**Mobile** : feuille en bas de l'écran, boutons empilés en 44 px. Les deux cas d'une tâche déjà démarrée sont résumés en une phrase, donc pas de pastille 4.

##### <a id="e13d"></a>E13d · Détail d'une tâche : en cours, avec ses ressources

Une tâche du worker au travail : le fil montre en direct ce que fait l'agent, et la colonne de droite ce que consomment son agent et ses services de test, sans ouvrir le panneau des conteneurs. L'agent travaille seul, dans les limites du quota de l'abonnement : on ne peut pas lui écrire avant la relecture.

- **Depuis** [E5b](#e5b) en ouvrant une tâche en cours · [E19a](#e19a) avec « Voir la tâche »
- **Ensuite** [E19a](#e19a) avec « Tous les conteneurs » · [E13c](#e13c) avec « Annuler la tâche »

Règles de l'écran :

1. Le même écran qu'[E13a](#e13a), pour une tâche en cours : le fil est celui de la session de la tâche, en direct, et la tâche est dans la colonne de droite. « Modifier » a disparu ; « Annuler la tâche » arrête l'agent ([E13c](#e13c)). La consommation (coût estimé, tours sur 200 et part utilisée de la fenêtre de 5 h de l'abonnement) et les ressources sont mises à jour en continu.
2. « Ressources » ne concerne qu'une tâche du worker en cours : processeur et mémoire de son agent, mémoire de chacun de ses services, rapportés à leur plafond et mis à jour toutes les 5 s, avec les mêmes jauges et le même orange à 80 % que le panneau des conteneurs. « Tous les conteneurs » ouvre ce panneau ([E19a](#e19a)), où se redémarre un service.
3. Le journal note le départ avec la place prise (au plus 1 agent pour api-tarifs, 4 pour le worker), le temps de démarrage de chaque service, et, s'il y en a, chaque redémarrage de service fait depuis [E19b](#e19b), avec l'heure.
4. À la fin, les conteneurs sont supprimés et le bloc disparaît. Le journal garde le pic de mémoire de l'agent et de chaque service : c'est ce qui permet d'ajuster les plafonds ([E11a](#e11a), [E12a](#e12a)).
5. À la place de la zone de message, une barre grise rappelle que l'agent travaille seul, dans le quota de l'abonnement : une tâche du worker ne reçoit pas de message pendant le travail. On pourra lui écrire à la relecture ([E7a](#e7a)). « Annuler la tâche » reste à portée.
6. En-tête du fil comme celui d'une session en cours : la pastille animée dit que le fil se met à jour en direct, et la dernière étape, « Modifie README.md », tourne tant qu'elle n'est pas finie.

**Mobile** : écran poussé avec trois onglets (Fil, Modifications, Tâche) ; la pastille animée de l'onglet Fil dit qu'il est en direct. La consommation, les ressources (la mémoire des services sur une ligne, « Tous les conteneurs » vers l'écran poussé d'[E19a](#e19a)) et le journal sont dans l'onglet Tâche. « Annuler la tâche » reste dans la barre du bas. Pas de pastilles 3 ni 4 : la mention du pic se lit dans le journal une fois la tâche finie.

#### Critères d'acceptation

##### E5 · File de tâches

- **CA-TACH-01** · [E5a](#e5a) · Étant donné qu'aucune tâche n'existe, quand la personne ouvre l'entrée « Tâches » de la navigation, alors l'écran explique en une phrase à quoi servent les tâches, présente les deux modes Worker et Ma session et propose « Nouvelle tâche » (RF-TACH-01).
- **CA-TACH-02** · [E5a](#e5a) · Étant donné que Docker ou l'accès à l'abonnement Claude manque, quand la personne consulte les deux modes, alors le mode Worker est grisé et la carte renvoie vers l'isolation du worker pour le régler.
- **CA-TACH-03** · [E5a](#e5a) · Étant donné qu'une session Claude Code crée une tâche, quand la personne consulte la file, alors la tâche apparaît avec la mention « créée par une session » et passe par les mêmes droits que les autres.
- **CA-TACH-04** · [E5a](#e5a) · Étant donné un dépôt qui n'a pas ses propres droits, quand une tâche y est créée, alors les réglages généraux s'appliquent et un lien ouvre les droits des agents (RF-TACH-05).
- **CA-TACH-05** · [E5b](#e5b) · Étant donné plusieurs tâches dans des états différents, quand la personne ouvre la file, alors elles sont triées ainsi : à relire, en attente d'une session, en cours, en file, bloquées, puis la plus ancienne en premier.
- **CA-TACH-06** · [E5b](#e5b) · Étant donné 4 agents déjà au travail, tous dépôts confondus, ou une mémoire libre insuffisante, quand une tâche est prête, alors elle reste « En file » avec la raison et part dès qu'une place et assez de mémoire se libèrent (RF-TACH-05).
- **CA-TACH-07** · [E5b](#e5b) · Étant donné un dépôt qui fixe sa propre limite d'agents simultanés (1 pour api-tarifs), quand une tâche de ce dépôt est prête alors qu'un agent y travaille déjà, alors elle attend une place (RF-TACH-05).
- **CA-TACH-08** · [E5b](#e5b) · Étant donné une tâche qui attend d'autres tâches, quand la personne lit « Attend », alors chaque préalable est listée avec son état et la tâche ne part que lorsque toutes sont validées (RF-TACH-03).
- **CA-TACH-09** · [E5b](#e5b) · Étant donné une préalable en échec, rejetée ou annulée, quand la file est affichée, alors la tâche qui l'attend est « En échec » avec le motif « Préalable T-… en échec », et celles qui l'attendent aussi (RF-TACH-03).
- **CA-TACH-10** · [E5b](#e5b) · Étant donné une tâche du même dépôt que sa préalable non fusionnée, quand la personne survole la tâche, alors sa chaîne est mise en évidence dans l'enchaînement et la tâche partira de la branche de la préalable, alors que pour une préalable d'un autre dépôt seul l'ordre compte (RF-TACH-04).
- **CA-TACH-11** · [E5b](#e5b) · Étant donné une tâche « Ma session » en attente, quand la personne demande dans une session Claude Code, dans le bon dépôt, « prends la prochaine tâche Bosco », alors la session reçoit la consigne et le contexte, ses étapes sont visibles en direct, la tâche passe « À relire » à sa clôture, et deux sessions ne prennent jamais la même tâche (RF-TACH-01).
- **CA-TACH-12** · [E5b](#e5b) · Étant donné une tâche « Ma session » sur mobile, quand la personne l'affiche, alors la mention « À prendre depuis Claude Code sur le poste » est visible et la tâche ne peut pas être prise depuis le téléphone.
- **CA-TACH-13** · [E5b](#e5b) · Étant donné une tâche à relire, quand la personne clique sur « Relire », alors la revue de la tâche s'ouvre directement ; un clic sur toute autre ligne ouvre le détail de la tâche.
- **CA-TACH-14** · [E5c](#e5c) · Étant donné que Docker ne répond plus, quand la personne ouvre la file, alors un bandeau le dit, l'indicateur du haut est rouge et les tâches du worker restent en file ou bloquées avec la raison « Worker indisponible », sans rien perdre.
- **CA-TACH-15** · [E5c](#e5c) · Étant donné que l'accès à l'abonnement Claude manque, quand la personne ouvre la file, alors les tâches du worker attendent avec la même raison « Worker indisponible ».
- **CA-TACH-16** · [E5c](#e5c) · Étant donné le bandeau « Worker indisponible », quand Docker répond de nouveau ou que la personne clique sur « Réessayer », alors le bandeau disparaît et les tâches prêtes partent selon la place et la mémoire (RF-TACH-05).
- **CA-TACH-17** · [E5c](#e5c) · Étant donné que Docker est indisponible, quand la personne utilise les tâches « Ma session », « Relire » et « Valider », alors ces actions restent possibles.
- **CA-TACH-18** · [E5c](#e5c) · Étant donné une tâche en cours au moment de la coupure de Docker, quand la personne ouvre la file, alors la tâche est « En échec » avec le motif « Docker ne répond pas », visible dans l'onglet Échecs, et se relance depuis son détail une fois Docker revenu.
- **CA-TACH-73** · [E5b](#e5b) · Étant donné des tâches actives liées, quand la personne lit l'enchaînement, alors une flèche va de chaque préalable à la tâche qui l'attend (T-15 en reçoit deux, de T-13 et de T-14), les tâches sont rangées seules de haut en bas sans se chevaucher, et « même branche » est écrit sur la flèche d'une préalable du même dépôt pas encore fusionnée (RF-TACH-03, RF-TACH-04).
- **CA-TACH-74** · [E5b](#e5b) · Étant donné l'enchaînement, quand la personne fait glisser le dessin, zoome à la molette ou avec + et −, ou clique sur « Recentrer », alors le dessin se déplace, change d'échelle ou remet toutes les tâches en vue comme à l'ouverture de la page ; les tâches elles-mêmes ne se déplacent pas à la main.
- **CA-TACH-75** · [E5b](#e5b) · Étant donné une tâche du dessin de l'enchaînement, quand la personne clique dessus, alors son détail s'ouvre ([E13a](#e13a)).
- **CA-TACH-76** · [E5b](#e5b) · Étant donné qu'un agent du worker travaille, quand la personne clique sur l'indicateur du worker, alors le panneau des conteneurs s'ouvre ([E19a](#e19a)).
- **CA-TACH-77** · [E5c](#e5c) · Étant donné que Docker ne répond pas, quand la personne lit l'enchaînement, alors il est dessiné comme en [E5b](#e5b) et son résumé dit qu'une tâche débloquée ne partira qu'au retour de Docker.
- **CA-TACH-83** · [E5b](#e5b) · Étant donné un enchaînement plus large que son cadre, quand la personne ouvre la file, alors le cadre prend la hauteur du dessin, qui ne se réduit pas au point de rendre les tâches illisibles et se parcourt en le déplaçant ; au survol d'une ligne de la liste, les tâches hors de sa chaîne et leurs flèches s'estompent, sans perdre le contraste de leur texte (RF-TACH-03, NF-18).

##### E6 · Nouvelle tâche

- **CA-TACH-19** · [E6a](#e6a) · Étant donné le formulaire de nouvelle tâche, quand la personne choisit le dépôt, alors seuls les dépôts des sources surveillées sont proposés et le dossier de travail, facultatif, vaut par défaut la racine du dépôt.
- **CA-TACH-20** · [E6a](#e6a) · Étant donné le formulaire, quand la personne choisit un mode, alors elle ne peut en choisir qu'un par tâche : Worker (sans terminal, dans une copie jetable du dépôt) ou Ma session (la tâche attend qu'une session Claude Code la prenne) (RF-TACH-01).
- **CA-TACH-21** · [E6a](#e6a) · Étant donné une préalable du même dépôt pas encore fusionnée, quand la personne la sélectionne, alors la tâche partira de sa branche et le champ « Branche de départ » est grisé ; sans telle préalable, la tâche part de la branche principale du dépôt (RF-TACH-04).
- **CA-TACH-22** · [E6a](#e6a) · Étant donné des préalables de n'importe quel dépôt, quand la personne les sélectionne, alors la tâche partira quand toutes seront validées (RF-TACH-03).
- ~~**CA-TACH-23** · [E6a](#e6a) · Étant donné le mode Worker, quand la personne règle les garde-fous, alors elle peut restreindre les outils, le budget et le nombre de tours du dépôt sans les dépasser, et le modèle et l'effort sont hérités tant qu'elle n'en choisit pas d'autres (RF-TACH-05).~~ Retiré (16/11/2026, plus de budget ni de tours dans le formulaire : remplacé par CA-TACH-96).
- **CA-TACH-24** · [E6a](#e6a) · Étant donné le mode « Ma session » choisi, quand la personne regarde le formulaire, alors le bloc Garde-fous disparaît, remplacé par « Les réglages de ta session s'appliquent. » (RF-TACH-05).
- **CA-TACH-25** · [E6a](#e6a) · Étant donné un lien de contexte (ticket, PR, décision) renseigné, quand la tâche part, alors il est transmis à l'agent avec la consigne ; il reste facultatif (RF-TACH-01).
- **CA-TACH-26** · [E6a](#e6a) · Étant donné le formulaire, quand la personne cherche à programmer une heure de départ, alors aucune programmation n'est proposée et la tâche part dès que ses conditions sont remplies.
- ~~**CA-TACH-27** · [E6b](#e6b) · Étant donné un budget au-dessus du plafond du dépôt, quand la personne clique sur « Créer la tâche », alors le message donne le plafond et les deux issues : corriger la valeur ou relever le plafond dans les droits du dépôt (RF-TACH-05).~~ Retiré (16/11/2026, plus de budget en dollars).
- **CA-TACH-28** · [E6b](#e6b) · Étant donné un outil que le dépôt n'autorise pas, quand la personne clique sur « Créer la tâche », alors l'outil est refusé et le message cite ce que le dépôt autorise (RF-TACH-05).
- **CA-TACH-29** · [E6b](#e6b) · Étant donné une préalable déjà en échec, quand la personne clique sur « Créer la tâche », alors le message demande de la relancer ou de retirer la préalable (RF-TACH-03).
- **CA-TACH-30** · [E6b](#e6b) · Étant donné un formulaire avec des erreurs, quand la personne clique sur « Créer la tâche », alors un bandeau récapitule les erreurs avec un renvoi vers chaque champ, le focus se place sur le premier champ en erreur et « Créer la tâche » reste actif pour relancer la vérification.
- **CA-TACH-31** · [E6b](#e6b) · Étant donné des droits du dépôt resserrés depuis la création de la tâche, quand elle se lance, alors le surplus est écarté et noté dans le journal de la tâche.
- **CA-TACH-78** · [E6a](#e6a) · Étant donné le formulaire, quand la personne le lit, alors la ligne du bas dit ce qui retiendra la tâche (ses préalables, puis une place dans le worker : plafond d'agents du worker et du dépôt, mémoire au-delà de la marge gardée libre) avec la capacité du moment (« maintenant : 0 / 4 agents, 28 Go disponibles ») ; sur mobile, « Après T-12, s'il y a de la place · maintenant 0 / 4 agents ».
- **CA-TACH-84** · [E6a](#e6a) · Étant donné une tâche liée à un ticket GitHub, quand la personne la crée sans consigne, alors la tâche est acceptée et l'agent reçoit le contenu du ticket comme consigne ; sans ticket lié, la consigne reste obligatoire (RF-TACH-09).
- **CA-TACH-85** · [E6a](#e6a) · Étant donné une tâche lancée avec un ticket GitHub pour consigne, quand le ticket change ensuite, alors le journal de la tâche garde la copie transmise à l'agent au lancement (RF-TACH-09).

##### E7 · Revue d'une tâche

- ~~**CA-TACH-32** · [E7a](#e7a) · Étant donné une tâche du worker à relire, quand la personne ouvre la revue, alors la consigne (repliée sur deux lignes) et le compte rendu de l'agent sont côte à côte, le point « À vérifier » est en gras, suivis des fichiers modifiés, du diff et des tests.~~ Retiré (16/11/2026, la revue montre le fil de l'agent : remplacé par CA-TACH-86 et CA-TACH-87).
- **CA-TACH-33** · [E7a](#e7a) · Étant donné le diff, quand la personne le lit, alors il est calculé depuis le point de départ de la branche, avec les lignes ajoutées en vert et retirées en rouge, et le résultat des tests est celui que l'agent déclare : Bosco ne relance pas les tests.
- ~~**CA-TACH-34** · [E7a](#e7a) · Étant donné la colonne de droite, quand la personne la lit, alors la consommation est rapportée au budget et au nombre de tours prévus, et le coût est une estimation au tarif public (RF-TACH-05).~~ Retiré (16/11/2026, la consommation se lit sans budget : remplacé par CA-TACH-97).
- **CA-TACH-35** · [E7a](#e7a) · Étant donné une tâche à relire dont d'autres tâches dépendent, quand la personne la valide, alors les tâches suivantes sont débloquées (T-13 part tout de suite sur la branche de T-12, T-15 attend encore T-14) et la session de la tâche passe « Terminée » (RF-TACH-03, RF-TACH-04, RF-TACH-06).
- **CA-TACH-36** · [E7a](#e7a) · Étant donné un dépôt réglé sur « Jamais », quand la personne clique sur « Valider », alors la tâche est validée sans question et rien n'est poussé ; Bosco ne fusionne jamais et la commande de fusion reste à copier (RF-TACH-06).
- **CA-TACH-37** · [E7a](#e7a) · Étant donné un dépôt réglé sur « Demander à chaque fois », quand la personne clique sur « Valider », alors la confirmation de validation s'ouvre (RF-TACH-06).
- ~~**CA-TACH-38** · [E7a](#e7a) · Étant donné la revue, quand la personne clique sur « Rejeter », alors la fenêtre de rejet avec un motif s'ouvre ; « Voir la session » mène au détail de la session correspondante et « Liens » ouvre les liens de la tâche.~~ Retiré (16/11/2026, « Voir la session » disparaît, le fil est dans la revue : remplacé par CA-TACH-88).
- **CA-TACH-39** · [E7b](#e7b) · Étant donné la fenêtre de rejet, quand le motif est vide, alors le bouton reste inactif ; une fois le motif saisi, il est transmis à l'agent et gardé dans le journal de la tâche.
- ~~**CA-TACH-40** · [E7b](#e7b) · Étant donné la case de relance cochée par défaut, quand la personne clique sur « Rejeter et relancer », alors le motif s'ajoute à la consigne, la tâche repart sur la même branche et une nouvelle session du profil worker apparaît dans la vue d'ensemble (RF-TACH-08).~~ Retiré (16/11/2026, une tâche reprend par un message à l'agent, plus par le rejet : remplacé par CA-TACH-89 et CA-TACH-90).
- ~~**CA-TACH-41** · [E7b](#e7b) · Étant donné la case de relance décochée, quand la personne clique sur « Rejeter », alors la tâche passe « Rejetée », sort de la liste des tâches actives et celles qui l'attendent échouent en cascade (RF-TACH-03).~~ Retiré (16/11/2026, plus de case de relance : remplacé par CA-TACH-91).
- **CA-TACH-42** · [E7b](#e7b) · Étant donné la fenêtre de rejet, quand la personne la lit, alors l'encadré annonce la conséquence en cascade avant le clic.
- **CA-TACH-43** · [E7c](#e7c) · Étant donné le dépôt api-tarifs réglé sur « Demander à chaque fois », quand la personne clique sur « Valider », alors Bosco montre ce qu'il va pousser et la PR qu'il va ouvrir en brouillon, vers la branche de départ de la tâche (ici develop), et seule la branche de la tâche est poussée, jamais la branche principale (RF-TACH-06).
- **CA-TACH-44** · [E7c](#e7c) · Étant donné la confirmation de PR, quand la personne la lit, alors titre et description sont préremplis avec le titre de la tâche et le compte rendu de l'agent et peuvent être modifiés avant l'envoi ; sur mobile, seul le titre se modifie.
- **CA-TACH-45** · [E7c](#e7c) · Étant donné un dépôt réglé sur « Toujours », quand la personne clique sur « Valider », alors la branche est poussée et la PR en brouillon ouverte directement, puis un message bref donne le lien (RF-TACH-06).
- **CA-TACH-46** · [E7c](#e7c) · Étant donné que GitHub CLI n'est pas connecté ou que le dépôt n'est pas sur GitHub, quand la confirmation s'affiche, alors seule « Valider sans pousser » est proposée, et aucun jeton n'est demandé ni conservé (RF-TACH-06).
- **CA-TACH-47** · [E7c](#e7c) · Étant donné un échec de l'envoi (droits, branche déjà existante, réseau), quand la personne valide, alors la tâche reste validée, un message explique la cause et propose « Réessayer ».
- **CA-TACH-48** · [E7c](#e7c) · Étant donné une PR ouverte, quand la personne consulte la tâche, alors le lien de la PR figure dans la revue, la file, l'historique et la session correspondante ; avec « Valider sans pousser », la branche reste locale et la commande de fusion reste disponible dans la revue.

##### E8 · Droits des agents

- **CA-TACH-49** · [E8a](#e8a) · Étant donné le sélecteur de dépôt, quand la personne choisit « Réglages généraux », alors elle règle la colonne Général ; pour un dépôt, chaque ligne montre la valeur générale, celle du dépôt et la valeur effective (RF-TACH-05).
- **CA-TACH-50** · [E8a](#e8a) · Étant donné la colonne « Effectif », quand la personne la lit, alors elle donne la valeur qui s'applique et son origine : « dépôt », « général » ou « général + dépôt » pour les interdits, qui s'additionnent ; une valeur sans réglage propre au dépôt s'affiche « hérité » en gris.
- **CA-TACH-51** · [E8a](#e8a) · Étant donné une valeur propre au dépôt, quand la personne clique sur « Revenir au général », alors cette valeur est supprimée et la valeur des réglages généraux s'applique ; le bouton n'apparaît que si le dépôt a sa propre valeur.
- **CA-TACH-52** · [E8a](#e8a) · Étant donné « PR brouillon à la validation », quand la personne règle le dépôt, alors elle choisit entre Jamais (réglage général par défaut), Demander à chaque fois et Toujours, réglage réservé aux dépôts GitHub (RF-TACH-06).
- **CA-TACH-53** · [E8a](#e8a) · Étant donné une session ou un agent, quand il tente de lire ou de changer ces réglages, alors il ne le peut pas, et les interdits écrits dans les réglages Claude Code du dépôt s'appliquent aussi.
- **CA-TACH-54** · [E8a](#e8a) · Étant donné des droits resserrés, quand une tâche déjà créée se lance, alors le surplus est écarté et noté dans son journal.
- **CA-TACH-55** · [E8a](#e8a) · Étant donné un mobile, quand la personne ouvre les droits d'un dépôt, alors ils sont en lecture seule, sans bouton de modification, avec la mention « Modifiable depuis le poste ».

##### E13 · Détail d'une tâche

- ~~**CA-TACH-56** · [E13a](#e13a) · Étant donné une tâche En file, Bloquée, En attente d'une session ou En cours, quand la personne ouvre sa ligne, alors le même écran s'affiche ; pour une tâche en cours, l'en-tête donne le lien vers la session et le fil en direct (RF-TACH-02).~~ Retiré (16/11/2026, l'écran d'une tâche est celui d'une session : remplacé par CA-TACH-92).
- **CA-TACH-57** · [E13a](#e13a) · Étant donné une tâche bloquée, quand la personne lit « Elle attend », alors les préalables sont listées avec leur état et « Voir T-12 » ouvre sa revue ; T-13, du même dépôt que T-12, partira de sa branche, et T-15 viendra ensuite (RF-TACH-03, RF-TACH-04).
- **CA-TACH-58** · [E13a](#e13a) · Étant donné une tâche qui n'a pas démarré, quand la personne clique sur « Modifier », alors le formulaire de la tâche s'ouvre prérempli ; une fois la tâche démarrée, le bouton disparaît et seule l'annulation reste (RF-TACH-08).
- **CA-TACH-59** · [E13a](#e13a) · Étant donné une tâche, quand la personne lit son journal, alors chaque changement d'état figure avec son heure (création, attente, départ, relances, échec, validation) et il ne se vide jamais, même après une relance.
- **CA-TACH-60** · [E13a](#e13a) · Étant donné une tâche que d'autres attendent (T-15 attend T-13), quand la personne clique sur « Annuler la tâche », alors la confirmation d'annulation s'ouvre (RF-TACH-07).
- ~~**CA-TACH-61** · [E13b](#e13b) · Étant donné une tâche du worker en échec, quand la personne ouvre son détail, alors la cause est dite en toutes lettres (budget atteint, nombre de tours dépassé, erreur de l'agent, interruption ou session coupée) et « Voir la session » ouvre le fil complet.~~ Retiré (16/11/2026, « Voir la session » disparaît : remplacé par CA-TACH-93).
- **CA-TACH-62** · [E13b](#e13b) · Étant donné une branche qui existe encore, quand la personne prépare la relance, alors « repartir de la branche » est proposé par défaut et garde le travail déjà fait ; « repartir de zéro » reprend une copie propre du dépôt au point de départ de la tâche (RF-TACH-08).
- ~~**CA-TACH-63** · [E13b](#e13b) · Étant donné un budget de relance supérieur à 2,00 $, quand la personne le saisit, alors le champ est refusé avec un message sous le champ (RF-TACH-05).~~ Retiré (16/11/2026, plus de budget en dollars).
- **CA-TACH-64** · [E13b](#e13b) · Étant donné une tâche en échec, quand la personne clique sur « Relancer la tâche », alors la même tâche (T-9) repasse « En file » sous le même numéro, le journal garde l'échec, et elle part dès qu'une place et assez de mémoire sont libres (RF-TACH-08).
- **CA-TACH-65** · [E13b](#e13b) · Étant donné des tâches échouées en cascade parce qu'elles attendaient cette tâche, quand la personne la relance, alors elles se relancent avec elle et redeviennent « Bloquées » (RF-TACH-03).
- **CA-TACH-66** · [E13c](#e13c) · Étant donné une tâche que d'autres attendent, quand la personne confirme l'annulation, alors les tâches qui l'attendent échouent en cascade avec le motif « Préalable T-13 annulée », nommées dans l'encadré avant la confirmation (RF-TACH-03, RF-TACH-08).
- **CA-TACH-67** · [E13c](#e13c) · Étant donné une tâche que personne n'attend, quand la personne clique sur « Annuler la tâche », alors l'annulation est directe, sans confirmation, suivie d'un message bref avec « Annuler l'annulation » pendant quelques secondes (RF-TACH-07).
- **CA-TACH-68** · [E13c](#e13c) · Étant donné une tâche déjà démarrée dans le worker, quand elle est annulée, alors l'agent s'arrête en quelques secondes et la branche reste disponible pour la relire ou la reprendre (RF-TACH-07).
- **CA-TACH-69** · [E13c](#e13c) · Étant donné une tâche prise par une session interactive, quand elle est annulée, alors la session est prévenue à sa prochaine étape qu'elle doit s'arrêter, sans être coupée de force (RF-TACH-07).
- **CA-TACH-70** · [E13c](#e13c) · Étant donné une tâche annulée, quand la personne ouvre la file, alors elle est « Annulée », barrée, dans l'onglet Terminées, et son journal garde l'annulation et son motif ; « Garder la tâche » ramène au détail sans rien changer.
- **CA-TACH-71** · [E13c](#e13c) · Étant donné une tâche qui n'avait pas démarré, annulée directement, quand la personne clique sur « Annuler l'annulation » tant que le message est affiché (8 secondes), alors la tâche revient dans la file avec son état d'avant et son journal le note ; une tâche déjà démarrée, ou dont l'annulation a fait échouer d'autres tâches, ne se rétablit pas ainsi et se relance (RF-TACH-07, RF-TACH-08).
- ~~**CA-TACH-79** · [E13d](#e13d) · Étant donné une tâche du worker en cours, quand la personne ouvre son détail, alors « Modifier » a disparu, « Voir la session » ouvre son fil en direct, et le bloc « Ressources » donne le processeur et la mémoire de l'agent et la mémoire de chaque service, rapportés à leur plafond, mis à jour toutes les 5 s, en orange avec « Proche du plafond » à partir de 80 %.~~ Retiré (16/11/2026, « Voir la session » disparaît : remplacé par CA-TACH-94).
- **CA-TACH-80** · [E13d](#e13d) · Étant donné le bloc « Ressources », quand la personne clique sur « Tous les conteneurs », alors le panneau des conteneurs s'ouvre ([E19a](#e19a)) ; sur mobile, son écran poussé.
- **CA-TACH-81** · [E13d](#e13d) · Étant donné une tâche du worker lancée, quand la personne lit son journal, alors il note le départ avec la place prise (« 1 agent sur 1 pour api-tarifs, 2 / 4 »), le temps de démarrage de chaque service et chaque redémarrage de service fait depuis [E19b](#e19b), avec l'heure.
- **CA-TACH-82** · [E13d](#e13d) · Étant donné une tâche du worker qui se termine, quand la personne rouvre son détail, alors ses conteneurs ont été supprimés, le bloc « Ressources » a disparu et le journal garde le pic de mémoire de l'agent et de chaque service.
- **CA-TACH-72** · [E8a](#e8a) · Étant donné les lignes « Abonnement Claude » et « Compte GitHub » d'un dépôt, quand la personne en choisit un, alors les tâches du worker de ce dépôt prennent cet abonnement, et Bosco pousse leur branche, ouvre leur PR en brouillon et lit leurs liens GitHub avec ce compte ; seuls les profils qui ont un accès et les comptes connectés à GitHub CLI sont proposés, et « Revenir au général » reprend ceux par défaut de [E11b](#e11b) (RF-TACH-05, RF-TACH-06).

##### E7, E13 · Une tâche se lit comme une session

- **CA-TACH-86** · [E7a](#e7a) · Étant donné une tâche du worker à relire, quand la personne ouvre son écran, alors le fil de la session de l'agent s'affiche comme dans le détail d'une session : la consigne transmise en tête avec son contexte et « Voir le texte transmis », puis chaque étape de l'agent, jusqu'à son compte rendu encadré dont le point « À vérifier » est en gras (RF-TACH-10).
- **CA-TACH-87** · [E7a](#e7a) · Étant donné une tâche à relire, quand la personne ouvre l'onglet Modifications ou clique sur une modification du fil, alors les fichiers et le diff depuis le point de départ de la branche s'affichent (RF-TACH-10).
- **CA-TACH-88** · [E7a](#e7a) · Étant donné la revue, quand la personne clique sur « Rejeter », alors la fenêtre de rejet s'ouvre ; « Liens » ouvre les liens de la tâche, et aucun renvoi vers un autre écran n'est nécessaire pour lire le fil.
- **CA-TACH-89** · [E7a](#e7a) · Étant donné une tâche à relire avec des tours restants, quand la personne écrit à l'agent, alors un tour reprend dans la même conversation, sur la même branche, la tâche repasse « En cours », le journal garde la demande, puis la tâche revient « À relire » (RF-TACH-10).
- ~~**CA-TACH-90** · [E7a](#e7a) · Étant donné une tâche à relire dont le budget ou les tours sont épuisés, quand la personne veut écrire à l'agent, alors la zone le dit et propose de les augmenter, dans les limites du dépôt, avant d'envoyer (RF-TACH-05, RF-TACH-10).~~ Retiré (16/11/2026, plus de budget : remplacé par CA-TACH-98).
- **CA-TACH-91** · [E7b](#e7b) · Étant donné la fenêtre de rejet avec un motif, quand la personne clique sur « Rejeter T-12 », alors la tâche passe « Rejetée », sort des tâches actives, le motif est gardé dans son journal et à la fin de son fil, sa branche reste dans le dépôt, et celles qui l'attendent échouent en cascade ; « Écrire à l'agent » ferme la fenêtre et place le curseur dans la zone de message (RF-TACH-03, RF-TACH-10).
- **CA-TACH-92** · [E13a](#e13a) · Étant donné une tâche En file, Bloquée, En attente d'une session, En cours ou À relire, quand la personne l'ouvre, alors le même écran s'affiche, à la disposition d'une session : le fil au centre, avec la consigne qui sera ou a été transmise en tête, et la tâche à droite ; avant le départ, le fil dit ce qu'elle attend et l'onglet Modifications est inactif (RF-TACH-02, RF-TACH-10).
- **CA-TACH-93** · [E13b](#e13b) · Étant donné une tâche du worker en échec, quand la personne ouvre son écran, alors la cause est dite en toutes lettres (quota de l’abonnement atteint, nombre de tours dépassé, erreur de l'agent, interruption ou session coupée), et le fil de sa session se termine par la ligne d'arrêt, à son heure (RF-TACH-08, RF-TACH-10).
- **CA-TACH-94** · [E13d](#e13d) · Étant donné une tâche du worker en cours, quand la personne ouvre son écran, alors le fil est en direct, « Modifier » a disparu, la zone de message est remplacée par « L'agent travaille seul » avec « Annuler la tâche », et le bloc « Ressources » donne le processeur et la mémoire de l'agent et la mémoire de chaque service, rapportés à leur plafond (RF-TACH-10, RF-CONT-13).
- **CA-TACH-95** · [E13a](#e13a) · Étant donné la session d'une tâche du worker, quand la personne l'ouvre depuis la vue d'ensemble ou l'historique, alors l'écran de la tâche s'ouvre ; une tâche en mode Ma session montre le fil de la session qui l'a prise (RF-TACH-10).

##### E5b, E6a, E7a, E8a, E13 · Quota de l'abonnement et plafond de tours

- **CA-TACH-96** · [E6a](#e6a) · Étant donné le mode Worker, quand la personne règle les garde-fous d'une tâche, alors elle peut restreindre les outils du dépôt sans les dépasser, choisir le modèle et l'effort, et le formulaire n'a ni budget ni tours ; il dit l'état du quota de l'abonnement de la tâche (« Abonnement pro : 5 h à 36 %, partira sous 50 % ») (RF-TACH-05).
- **CA-TACH-97** · [E7a](#e7a) · Étant donné la colonne de droite d'une tâche, quand la personne la lit, alors la consommation donne le coût estimé au tarif public, sans plafond, les tours sur le plafond (« 14 tours sur 200 ») et le quota de 5 h de son abonnement (RF-TACH-05).
- **CA-TACH-98** · [E7a](#e7a) · Étant donné une tâche à relire dont les tours atteignent le plafond, quand la personne veut écrire à l'agent, alors la zone le dit et propose de relever le plafond de cette tâche, dans la limite du dépôt (RF-TACH-05, RF-TACH-10).
- **CA-TACH-99** · [E5b](#e5b) · Étant donné un abonnement à 52 % de sa fenêtre de 5 h, au-dessus du seuil d'attente de 50 %, quand une tâche de cet abonnement est prête, alors le worker ne la lance pas, la file dit « Quota de l'abonnement : 5 h à 52 % » avec l'heure de reprise, et elle part dès que la fenêtre repasse sous le seuil ou se remet à zéro ; de même pour la semaine au-delà de 70 % (RF-TACH-05).
- **CA-TACH-100** · [E13b](#e13b) · Étant donné un agent du worker au travail, quand un tour signale l'abonnement au-delà d'un seuil d'arrêt (80 % de la fenêtre de 5 h ou 90 % de la semaine), alors l'agent s'arrête, la tâche passe En échec avec la cause « Quota de l'abonnement atteint : fenêtre de 5 h à 81 % », et sa relance attend que le quota repasse sous le seuil d'attente (RF-TACH-05, RF-TACH-08).
- **CA-TACH-101** · [E8a](#e8a) · Étant donné les droits, quand la personne lit le plafond de tours, alors il vaut 200 par défaut dans les réglages généraux, un dépôt peut le baisser sans le dépasser, et un agent qui l'atteint s'arrête avec « Nombre de tours atteint » (RF-TACH-05).
- **CA-TACH-102** · [E5b](#e5b) · Étant donné la file des tâches, quand la personne lit l'indicateur du worker, alors il montre aussi le quota de l'abonnement par défaut (« Abonnement pro · 5 h 36 % · semaine 14 % ») ; un abonnement jamais lu ne montre pas de pourcentage.

### <a id="33-projets-groupes-et-contexte"></a>3.3 Projets, groupes et contexte

#### Règles fonctionnelles de la fonctionnalité

- **RF-CONT-01** · **1. Chaque agent reçoit le contexte de son projet** au lancement : les instructions de « Tous les projets », celles de chacun des groupes du projet, puis les décisions acceptées du projet, qui l'emportent, et sa place dans l'architecture. Pour une session à plusieurs projets, le contexte de chaque projet est transmis, le projet principal d'abord. Les décisions seulement proposées ne sont pas transmises. Pour une session interactive, cela demande le suivi en direct, et le texte est limité à 10 000 caractères.
- **RF-CONT-02** · **2. Un agent propose, un humain décide** : un agent peut proposer une décision pendant son travail, jamais l'accepter, la modifier une fois acceptée ni changer un statut.
- **RF-CONT-03** · **3. Les socles s'empilent** · Retirée (17/11/2026) : les socles sont remplacés par les groupes et leurs instructions (règle 15 ; [E22](#e22a)).
- **RF-CONT-04** · **4.** Mise de côté avec les tâches (17/11/2026, DT-43) : elle réglait les liens vers les PR, tickets et pages de documentation joints à un travail.
- **RF-CONT-05** · **5.** Mise de côté avec les tâches (17/11/2026, DT-43) : elle gardait les accès aux intégrations dans Bosco, sans les transmettre aux agents.
- **RF-CONT-06** · **6. Une session en bac à sable tourne isolée** : dans un conteneur, avec sa copie du projet et un dossier personnel temporaire ; seule la branche se récupère.
- **RF-CONT-07** · **7. La sortie réseau suit une liste blanche** : l'agent ne joint que les domaines autorisés ; chaque refus est visible.
- **RF-CONT-08** · **8.** Mise de côté avec les tâches (17/11/2026, DT-43) : elle réglait les environnements de test jetables lancés pour un travail isolé.
- **RF-CONT-09** · **9. Contexte, instructions des groupes et isolation se règlent par toi seul** : aucune session ni aucun agent ne peut les modifier.
- **RF-CONT-10** · **10. Bosco garde les décisions** : elles s'y créent, s'y modifient et s'y acceptent, avec l'historique de chaque changement (auteur, date, note).
- **RF-CONT-11** · **11. Une décision acceptée se modifie avec une note, ou se remplace par une nouvelle** : ses versions précédentes restent lisibles, et le changement ne touche que les agents lancés ensuite.
- **RF-CONT-12** · **12.** Mise de côté avec les tâches (17/11/2026, DT-43) : elle fixait l'abonnement Claude du travail confié à Bosco en arrière-plan et son arrêt quand la limite est atteinte.
- **RF-CONT-13** · **13. Ce que Bosco fait tourner se voit et s'arrête** : les tours de sessions pilotées et les bacs à sable démarrés sont listés avec ce qu'ils consomment, par rapport à leur plafond ; Bosco ne lance rien à la main, il interrompt un tour après une confirmation qui dit ce que cela provoque.
- **RF-CONT-14** · **14.** Mise de côté avec les tâches (17/11/2026, DT-43) : elle permettait la lecture de Jira et de Confluence, sans écriture, par les agents de ce travail.
- **RF-CONT-15** · **15. Les instructions d'un groupe s'ajoutent au contexte de chacun de ses projets**, après celles de « Tous les projets » ; une décision acceptée du projet l'emporte sur une instruction, et le texte transmis le dit. Elles se règlent dans le groupe ([E22b](#e22b)).
- **RF-CONT-16** · **16. Un projet est un dossier où tu travailles** : un dépôt git où une session a tourné le devient de lui-même (règle 25, 18/11/2026, DT-47), et tu en ajoutes d'autres. Le plus souvent, c'est un dépôt git ; un dossier sans git est accepté, mais ses sessions ne tournent pas en bac à sable. Son nom est celui du dossier ; si un autre projet porte déjà ce nom, le dossier parent le précède (« clients/api »), puis un numéro en dernier recours (« api (2) ») ; le nom se change dans les réglages du projet.
- **RF-CONT-17** · **17. Les projets s'ajoutent en parcourant les dossiers du poste**, sans saisir de chemin : on part du dossier personnel et on coche un ou plusieurs dossiers. Seuls les noms de dossiers se voient, jamais les fichiers ; les dossiers cachés sont masqués. Cela se fait depuis le poste seulement.
- **RF-CONT-18** · **18. Une session se range dans le projet qui contient son dossier de travail** : le plus profond l'emporte, et un worktree va avec son projet d'origine. Hors de tout projet, elle se range sous « Hors projet », toujours visible. Les dossiers sans git où une session a tourné hors projet sont proposés en suggestions, à ajouter d'un clic ou à ignorer (un dépôt git devient un projet de lui-même, règle 25) ; jamais les dossiers temporaires (/tmp et ceux du système), le dossier personnel lui-même ni les dossiers de Bosco : leurs sessions restent sous « Hors projet », et ils s'ajoutent quand même à la main par le navigateur.
- **RF-CONT-19** · **19. Un groupe réunit des projets**, et un projet peut être dans plusieurs groupes. Il sert à filtrer et à regrouper la vue d'ensemble et l'historique, à démarrer une session sur ses projets (le projet principal en tête) et à transmettre des instructions à leurs agents. Il remplace les socles : « Tous les projets » remplace le socle commun.
- **RF-CONT-20** · **20. Les instructions d'un groupe s'ajoutent au contexte de chacun de ses projets**, après celles de « Tous les projets » ; une décision acceptée du projet l'emporte. Changer les instructions d'un groupe, ou ses projets quand il a des instructions, demande une confirmation qui compte les projets touchés ; les agents déjà lancés ne sont pas touchés.
- **RF-CONT-21** · **21. Retirer un projet ne touche à rien sur le poste** : ses sessions passent sous « Hors projet », ses décisions sont gardées et reviennent s'il est ajouté de nouveau, et il sort de ses groupes. Son dossier rejoint les dossiers ignorés, pour qu'une nouvelle session ne le fasse pas revenir ; « Ne plus ignorer » le rétablit. Supprimer un groupe ne retire aucun projet.
- **RF-CONT-22** · **22. Une nouvelle session reprend des valeurs par défaut pour son profil, ses autorisations, son modèle et son effort**, dans cet ordre : le choix de la session, le groupe choisi au démarrage, le projet principal, le profil réglé dans Bosco ([E4g](#e4a)), puis ce que dit le profil Claude Code ; pour le profil lui-même : la session, le groupe, le projet, le profil par défaut. Chaque champ dit d'où vient sa valeur (« défaut du groupe », « défaut du projet api-tarifs »), et Bosco garde ces réglages sans modifier le profil Claude Code. Sans valeur à aucun niveau, un bac à sable démarre en « Accepter les modifications ». « Où elle tourne » reprend le dernier choix du projet principal. L'ordre complet est la règle 16 de la fonctionnalité « Sessions » ; ils se règlent dans [E21a](#e21a) et [E22a](#e22a).
- **RF-CONT-23** · **23. Au passage à cette version**, chaque dépôt découvert et affiché devient un projet, et les dépôts masqués deviennent des suggestions ignorées. Le socle commun devient « Tous les projets » ; chaque socle partagé devient un groupe, dont les décisions deviennent les instructions, et les projets d'un socle qui en héritait rejoignent aussi le groupe parent. Une exception devient une décision ordinaire du projet.
- **RF-CONT-24** · **24. Projets et groupes se règlent par toi seul**, depuis le poste : le téléphone les lit, et peut démarrer une session avec un groupe.
- **RF-CONT-25** · **25. Chaque dépôt git où une session a tourné devient un projet** (18/11/2026, DT-47) : dès que Bosco lit la session, au démarrage, après une réinitialisation ou pendant qu'elle tourne, le dépôt (celui d'origine pour un worktree) rejoint la liste, non épinglé, sans groupe, avec les valeurs par défaut, et ses sessions s'y rangent. Jamais le dossier personnel lui-même, les dossiers temporaires, ceux de Bosco, un dossier ignoré ou un dépôt qui n'existe plus : leurs sessions restent « Hors projet ». Un dossier sans git reste une suggestion : en faire un projet rangerait sous lui tout ce qu'il contient. La barre latérale ne change pas : elle montre les projets épinglés et ceux qui ont une session ouverte ; « Tous les projets » et les listes de choix les montrent tous.

#### <a id="e20"></a>E20 · Projets

[specs](https://specs.bosco.suitebase.dev/ui/contexte/e20.html) · `contexte/e20.html` · implémentation : **Livré (Développé (jusqu'à feat/close-remaining-gaps) : E20a à E20d, puce « monodépôt » (pnpm-workspace.yaml, workspaces, turbo.json ou nx.json), choix du groupe dans le navigateur de dossiers, menu ⋯ avec Usage. Projets adoptés (feat/auto-projects, fpasquet/bosco#66) : chaque dépôt git d'une session devient un projet au démarrage, après une réinitialisation et à la lecture de chaque session ; les suggestions ne gardent que les dossiers sans git encore présents.)**

##### <a id="e20a"></a>E20a · Projets : liste, suggestions et groupes

Les dossiers que tu as choisis pour Bosco, les groupes qui les réunissent et les dossiers proposés d'après tes sessions. C'est la page « Tous les projets » : elle remplace l'onglet « Projets » des Réglages et les dépôts découverts tout seuls.

- **Depuis** « Tous les projets » dans la barre latérale · l'onglet Projets du téléphone · le fil d'Ariane « Projets » d'une page de projet ([E21c](#e21c))
- **Ensuite** [E20b](#e20b) avec « Ajouter des projets » · [E21c](#e21c) en cliquant sur un projet · [E22d](#e22d) en cliquant sur un groupe · [E22c](#e22c) avec « Nouveau groupe »

Règles de l'écran :

1. Les projets sont les dépôts git où une session a tourné, adoptés d'eux-mêmes (règle 25), et les dossiers que tu as ajoutés (règle 16). Un dossier sans git est accepté et porte la mention « sans git » ; ses sessions ne tournent pas en bac à sable. Un monodépôt (creneaux, sejours, maison) est un seul projet, repéré par sa puce « monodépôt » : ses paquets sont des sous-dossiers. « Ajouter des projets », dans l'en-tête, ouvre le navigateur de dossiers, comme le ＋ de l'intitulé « Projets » de la barre latérale.
2. Une session se range dans le projet qui contient son dossier de travail ; si aucun ne le contient, elle se range sous « Hors projet », ligne toujours visible, qui ne s'ouvre pas comme un projet (règle 18). Dans la barre latérale, « Hors projet » reste sous les projets.
3. Les suggestions sont les dossiers sans git où une session a tourné hors de tes projets ; un dépôt git n'y figure pas, il devient un projet. « Ignorés » garde aussi les dossiers des projets retirés. « Ajouter » en fait un projet sans groupe ; « Ignorer » cesse de proposer ce dossier, qu'on retrouve ensuite par un lien « Ignorés · 1 ».
4. Les groupes réunissent des projets (règle 19) : un projet peut être dans plusieurs groupes. « Nouveau groupe », dans l'en-tête, comme le ＋ de l'intitulé « Groupes » de la barre latérale, ouvre la création ([E22c](#e22c)). « Tous les projets » contient toujours les 15 projets et n'a que des instructions. Un groupe masqué de la barre latérale garde l'icône d'un œil barré.
5. Au passage à cette version, chaque dépôt affiché est devenu un projet et chaque socle partagé un groupe (règle 23) : le compte de 15 projets reprend les dépôts qui étaient affichés. La barre latérale, elle, ne montre que les projets épinglés ou qui ont une session ouverte.
6. Un clic sur un projet ouvre sa page ([E21c](#e21c)), un clic sur un groupe ouvre la sienne ([E22d](#e22d)) ; la ligne « Tous les projets » de la barre latérale est active ici. Ajouter des projets et créer un groupe valent tout de suite et se font par toi seul (règle 24).

**Mobile** : c'est l'onglet « Projets » du téléphone, à la racine et non un écran poussé : les projets avec leurs groupes en petit, puis les groupes, en lecture seule ; un projet s'ouvre sur sa page, et le bandeau « Modifiable depuis le poste » explique ce qui reste réservé au poste.

##### <a id="e20b"></a>E20b · Ajouter des projets : navigateur de dossiers

Une fenêtre qui parcourt les dossiers du poste : on coche un ou plusieurs dossiers, avec un groupe facultatif, et Bosco en fait des projets.

- **Depuis** [E20a](#e20a) avec « Ajouter des projets » · le ＋ de l'intitulé « Projets » de la barre latérale · [E20c](#e20c) · [E22a](#e22a) avec « Parcourir les dossiers… »
- **Ensuite** [E20a](#e20a) après « Ajouter 2 projets », avec les nouveaux projets dans la liste

Règles de l'écran :

1. Le navigateur part du dossier personnel, ou du dernier dossier ouvert. Le fil d'Ariane et « Dossier parent » remontent d'un cran. Seuls les dossiers s'affichent, jamais les fichiers, et les dossiers cachés sont masqués : on ne saisit aucun chemin (règle 17).
2. Entrer dans un dossier garde la sélection. Un dossier déjà ajouté est grisé et coché. Un dossier situé dans un projet déjà ajouté peut être ajouté à son tour, par exemple un sous-projet d'un monodépôt : la session se range alors dans le plus profond (règle 18).
3. Chaque dossier porte la mention « git » quand c'est un dépôt git. Un dossier sans git est accepté, avec l'avertissement « pas de bac à sable » : ses sessions tournent seulement sur le poste. La mention « suggestion » marque un dossier où une session a déjà tourné.
4. Le lien « Cocher les 2 dépôts git non ajoutés de ce dossier » coche d'un coup les dépôts git qui ne sont pas encore des projets.
5. Le groupe est facultatif : « Aucun groupe » par défaut. Ajouter range aussitôt les sessions déjà lues de ces dossiers, qui quittent « Hors projet ».

**Mobile** : pas de navigateur de dossiers : l'écran « Projets » en lecture seule porte un encart « Ajouter des projets se fait depuis le poste ».

##### <a id="e20c"></a>E20c · Aucun projet encore

Le premier lancement, après le choix des profils, ou le passage à cette version sans aucun dépôt affiché : rien n'est rangé tant qu'aucun projet n'est choisi, et Bosco propose les dossiers où des sessions ont déjà tourné.

- **Depuis** le premier lancement, après le choix des profils ([E4a](#e4a)) · « Tous les projets » dans la barre latérale quand il n'y a aucun projet
- **Ensuite** [E20b](#e20b) avec « Ajouter des projets » · [E20a](#e20a) après « Ajouter 5 projets »

Règles de l'écran :

1. Cet état ne se voit plus que sans aucun dépôt git parmi les sessions lues : un dépôt devient un projet de lui-même (règle 25, 18/11/2026). Aucune session n'est perdue : la vue d'ensemble range les autres sous « Hors projet » (règle 18), et elles rejoignent leur projet dès qu'il est ajouté.
2. Les suggestions viennent des sessions déjà lues par Bosco : les dossiers les plus actifs viennent en premier, avec leur nombre de sessions.
3. Les cases sont pré-cochées pour les dépôts git dont une session date de moins de 7 jours ; un dossier sans git ne l'est jamais. « Ajouter 5 projets » les ajoute d'un coup, sans groupe.
4. Tout se fait depuis le poste : sur le téléphone, l'onglet Projets se lit et renvoie au poste (règle 24).

**Mobile** : même état vide, en lecture seule : les suggestions sont listées sans case, et un encart renvoie au poste pour les ajouter.

##### <a id="e20d"></a>E20d · Menu d'actions d'un projet

Le bouton ⋯ à droite de chaque projet et de chaque groupe de la barre latérale ouvre ses actions, sans quitter la page où l'on est. Ici, le menu d'api-tarifs ouvert depuis la vue d'ensemble.

- **Depuis** le bouton ⋯ d'un projet ou d'un groupe de la barre latérale, de n'importe quelle page · le bouton ⋯ de l'en-tête d'une page de projet ([E21c](#e21c)) ou de groupe ([E22d](#e22d)) · l'onglet Projets du téléphone
- **Ensuite** [E16a](#e16a) avec « Nouvelle session dans api-tarifs » · [E21c](#e21c) avec « Sessions » · [E9a](#e9a) avec « Contexte » · [E21a](#e21a) avec « Réglages » · [E21b](#e21b) avec « Retirer le projet… » · [E22d](#e22d) avec le menu d'un groupe

Règles de l'écran :

1. Chaque projet et chaque groupe de la barre latérale a un bouton ⋯, tout à droite de sa ligne, après son compteur. Il reste discret : il apparaît sur la ligne active, au survol et au focus clavier (Tab, puis Entrée ou Espace ouvre le menu ; Échap le ferme). Un clic sur le reste de la ligne ouvre la page du projet ou du groupe, pas ce menu. Tant que le menu est ouvert, la ligne du projet reste en surbrillance, ⋯ enfoncé.
2. Les actions d'un projet : « Nouvelle session dans api-tarifs » (le formulaire s'ouvre avec le projet choisi), « Sessions », « Contexte » (avec le compteur des décisions à valider) et « Réglages » ouvrent les onglets de sa page ; « Usage » ouvre la page Usage filtrée sur ce projet ([E23a](#e23a)) ; « Ajouter à un groupe » ouvre un sous-menu des groupes, avec « Nouveau groupe… » ; « Désépingler de la barre latérale » ; « Retirer le projet… » en rouge, qui ouvre la confirmation d'E21b. La liste est appelée à s'allonger.
3. Le menu d'un groupe : « Nouvelle session dans ce groupe », « Sessions », « Instructions », « Usage », « Réglages », « Masquer de la barre latérale » et « Supprimer le groupe… » en rouge. Supprimer un groupe ne retire aucun projet (règle 21).
4. Les boutons ＋ des intitulés : celui de « Projets » ouvre le navigateur de dossiers ([E20b](#e20b)), celui de « Groupes » ouvre « Nouveau groupe » ([E22c](#e22c)).
5. La barre latérale ne montre que les projets épinglés et ceux qui ont une session ouverte, puis « Tous les projets » ([E20a](#e20a)), qui les liste tous. Un projet qu'on vient d'ajouter n'est pas épinglé : il y apparaît dès qu'il a une session ouverte, et s'épingle par ce menu. Le projet dont la page est ouverte y apparaît aussi le temps de la visite, ligne active. « Hors projet » ouvre « Tous les projets » sur sa section « Hors projet ». « Désépingler » ne retire rien : le projet quitte seulement la barre latérale, tant qu'aucune session n'y est ouverte.

**Mobile** : l'onglet « Projets » ([E20a](#e20a)) ouvre une feuille du bas sur un projet : « Nouvelle session », « Sessions », « Contexte » et « Réglages » (en lecture seule). Ni retrait ni ajout à un groupe depuis le téléphone (règle 24).

#### <a id="e10"></a>E10 · Liens d'une tâche

[specs](https://specs.bosco.suitebase.dev/ui/contexte/e10.html) · `contexte/e10.html` · implémentation : **Écart (Mis de côté avec les tâches (DT-40, DT-43) : à reprendre sur un bac à sable de session (DT-37).)**

##### <a id="e10b"></a>E10b · Liens d'une tâche

Les décisions, tickets, pages et PR liés à une tâche, ajoutés en collant une adresse. Bosco reconnaît le service, lit le titre et l'état d'une PR ou d'une page, puis transmet le tout à l'agent avec sa consigne ; les tickets Jira et les pages Confluence, l'agent les lit lui-même.

- **Depuis** [E7a](#e7a) (revue de T-12)
- **Ensuite** [E7a](#e7a) une fois le lien ajouté · [E11b](#e11b) avec « Non rafraîchi »

Règles de l'écran :

1. On colle une adresse : tout lien est accepté, ceux de GitHub, Jira et Confluence sont reconnus automatiquement et le service s'affiche avant l'ajout (règle 4). Une adresse non reconnue s'ajoute aussi, avec le titre de la page seulement.
2. Pour un lien GitHub, Bosco affiche les informations lues : titre, état, auteur, et l'heure de la dernière lecture, relues toutes les heures. Un ticket Jira est reconnu à son adresse (un site *.atlassian.net, /browse/CLÉ) : Bosco n'en garde que la clé et le marque « Lu par l'agent », sans titre ni état.
3. Une page Confluence est reconnue à son adresse (/wiki/) : son titre est tiré de l'adresse quand elle le contient, sinon c'est l'adresse qui s'affiche. Bosco ne la lit pas ; l'agent du worker la lit par ton connecteur Atlassian de claude.ai si la lecture est activée ([E11b](#e11b), règle 14). Un lien GitHub dont la connexion est en erreur reste dans la liste, signalé « Non rafraîchi », avec ses dernières informations connues, et un renvoi au compte GitHub par défaut ([E11b](#e11b)), dont la liste dit si GitHub CLI est connecté. Les liens sont relus toutes les heures, sans action à mener.
4. L'agent reçoit les liens avec sa consigne : titre, état et adresse. Il ne reçoit ni le contenu des pages ni les accès aux intégrations de Bosco (règles 1 et 5) ; il lit lui-même les tickets Jira et les pages Confluence, liés ou cités, si la lecture est activée (règle 14).
5. Les liens s'ajoutent de la même façon sur une session ou sur une décision ; ce panneau ne concerne que la tâche. Retirer un lien (croix) ne le supprime que de cette tâche.

**Mobile** : feuille modale en bas de l'écran, au-dessus de la revue de la tâche. Le bouton « Ajouter » est pleine largeur (44 px) ; le retrait d'un lien se fait sur le poste, ainsi que la pastille 5.

#### <a id="e21"></a>E21 · Page d'un projet

[specs](https://specs.bosco.suitebase.dev/ui/contexte/e21.html) · `contexte/e21.html` · implémentation : **Livré (Développé (feat/navigation-by-place, feat/multi-project-sessions, feat/session-defaults) : page d'un projet (Sessions, Contexte, Réglages), « Aussi dans ce projet », domaines du projet, valeurs par défaut des sessions. Accepté : les menus des valeurs par défaut n'ont pas d'icône, les modes en ont dans la zone de message et E4g. Retirer un projet ignore son dossier, et la confirmation le dit (feat/auto-projects, fpasquet/bosco#66).)**

##### <a id="e21c"></a>E21c · Page d'un projet : sessions

Le premier onglet de la page d'un projet, ici creneaux : ses sessions, son bandeau T'attend et ses indicateurs. Il remplace la vue d'ensemble filtrée par dépôt (E1c, retiré) : on arrive sur une page qui dit où l'on est, et non sur un filtre.

- **Depuis** le nom du projet dans la barre latérale · « Tous les projets » ([E20a](#e20a)) · le fil d'Ariane d'une session ([E2a](#e2a)) · « Sessions » du menu ⋯ ([E20d](#e20d))
- **Ensuite** [E3a](#e3a) via « Voir l'historique » · [E2b](#e2b) et [E2a](#e2a) au clic sur une session · [E9a](#e9a) avec l'onglet Contexte · [E21a](#e21a) avec l'onglet Réglages · [E16a](#e16a) avec « Nouvelle session »

Règles de l'écran :

1. On arrive ici par le nom du projet dans la barre latérale, par « Tous les projets », par le fil d'Ariane d'une session (« Projets › creneaux ») ou par le menu ⋯ : dans tous les cas, la page dit sa place (« Projets › creneaux ») et la ligne du projet est active dans la barre latérale. Sessions est l'onglet par défaut ; le compteur de « Contexte » apparaît quand une décision attend ta validation (aucune ici).
2. Le bandeau T'attend et les indicateurs ne comptent que les sessions de ce projet, avec les mêmes boutons et les mêmes règles que la vue d'ensemble (règles 3 et 4 de la fonctionnalité « Sessions ») ; le coût du jour reste estimé (règle 5 de la fonctionnalité « Sessions »), terminées comprises. Les sessions terminées aujourd'hui, des plus récentes aux plus anciennes, mènent à l'historique déjà filtré sur le projet ([E3a](#e3a)).
3. La colonne « Dossier » indique le sous-dossier où tourne la session : utile pour un monodépôt, où plusieurs paquets vivent côte à côte. Il n'y a pas d'intertitre de projet, puisqu'il n'y en a qu'un.
4. « Aussi dans ce projet » liste les sessions à plusieurs projets dont creneaux est un projet ajouté, et non le principal : elles comptent une seule fois, dans la page de leur projet principal, dont le nom suit la session avec le nombre de projets ajoutés ([E2k](#e2k)). La ligne n'apparaît que s'il y en a.
5. « Nouvelle session » part de ce projet : le formulaire s'ouvre avec creneaux déjà choisi ([E16a](#e16a)). Le bouton ⋯ à côté ouvre le même menu que dans la barre latérale ([E20d](#e20d)).

**Mobile** : écran poussé « creneaux », ouvert depuis l'onglet Projets, avec les onglets Sessions | Contexte | Réglages en haut. Le bandeau et la liste suivent la vue d'ensemble du téléphone, avec « Nouvelle session » en pleine largeur ; seules les deux dernières terminées sont montrées avant le lien vers l'historique.

##### <a id="e21a"></a>E21a · Réglages d'un projet

L'onglet « Réglages » de la page d'un projet : son identité, ses groupes, les valeurs par défaut de ses sessions (profil, autorisations, modèle, effort, lieu d'exécution) et ses domaines pour le bac à sable. Les sessions et le contexte ont chacun leur onglet.

- **Depuis** l'onglet Réglages de la page d'un projet, ouverte par son nom dans la barre latérale ou par « Tous les projets » ([E20a](#e20a)) · « Réglages » du menu ⋯ ([E20d](#e20d)) · les onglets [E21c](#e21c) et [E9a](#e9a)
- **Ensuite** [E21b](#e21b) avec « Retirer le projet » · [E21c](#e21c) avec l'onglet Sessions · [E9a](#e9a) avec l'onglet Contexte · [E16a](#e16a) avec « Nouvelle session » · [E22b](#e22b) en ajoutant le projet à un groupe qui a des instructions

Règles de l'écran :

1. L'en-tête est celui de toute page de projet : fil d'Ariane « Projets › api-tarifs », nom, chemin et branche, puce « git » (absente d'un dossier sans git), « Nouvelle session » et le menu ⋯ ([E20d](#e20d)). Les onglets sont Sessions ([E21c](#e21c)), Contexte ([E9a](#e9a), avec le compteur des décisions proposées par un agent qui attendent ta validation) et Réglages, celui-ci.
2. Un projet peut être dans plusieurs groupes. « Ajouter à un groupe » ouvre un menu des autres groupes, avec « Nouveau groupe… ». Ajouter le projet à un groupe qui a des instructions demande la confirmation d'E22b.
3. Ce sont les valeurs par défaut d'une nouvelle session dans ce projet (règle 22). Chaque ligne a un sélecteur dont la première option est « Hériter » : la valeur vient alors du profil, et la ligne dit d'où (« défaut du profil pro »). Ici, Modèle et Effort sont réglés pour le projet. L'ordre complet est celui de la règle 16 de la fonctionnalité « Sessions » ; un groupe choisi au démarrage l'emporte sur le projet. « Où elle tourne » reprend le dernier choix fait ici, et le bac à sable est grisé, avec sa raison, pour un projet sans git. La branche de départ est celle que le bac à sable copie.
4. Les domaines du projet s'ajoutent à la liste générale du bac à sable (E11a) pour ses sessions. Une session sur plusieurs projets réunit ceux de tous ses projets.
5. « Retirer le projet » est volontairement discret : il ouvre la confirmation d'E21b.

**Mobile** : écran poussé « api-tarifs », ouvert depuis l'onglet Projets, avec les onglets Sessions | Contexte | Réglages en haut ; les cartes se lisent sans bouton de modification, et « Nouvelle session » reste possible.

##### <a id="e21b"></a>E21b · Retirer le projet

La confirmation avant de retirer un projet de Bosco : elle dit ce qui change et rappelle que rien n'est supprimé sur le poste.

- **Depuis** [E21a](#e21a) avec « Retirer le projet » · « Retirer le projet… » du menu ⋯ ([E20d](#e20d))
- **Ensuite** [E20a](#e20a) après « Retirer le projet », avec le projet en suggestion

Règles de l'écran :

1. Retirer un projet ne touche à rien sur le poste (règle 21) : ses sessions passent sous « Hors projet » et ses décisions sont gardées, elles reviennent si le projet est ajouté de nouveau.
2. Le projet sort de ses groupes. Si c'était le projet principal d'un groupe, le suivant le devient, et la ligne le dit (ici, creneaux dans Club des Trois Lacs).
3. Une session pilotée par Bosco qui tourne encore dans ce projet empêche de le retirer : le bouton est grisé et une ligne en donne la raison. Il n'y en a pas dans cet exemple.
4. Le dossier reste sur le poste et rejoint les dossiers ignorés (règle 21, 18/11/2026) : une nouvelle session ne le fait pas revenir. « Ne plus ignorer », dans « Tous les projets », le rétablit.

**Mobile** : pas de retrait depuis le téléphone (règle 24) : la maquette est celle d'E21a en lecture seule, sans la zone « Retirer le projet », et le menu ⋯ du téléphone n'a pas cette action.

#### <a id="e22"></a>E22 · Page d'un groupe

[specs](https://specs.bosco.suitebase.dev/ui/contexte/e22.html) · `contexte/e22.html` · implémentation : **Livré (Développé (jusqu'à feat/close-remaining-gaps) : instructions, réglages avec valeurs par défaut des sessions, nouveau groupe, aperçu, « Parcourir les dossiers… » qui ajoute au groupe.)**

##### <a id="e22d"></a>E22d · Page d'un groupe : sessions

Le premier onglet de la page d'un groupe, ici Club des Trois Lacs : les sessions de tous ses projets réunies, avec leur projet en colonne. Il remplace le filtre par groupe de la vue d'ensemble : on arrive sur la page du groupe, qui dit où l'on est.

- **Depuis** le nom du groupe dans la barre latérale · le menu ⋯ du groupe, « Sessions » ([E20d](#e20d)) · la page des groupes, « Tous les projets » ([E20a](#e20a)) · [E1g](#e1g) en cliquant sur un groupe
- **Ensuite** [E2b](#e2b) et [E2a](#e2a) au clic sur une session · [E21c](#e21c) au clic sur un projet · [E16c](#e16c) avec « Nouvelle session dans ce groupe » · [E22b](#e22b) avec l'onglet Instructions · [E22a](#e22a) avec l'onglet Réglages

Règles de l'écran :

1. Les sessions de tous les projets du groupe, une fois chacune : une session à plusieurs projets ne figure qu'une fois, même si plusieurs de ses projets sont dans le groupe. Le bandeau T'attend et les indicateurs ne comptent que ces sessions, avec les mêmes boutons et les mêmes règles que la vue d'ensemble (règles 3 et 4 de la fonctionnalité « Sessions ») ; le coût du jour (3,15 $) reste estimé.
2. La colonne « Projet » indique le projet principal de la session, suivi du nombre de projets ajoutés (« api-tarifs +2 », [E2k](#e2k)) ; un clic sur le nom ouvre la page de ce projet ([E21c](#e21c)).
3. « Nouvelle session dans ce groupe » ouvre le formulaire avec le groupe déjà choisi et son projet principal en tête ([E16c](#e16c)). Cette action est aussi possible depuis le téléphone.
4. On arrive ici par le nom du groupe dans la barre latérale, par le menu ⋯ du groupe, ou par « Tous les projets » ; dans tous les cas la page dit sa place (« Groupes › Club des Trois Lacs ») et la ligne du groupe est active dans la barre latérale. Un groupe masqué de la barre latérale s'ouvre depuis « Tous les projets ».

**Mobile** : écran poussé « Club des Trois Lacs », ouvert depuis l'onglet Projets, avec les onglets Sessions | Instructions | Réglages en haut. Le bandeau T'attend garde ses boutons ; la liste donne le projet sous le titre de chaque session.

##### <a id="e22a"></a>E22a · Réglages d'un groupe

L'onglet « Réglages » de la page d'un groupe : son nom, ses projets dans l'ordre (le principal en tête), les valeurs par défaut de ses sessions (profil, autorisations, modèle, effort) et sa présence dans la barre latérale. Les sessions et les instructions ont chacune leur onglet.

- **Depuis** « Tous les projets » ([E20a](#e20a)) en cliquant sur un groupe · le nom du groupe dans la barre latérale, puis l'onglet Réglages · « Réglages » du menu ⋯ ([E20d](#e20d)) · [E21a](#e21a) en cliquant sur un groupe du projet
- **Ensuite** [E16c](#e16c) avec « Nouvelle session dans ce groupe » · [E22d](#e22d) avec l'onglet Sessions · [E22b](#e22b) avec l'onglet Instructions · [E20b](#e20b) avec « Parcourir les dossiers… »

Règles de l'écran :

1. Un groupe réunit des projets, dans un ordre (règle 19). Le projet principal, marqué d'une étoile, est le dossier de travail des sessions démarrées avec le groupe (règle 14 de la fonctionnalité « Sessions ») ; « Définir comme principal » le change. « Ajouter des projets » propose les projets connus, puis « Parcourir les dossiers… » (E20b).
2. Ces valeurs s'appliquent à une nouvelle session démarrée avec ce groupe et l'emportent sur celles des projets du groupe (règle 22 ; ordre complet : règle 16 de la fonctionnalité « Sessions »). Ici, le profil pro et le mode « Approuver pour moi » sont réglés pour le groupe ; Modèle et Effort héritent, et chaque ligne dit d'où vient sa valeur (« défaut du projet principal »). La première option de chaque sélecteur est « Hériter ».
3. Un groupe masqué de la barre latérale reste utilisable depuis « Tous les projets » et dans les filtres ; seule sa ligne de la barre latérale disparaît.
4. « Nouvelle session dans ce groupe » ouvre le formulaire de nouvelle session avec ce groupe déjà choisi ; le bouton ⋯ à côté ouvre le menu du groupe ([E20d](#e20d)). Cette action est aussi possible depuis le téléphone.
5. Supprimer un groupe ne retire aucun projet (règle 21) : ils restent dans Bosco, avec leurs sessions et leurs décisions.
6. Ajouter ou retirer un projet d'un groupe qui a des instructions demande une confirmation qui compte les projets touchés (règle 20), comme dans E22b.

**Mobile** : écran poussé en lecture seule, avec « Nouvelle session dans ce groupe » en pleine largeur en tête : démarrer une session avec un groupe est permis sur le téléphone.

##### <a id="e22b"></a>E22b · Instructions d'un groupe et confirmation

L'onglet « Instructions » d'un groupe : le texte transmis aux agents de tous ses projets, l'ordre dans lequel il arrive, et la confirmation avant d'enregistrer, qui compte les projets touchés.

- **Depuis** [E22a](#e22a) avec l'onglet Instructions · « Instructions » du menu ⋯ d'un groupe ([E20d](#e20d)) · [E22d](#e22d) · [E21a](#e21a) en ajoutant le projet à un groupe qui a des instructions
- **Ensuite** [E9f](#e9f) avec « Aperçu du texte transmis » · [E22a](#e22a) après « Enregistrer »

Règles de l'écran :

1. Les instructions sont un texte libre, une consigne par ligne : c'est ce qui remplace les décisions des socles. Elles sont transmises aux agents de chacun des projets du groupe.
2. L'ordre du texte transmis à un agent d'api-tarifs : les instructions de « Tous les projets », celles de chacun de ses groupes, puis les décisions acceptées du projet, qui l'emportent en cas de conflit (règle 20). « Aperçu du texte transmis » ouvre l'aperçu d'E9f.
3. Enregistrer demande une confirmation qui compte les projets touchés. Elle précise que les agents déjà lancés ne sont pas touchés : ils gardent le contexte reçu au départ.
4. « Tous les projets » a le même onglet « Instructions », sans autres réglages : il contient toujours tous les projets et n'apparaît pas dans la barre latérale.
5. Aucune session ni aucun agent ne modifie ces instructions : elles se règlent par toi seul, depuis le poste (règle 24).

**Mobile** : les instructions se lisent (texte), avec la mention « Modifiable depuis le poste ».

##### <a id="e22c"></a>E22c · Nouveau groupe

La fenêtre de création d'un groupe : un nom, une description facultative et les projets qu'il réunit.

- **Depuis** [E20a](#e20a) avec « Nouveau groupe » · le ＋ de l'intitulé « Groupes » de la barre latérale · [E21a](#e21a) avec « Nouveau groupe… » dans le menu « Ajouter à un groupe » (aussi dans [E20d](#e20d))
- **Ensuite** [E22a](#e22a) après « Créer le groupe »

Règles de l'écran :

1. Le nom est unique : s'il existe déjà, la création est refusée avec le message « Un groupe porte déjà ce nom. », sous le champ.
2. Les projets cochés forment le groupe ; le premier coché est le projet principal, ce que l'aide rappelle. Seuls les projets déjà ajoutés sont listés : un nouveau dossier s'ajoute d'abord par E20b.
3. Un groupe créé n'a pas d'instructions : rien ne change pour les agents de ses projets tant que tu n'en écris pas (E22b).
4. Le nouveau groupe est affiché dans la barre latérale par défaut ; ce réglage se change dans ses réglages (E22a).

**Mobile** : renvoi au poste : l'écran « Projets » en lecture seule, avec un encart « Créer un groupe se fait depuis le poste ».

#### <a id="e9"></a>E9 · Contexte d'un projet

[specs](https://specs.bosco.suitebase.dev/ui/contexte/e9.html) · `contexte/e9.html` · implémentation : **Livré (Développé (jusqu'à feat/close-remaining-gaps) : instructions des groupes à la place des socles ; contexte transmis au lancement d'une session pilotée, sur le poste comme en bac à sable, celui de chaque projet, le principal d'abord ; auteur d'une décision proposée nommé avec un lien vers sa session, retrouvée comme la plus récemment active dans le dossier de l'appel ; notification « Décision proposée », sans réglage par type ; partie changée surlignée sous le champ. Accepté : sur le téléphone, les blocs ne se replient pas.)**

##### <a id="e9a"></a>E9a · Contexte d'un projet

Tout ce que reçoit un agent au lancement dans un projet : les instructions de « Tous les projets » et de ses groupes, les décisions acceptées du projet, qui l'emportent, et sa place dans l'architecture. C'est l'onglet « Contexte » de la page du projet. Les décisions proposées par un agent attendent ta validation avant d'être transmises.

- **Depuis** l'onglet « Contexte » de la page d'un projet, ouverte par son nom dans la barre latérale (le compteur « 1 » indique une décision à valider) · « Contexte » du menu ⋯ ([E20d](#e20d)) · les onglets [E21c](#e21c) et [E21a](#e21a) · une notification de décision proposée
- **Ensuite** [E9b](#e9b) avec « Examiner » · [E9c](#e9c) avec « Nouvelle décision » · [E9d](#e9d) en ouvrant une décision · [E9f](#e9f) avec « Aperçu du texte transmis » · [E22b](#e22b) avec « Modifier » les instructions d'un groupe

Règles de l'écran :

1. Les décisions acceptées d'api-tarifs sont transmises à chaque agent au lancement, après les instructions des groupes, et la place du projet dans l'architecture suit (règle 1). Une décision ne nomme pas l'instruction qu'elle remplace : toutes les décisions du projet l'emportent sur les instructions des groupes, et le texte transmis le dit. Ouvrir une ligne affiche la décision, ses versions et ses liens ([E9d](#e9d)).
2. Les instructions viennent des groupes du projet : d'abord « Tous les projets », qui contient toujours tous les projets, puis chacun de ses groupes (règles 1 et 15). Elles se lisent ici et s'écrivent dans le groupe : « Modifier » ouvre ses instructions ([E22b](#e22b)). Une décision acceptée du projet l'emporte sur les instructions des groupes, sans nommer celle qu'elle remplace, et le texte transmis le dit.
3. Une décision seulement proposée n'est pas transmise : un agent propose, un humain décide (règle 2). Le bandeau n'apparaît que s'il y a des décisions à valider ; son compteur est repris sur l'onglet « Contexte » de la page du projet ; une décision proposée par un agent arrive aussi en notification. « Examiner » ouvre la décision ([E9b](#e9b)).
4. L'architecture dit ce que le projet appelle et qui l'appelle, pour que l'agent mesure l'effet de ses changements sur les autres projets.
5. « Aperçu du texte transmis » montre exactement le texte que lira l'agent au prochain lancement, décisions écartées et proposées exclues ([E9f](#e9f)).
6. Les décisions sont gérées dans Bosco : « Nouvelle décision » ouvre [E9c](#e9c), et chaque changement garde son auteur et sa date (règle 10). Cet écran se règle par toi seul, aucune session ni aucun agent ne peut le modifier (règle 9). Il n'y a plus de choix du projet : on arrive ici par l'onglet Contexte de la page du projet, par « Contexte » de son menu ⋯, ou depuis la notification d'une décision proposée. Quand le projet n'a aucune décision, l'écran le dit (« Aucune décision pour api-tarifs : elles arrivent proposées par un agent, ou écrites ici. ») et propose « Nouvelle décision ».

**Mobile** : écran poussé « api-tarifs » depuis la liste des projets, onglets Sessions | Contexte | Réglages. Le bandeau de la décision à valider passe en tête ; chaque bloc est repliable, seul le premier est ouvert.

##### <a id="e9b"></a>E9b · Décision proposée par un agent, à valider

Une décision écrite par l'agent de la session « Monter TypeScript en version 6 » (en bac à sable) pendant son travail. Elle n'est transmise à personne tant que tu ne l'as pas acceptée, modifiée ou refusée.

- **Depuis** [E9a](#e9a) avec « Examiner »
- **Ensuite** [E9a](#e9a) une fois acceptée ou refusée · [E2a](#e2a) avec le lien vers la session

Règles de l'écran :

1. Seul un humain accepte : l'agent propose, il ne peut ni accepter sa décision, ni la modifier une fois acceptée (règle 2). « Accepter » enregistre la décision comme acceptée et ramène au contexte du projet ([E9a](#e9a)), où le bandeau disparaît.
2. La décision garde le format habituel des décisions : contexte, décision, conséquences, alternatives écartées. « Modifier avant d'accepter » rouvre ces champs ; la version acceptée est celle que tu as relue.
3. Une fois acceptée, la décision est transmise au lancement des prochains agents d'api-tarifs. Les agents déjà en cours ne la reçoivent pas (règle 1).
4. « Refuser » (avec un motif facultatif) passe la décision à « Refusée » : elle n'est jamais transmise et l'agent n'est pas relancé. Le motif est conservé avec la décision.
5. La décision est gardée dans Bosco avec son historique : auteur (l'agent de la session « Monter TypeScript en version 6 »), date de proposition, puis ta validation. Bosco ne garde pas de copie à part.

**Mobile** : écran poussé, sections repliables (Contexte et Décision ouvertes), barre basse « Refuser » / « Accepter » en 44 px. « Modifier avant d'accepter » et le motif de refus se font sur le poste.

##### <a id="e9c"></a>E9c · Nouvelle décision

Bosco est le seul endroit où vivent les décisions : on les écrit ici, pour un projet. Une décision acceptée part dans le contexte des prochains agents.

- **Depuis** [E9a](#e9a) avec « Nouvelle décision »
- **Ensuite** [E9a](#e9a) après « Accepter la décision » ou « Garder en proposition »

Règles de l'écran :

1. Une décision porte sur un projet : « Porte sur » propose tous les projets, même ceux qui n'ont encore aucune décision, et part du projet dont on vient (la page [E9a](#e9a)). Il n'y a plus de décision de socle : ce qui vaut pour plusieurs projets s'écrit en instructions dans un groupe ([E22b](#e22b)).
2. Même format que les décisions proposées par un agent ([E9b](#e9b)). Titre, contexte et décision sont obligatoires.
3. Une décision acceptée du projet l'emporte sur les instructions de ses groupes : il n'y a rien à relier, le champ « Fait exception à » est retiré. Le texte transmis l'indique aux agents (règle 15, [E9f](#e9f)).
4. Une décision acceptée se modifie ou se remplace ensuite depuis [E9a](#e9a), sans perdre ses versions précédentes (règle 10). « Garder en proposition » la laisse hors du contexte transmis (règle 1).
5. Écrire une décision demande un clavier : le mobile renvoie vers le poste.

##### <a id="e9d"></a>E9d · Décision acceptée et historique

Une décision acceptée se lit avec ses versions successives et ses liens. Elle se modifie avec une note, se remplace par une nouvelle décision ou s'abandonne, sans jamais perdre ce qui a été décidé avant.

- **Depuis** [E9a](#e9a) en ouvrant une ligne de décision
- **Ensuite** [E9e](#e9e) avec « Modifier » · [E9c](#e9c) avec « Remplacer »

Règles de l'écran :

1. Chaque changement crée une version qui garde son auteur, sa date et sa note ; la version 1 reste lisible à côté de la version actuelle (règle 11). Choisir une version l'affiche dans le corps de la page.
2. « Modifier » corrige le texte de la décision ([E9e](#e9e)) ; « Remplacer » en écrit une nouvelle ([E9c](#e9c)) quand c'est autre chose qui est décidé. La décision remplacée passe à « Remplacée » et garde un renvoi vers sa remplaçante.
3. « Abandonner » retire la décision du contexte transmis aux agents : elle n'est plus envoyée mais reste lisible avec son historique. Une confirmation est demandée, le motif est facultatif.
4. Les relations montrent ce qui touche la décision : DEC-6, proposée par un agent, la précise. Un clic ouvre l'élément lié.
5. Sur mobile, la décision se lit seulement : son historique et ses liens sont repliés (règle 9).

**Mobile** : écran poussé en lecture seule, sections repliables (Contexte et Décision ouvertes). Aucun bouton d'action : les changements se font sur le poste.

##### <a id="e9e"></a>E9e · Modifier une décision acceptée

Corriger le texte d'une décision déjà acceptée. L'enregistrement crée une nouvelle version, avec une note obligatoire qui dit pourquoi ; les versions précédentes restent lisibles.

- **Depuis** [E9d](#e9d) avec « Modifier »
- **Ensuite** [E9d](#e9d) après « Enregistrer la version 3 » ou « Annuler »

Règles de l'écran :

1. Les champs reprennent le texte de la version 2 ; la partie changée est surlignée tant qu'elle n'est pas enregistrée, pour relire ce qui bouge. Titre, contexte et décision restent obligatoires ; le projet visé ne se change pas (pour une autre cible, « Remplacer » dans [E9d](#e9d)).
2. La note est obligatoire. Si elle est vide, « Enregistrer la version 3 » reste actif mais refuse l'enregistrement : le champ passe en erreur avec le message « Écris une note pour dire ce qui change. » et reçoit le focus. Aucune version n'est créée.
3. Le changement ne touche que les agents lancés ensuite (règle 11) : les sessions déjà lancées gardent la version 2 qu'elles ont reçue.
4. La version 3 s'ajoute à l'historique sans remplacer les précédentes : auteur, date et note sont gardés pour chacune (règle 10).
5. Écrire une décision demande un clavier : le mobile renvoie vers le poste.

**Mobile** : écran poussé qui renvoie vers le poste, comme pour une nouvelle décision ([E9c](#e9c)).

##### <a id="e9f"></a>E9f · Aperçu du texte transmis

Le texte exact que lira un agent au prochain lancement dans api-tarifs, calculé à l'instant. Sert à vérifier le contexte avant de lancer ou à le copier.

- **Depuis** [E9a](#e9a) avec « Aperçu du texte transmis »
- **Ensuite** [E9a](#e9a) en fermant le panneau

Règles de l'écran :

1. C'est exactement ce que lit l'agent : instructions de « Tous les projets », puis de chacun des groupes du projet, décisions acceptées du projet qui l'emportent, place dans l'architecture (règles 1 et 15). Pour une session à plusieurs projets, le texte compte un bloc par projet, le projet principal d'abord, dans la limite de 10 000 caractères. « Copier » met ce texte dans le presse-papiers.
2. Les décisions seulement proposées par un agent n'y figurent pas (règle 2) ; la ligne du dessous rappelle ce qui manque, pour ne pas croire à un oubli. Une décision du projet ne retire aucune instruction : le texte annonce que les décisions du projet l'emportent sur toutes les instructions (règle 15). Pour un groupe, l'aperçu se calcule pour un projet choisi, le principal par défaut.
3. Le texte coûte des tokens à chaque lancement : l'estimation aide à juger si le contexte devient trop long.
4. L'aperçu est calculé à l'ouverture, à partir des décisions du moment. Il change dès qu'une décision est acceptée, modifiée ou abandonnée ; rouvrir le panneau le recalcule.

**Mobile** : écran poussé plein écran, en lecture seule. Le texte se fait défiler ; « Copier » reste en barre basse (44 px).

#### <a id="e14"></a>E14 · Socles (retiré)

[specs](https://specs.bosco.suitebase.dev/ui/contexte/e14.html) · `contexte/e14.html` · implémentation : **Livré (Retiré du code (feat/project-groups).)**

##### <a id="e14a"></a>E14a · SoclesRetiré

Remplacé par les groupes (E22) ; E14a, E14b et E14c sont gardés pour ne pas être réutilisés.

#### Critères d'acceptation

##### E20 · Projets

- **CA-CONT-109** · ~~[E20a](#e20a) · Étant donné des dossiers ajoutés par la personne, quand elle ouvre « Tous les projets » dans la barre latérale (page « Projets », qui remplace l'ancien onglet des Réglages), alors elle voit ces projets, les groupes qui les réunissent et les suggestions, et Bosco n'a découvert aucun dépôt de lui-même (RF-CONT-16).~~ Remplacé (18/11/2026, DT-47) par CA-CONT-177 : Bosco adopte les dépôts git des sessions.
- **CA-CONT-110** · [E20a](#e20a) · Étant donné un projet qui est un dossier sans git, quand la personne consulte la liste, alors il porte la mention « sans git » et ses sessions ne tournent pas en bac à sable (RF-CONT-16).
- **CA-CONT-111** · [E20a](#e20a) · Étant donné une session dont le dossier de travail n'est dans aucun projet, quand la personne consulte la liste, alors la session est rangée sous la ligne « Hors projet », toujours visible, qui ne s'ouvre pas comme un projet (RF-CONT-18).
- **CA-CONT-112** · [E20a](#e20a) · Étant donné un dossier suggéré où une session a tourné hors de tout projet, quand la personne clique sur « Ajouter », alors il devient un projet sans groupe, et quand elle clique sur « Ignorer », alors le dossier n'est plus proposé et se retrouve par le lien « Ignorés · 1 » (RF-CONT-18).
- **CA-CONT-113** · [E20a](#e20a) · Étant donné un projet présent dans plusieurs groupes et le groupe « Tous les projets », quand la personne consulte les groupes, alors le projet apparaît dans chacun, « Tous les projets » contient les 15 projets et un groupe masqué de la barre latérale garde l'icône d'un œil barré (RF-CONT-19).
- **CA-CONT-114** · [E20b](#e20b) · Étant donné la fenêtre « Ajouter des projets » ouverte, quand la personne parcourt les dossiers, alors elle part du dossier personnel ou du dernier dossier ouvert, ne voit que des noms de dossiers sans fichiers ni dossiers cachés, remonte par le fil d'Ariane ou « Dossier parent » et ne saisit aucun chemin (RF-CONT-17).
- **CA-CONT-115** · [E20b](#e20b) · Étant donné un dossier coché puis un autre dossier ouvert, quand la personne entre dans ce dossier, alors sa sélection est conservée, et un dossier déjà ajouté est grisé et coché (RF-CONT-17).
- **CA-CONT-116** · [E20b](#e20b) · Étant donné un dossier situé dans un projet déjà ajouté, quand la personne l'ajoute à son tour, alors il devient un projet et la session se range dans le plus profond (RF-CONT-18).
- **CA-CONT-117** · [E20b](#e20b) · Étant donné un dossier git, un dossier sans git et un dossier où une session a déjà tourné, quand la personne les parcourt, alors le premier porte la mention « git », le deuxième est accepté avec l'avertissement « pas de bac à sable » et le troisième porte la mention « suggestion » (RF-CONT-16).
- **CA-CONT-118** · [E20b](#e20b) · Étant donné un dossier contenant 2 dépôts git non ajoutés, quand la personne clique sur « Cocher les 2 dépôts git non ajoutés de ce dossier », alors ces 2 dépôts sont cochés d'un coup.
- **CA-CONT-119** · [E20b](#e20b) · Étant donné 2 dossiers cochés avec « Aucun groupe » par défaut, quand la personne clique sur « Ajouter 2 projets », alors les nouveaux projets sont dans la liste d'[E20a](#e20a) et leurs sessions déjà lues quittent « Hors projet » (RF-CONT-18).
- **CA-CONT-120** · ~~[E20c](#e20c) · Étant donné un premier lancement après le choix des profils, ou un passage à cette version sans aucun dépôt affiché, quand la personne ouvre « Tous les projets » alors qu'il n'y a aucun projet, alors Bosco lui propose les dossiers où des sessions ont déjà tourné et rien n'est rangé tant qu'aucun projet n'est choisi (RF-CONT-16).~~ Remplacé (18/11/2026, DT-47) par CA-CONT-180 : les dépôts des sessions déjà lues deviennent des projets au démarrage.
- **CA-CONT-121** · ~~[E20c](#e20c) · Étant donné qu'aucun projet n'existe, quand la personne ouvre la vue d'ensemble, alors toutes les sessions sont rangées sous « Hors projet » et rejoignent leur projet dès qu'il est ajouté (RF-CONT-18).~~ Remplacé (18/11/2026, DT-47) par CA-CONT-177 et CA-CONT-178 : seules les sessions hors de tout dépôt adopté restent « Hors projet ».
- **CA-CONT-122** · [E20c](#e20c) · Étant donné des suggestions issues des sessions déjà lues, quand la personne les consulte, alors les dossiers les plus actifs viennent en premier, avec leur nombre de sessions (RF-CONT-18).
- **CA-CONT-123** · [E20c](#e20c) · Étant donné 4 dépôts git dont une session date de moins de 7 jours et un dossier sans git, quand la personne ouvre l'écran, alors les 4 dépôts sont pré-cochés, le dossier sans git ne l'est jamais, et « Ajouter 4 projets » les ajoute d'un coup, sans groupe.
- **CA-CONT-124** · [E20c](#e20c) · Étant donné un téléphone, quand la personne ouvre cet état, alors les suggestions sont listées sans case et un encart renvoie au poste pour les ajouter (RF-CONT-24).
- **CA-CONT-149** · [E20a](#e20a) · Étant donné la page « Projets », quand la personne clique sur un projet ou sur un groupe, alors la page du projet ([E21c](#e21c)) ou du groupe ([E22d](#e22d)) s'ouvre, et la ligne « Tous les projets » de la barre latérale est active sur la page « Projets » (RF-CONT-16, RF-SESS-15).
- **CA-CONT-150** · [E20d](#e20d) · Étant donné chaque projet et chaque groupe de la barre latérale, quand la personne les parcourt, alors le bouton ⋯ est tout à droite de la ligne, après son compteur, et n'apparaît que sur la ligne active, au survol et au focus clavier (Tab, puis Entrée ou Espace ouvre le menu, Échap le ferme) ; un clic sur le reste de la ligne ouvre la page du projet ou du groupe, pas le menu, et la ligne reste en surbrillance tant que le menu est ouvert.
- **CA-CONT-151** · [E20d](#e20d) · Étant donné le menu ⋯ d'un projet, quand la personne l'ouvre, alors elle y trouve « Nouvelle session dans api-tarifs » (formulaire déjà rempli), « Sessions », « Contexte » (avec le compteur des décisions à valider) et « Réglages », qui ouvrent les onglets de sa page, « Ajouter à un groupe » (sous-menu des groupes avec « Nouveau groupe… »), « Désépingler de la barre latérale » et « Retirer le projet… » en rouge, qui ouvre la confirmation d'[E21b](#e21b) (RF-CONT-21).
- **CA-CONT-152** · [E20d](#e20d) · Étant donné le menu ⋯ d'un groupe, quand la personne l'ouvre, alors elle y trouve « Nouvelle session dans ce groupe », « Sessions », « Instructions », « Réglages », « Masquer de la barre latérale » et « Supprimer le groupe… » en rouge, et supprimer un groupe ne retire aucun projet (RF-CONT-21).
- **CA-CONT-153** · [E20d](#e20d) · Étant donné la barre latérale, quand la personne la lit ou clique sur « Désépingler », alors elle ne montre que les projets épinglés et ceux qui ont une session ouverte, puis « Tous les projets » qui les liste tous ; « Désépingler » ne retire rien, le projet quitte seulement la barre latérale tant qu'aucune session n'y est ouverte, et les boutons ＋ de « Projets » et de « Groupes » ouvrent le navigateur de dossiers ([E20b](#e20b)) et « Nouveau groupe » ([E22c](#e22c)).
- **CA-CONT-154** · [E20d](#e20d) · Étant donné un téléphone, quand la personne touche un projet de l'onglet « Projets », alors une feuille du bas propose « Nouvelle session », « Sessions », « Contexte » et « Réglages » en lecture seule, sans retrait ni ajout à un groupe (RF-CONT-24).

- **CA-CONT-172** · [E20a](#e20a) · Étant donné des sessions qui ont tourné dans /tmp, dans un dossier temporaire du système, dans le dossier personnel lui-même ou dans un dossier de Bosco, quand la personne ouvre « Tous les projets », alors aucun de ces dossiers n'est proposé en suggestion, leurs sessions restent sous « Hors projet » et le navigateur permet quand même de les ajouter (RF-CONT-18).
- **CA-CONT-173** · [E20b](#e20b) · Étant donné un projet nommé « api » déjà ajouté, quand la personne ajoute un autre dossier nommé « api », alors le nouveau projet prend le nom de son dossier parent suivi du sien (« clients/api »), puis un numéro si ce nom est encore pris (« api (2) »), et le nom se change ensuite dans les réglages du projet (RF-CONT-16).

- **CA-CONT-174** · [E22b](#e22b) · Étant donné un groupe de plusieurs projets, quand la personne ouvre l'aperçu du texte transmis depuis ses instructions, alors un choix « pour le projet … » propose ses projets, le projet principal d'abord (le premier par ordre alphabétique pour « Tous les projets »), et l'aperçu suit le projet choisi (RF-CONT-15).

- **CA-CONT-175** · [E20d](#e20d) · Étant donné un projet ni épinglé ni actif, quand la personne ouvre sa page (depuis « Tous les projets » ou un lien), alors il apparaît dans la barre latérale le temps de la visite, avec sa ligne active, puis disparaît quand elle quitte sa page (RF-SESS-15).
- **CA-CONT-176** · [E20a](#e20a) · Étant donné des sessions hors de tout projet, quand la personne clique sur « Hors projet » dans la barre latérale, alors « Tous les projets » s'ouvre sur sa section « Hors projet », qui liste ces sessions et les suggestions (RF-CONT-18).
- **CA-CONT-177** · [E20a](#e20a) · Étant donné une session lue dans un dépôt git qui n'est dans aucun projet, quand Bosco la lit (pendant qu'elle tourne comme à l'import), alors le dépôt devient un projet non épinglé, sans groupe, nommé comme son dossier, ses sessions s'y rangent et il apparaît dans « Tous les projets » et les listes de choix sans recharger ; la barre latérale ne le montre que s'il a une session ouverte (RF-CONT-25).
- **CA-CONT-178** · [E20a](#e20a) · Étant donné des sessions dans un dossier sans git, dans le dossier personnel lui-même, dans un dossier temporaire ou de Bosco, dans un dossier ignoré ou dans un dépôt supprimé du poste, quand Bosco les lit, alors aucun projet n'est créé, leurs sessions restent « Hors projet » et seul le dossier sans git encore présent est proposé en suggestion (RF-CONT-25, RF-CONT-18).
- **CA-CONT-180** · [E20a](#e20a) · Étant donné des sessions déjà lues dans des dépôts git sans projet (premier démarrage de cette version, réinitialisation, import de tout l'historique), quand Bosco démarre ou les lit, alors chaque dépôt devient un projet, un worktree rejoignant son dépôt d'origine, et deux sessions du même dépôt n'en font qu'un (RF-CONT-25).

##### E21 · Page d'un projet

- **CA-CONT-125** · [E21a](#e21a) · Étant donné un projet, quand la personne ouvre sa page, alors l'en-tête montre le fil d'Ariane « Projets › api-tarifs », le nom, le chemin et la branche avec la puce « git » (absente d'un dossier sans git), « Nouvelle session » et le menu ⋯, puis les onglets Sessions, Contexte et Réglages, l'onglet « Contexte » affichant le compteur des décisions proposées par un agent qui attendent sa validation (RF-SESS-15).
- **CA-CONT-126** · [E21a](#e21a) · Étant donné un projet, quand la personne clique sur « Ajouter à un groupe », alors un menu liste les autres groupes avec « Nouveau groupe… », et ajouter le projet à un groupe qui a des instructions ouvre la confirmation d'[E22b](#e22b) (RF-CONT-20).
- **CA-CONT-127** · [E21a](#e21a) · Étant donné un projet sans git, quand la personne consulte « Où elle tourne », alors le bac à sable est grisé avec sa raison, et pour un projet avec git le réglage reprend le dernier choix fait ici (RF-CONT-22).
- **CA-CONT-128** · [E21a](#e21a) · Étant donné des domaines ajoutés à un projet, quand une session démarre sur plusieurs projets, alors elle réunit les domaines de tous ses projets en plus de la liste générale du bac à sable.
- **CA-CONT-129** · [E21a](#e21a) · Étant donné un téléphone, quand la personne ouvre un projet depuis l'onglet Projets, alors un écran poussé « api-tarifs » porte les onglets Sessions | Contexte | Réglages, les cartes se lisent sans bouton de modification, et « Nouvelle session » reste possible (RF-CONT-24).
- **CA-CONT-166** · [E21a](#e21a) · Étant donné l'onglet Réglages d'un projet, quand la personne le lit, alors les valeurs par défaut de ses sessions (profil, autorisations, modèle, effort, lieu d'exécution) ont chacune un sélecteur dont la première option est « Hériter » (RF-CONT-22).
- **CA-CONT-167** · [E21a](#e21a) · Étant donné une ligne du projet réglée sur « Hériter », quand la personne la regarde, alors la valeur vient du profil et la ligne dit d'où (« défaut du profil pro »), une valeur choisie ici (le modèle et l'effort, par exemple) valant pour ses nouvelles sessions (RF-CONT-22, RF-SESS-16).
- **CA-CONT-168** · [E21a](#e21a) · Étant donné un projet dont les valeurs par défaut sont réglées et une session lancée avec un groupe, quand les valeurs sont lues, alors le groupe choisi l'emporte sur le projet principal, lui-même avant le profil puis le profil Claude Code, et le choix de la session passe avant tout (RF-CONT-22, RF-SESS-16).
- **CA-CONT-130** · [E21b](#e21b) · Étant donné la confirmation « Retirer le projet », quand la personne la lit, alors elle indique que rien n'est supprimé sur le poste, que les sessions passent sous « Hors projet » et que les décisions sont gardées pour revenir si le projet est ajouté de nouveau (RF-CONT-21).
- **CA-CONT-131** · [E21b](#e21b) · Étant donné un projet qui est le projet principal d'un groupe, quand la personne le retire, alors il sort de ses groupes, le projet suivant devient principal et la ligne le dit (RF-CONT-21).
- **CA-CONT-132** · [E21b](#e21b) · Étant donné une session pilotée par Bosco qui tourne encore dans le projet, quand la personne ouvre la confirmation, alors le bouton est grisé et une ligne en donne la raison (RF-CONT-21).
- **CA-CONT-133** · ~~[E21b](#e21b) · Étant donné un projet retiré dont une session a tourné, quand la personne revient sur [E20a](#e20a), alors le dossier est proposé en suggestion et s'ajoute de nouveau d'un clic (RF-CONT-21).~~ Remplacé (18/11/2026, DT-47) par CA-CONT-179 : le dossier d'un projet retiré est ignoré.
- **CA-CONT-179** · [E21b](#e21b) · Étant donné un projet adopté puis retiré, quand une nouvelle session tourne dans son dossier, alors il ne revient pas : son dossier est parmi les ignorés, ce que disait la confirmation, et « Ne plus ignorer » en refait aussitôt un projet (RF-CONT-21, RF-CONT-25).
- **CA-CONT-155** · [E21c](#e21c) · Étant donné un projet creneaux, quand la personne y arrive par son nom dans la barre latérale, par « Tous les projets », par le fil d'Ariane d'une session ou par le menu ⋯, alors la page affiche « Projets › creneaux », la ligne du projet est active dans la barre latérale, Sessions est l'onglet par défaut et le compteur de « Contexte » n'apparaît que si une décision attend sa validation (RF-SESS-15).
- **CA-CONT-156** · [E21c](#e21c) · Étant donné la page d'un projet, quand la personne lit le bandeau T'attend, les indicateurs et le tableau, alors ils ne comptent que les sessions de ce projet, avec les mêmes boutons et règles que la vue d'ensemble, le coût du jour restant estimé, terminées comprises ; les sessions terminées aujourd'hui, des plus récentes aux plus anciennes, mènent par « Voir l'historique » à l'historique déjà filtré sur le projet ([E3a](#e3a)).
- **CA-CONT-157** · [E21c](#e21c) · Étant donné un monodépôt dont plusieurs paquets ont des sessions, quand la personne regarde le tableau, alors la colonne « Dossier » indique le sous-dossier où tourne chaque session et aucun intertitre de projet n'est affiché.
- **CA-CONT-158** · [E21c](#e21c) · Étant donné une session à plusieurs projets dont creneaux est un projet ajouté et non le principal, quand la personne ouvre la page de creneaux, alors elle figure sous « Aussi dans ce projet », avec le nom du projet principal et le nombre de projets ajoutés, et elle ne compte qu'une fois, dans la page de son projet principal ; la ligne n'apparaît que s'il y en a (RF-SESS-14).
- **CA-CONT-159** · [E21c](#e21c) · Étant donné la page d'un projet, quand la personne clique sur « Nouvelle session », alors le formulaire s'ouvre avec creneaux déjà choisi, et le bouton ⋯ à côté ouvre le même menu que dans la barre latérale ; sur le téléphone, l'écran poussé « creneaux » a les onglets Sessions | Contexte | Réglages et seules les deux dernières sessions terminées sont montrées avant le lien vers l'historique ([E16a](#e16a), [E20d](#e20d)).

##### E22 · Page d'un groupe

- **CA-CONT-134** · [E22a](#e22a) · Étant donné un groupe de plusieurs projets, quand la personne ouvre ses réglages, alors les projets sont dans l'ordre avec le principal marqué d'une étoile, et « Définir comme principal » change ce projet (RF-CONT-19).
- **CA-CONT-135** · [E22a](#e22a) · Étant donné un groupe, quand la personne clique sur « Ajouter des projets », alors les projets connus sont proposés, puis « Parcourir les dossiers… » ouvre [E20b](#e20b) (RF-CONT-19).
- **CA-CONT-136** · [E22a](#e22a) · ~~Étant donné un groupe avec un abonnement Claude par défaut, quand la personne clique sur « Nouvelle session dans ce groupe », alors le formulaire s'ouvre avec ce groupe déjà choisi et l'abonnement du groupe, à défaut l'abonnement par défaut de Bosco (RF-CONT-22).~~ Retiré (17/11/2026, profil proposé selon la cascade, CA-CONT-171).
- **CA-CONT-169** · [E22a](#e22a) · Étant donné l'onglet Réglages d'un groupe, quand la personne le lit, alors les valeurs par défaut de ses sessions (profil, autorisations, modèle, effort) ont chacune un sélecteur dont la première option est « Hériter », et la personne voit par exemple le profil pro et « Approuver pour moi » réglés pour le groupe (RF-CONT-22).
- **CA-CONT-170** · [E22a](#e22a) · Étant donné un groupe qui hérite d'une valeur, quand la personne regarde la ligne, alors elle dit d'où vient la valeur (« défaut du projet principal »), et les valeurs réglées pour le groupe l'emportent sur celles des projets du groupe pour une session démarrée avec lui (RF-CONT-22, RF-SESS-16).
- **CA-CONT-171** · [E22a](#e22a) · Étant donné un groupe, quand la personne clique sur « Nouvelle session dans ce groupe », alors le formulaire s'ouvre avec ce groupe déjà choisi et le profil du groupe, à défaut celui du projet principal, à défaut le profil par défaut de Bosco (RF-CONT-22).
- **CA-CONT-137** · [E22a](#e22a) · Étant donné un groupe masqué de la barre latérale, quand la personne utilise « Tous les projets » et les filtres, alors le groupe reste utilisable et seule sa ligne de la barre latérale a disparu.
- **CA-CONT-138** · [E22a](#e22a) · Étant donné un groupe supprimé, quand la personne consulte la liste, alors ses projets restent dans Bosco avec leurs sessions et leurs décisions (RF-CONT-21).
- **CA-CONT-139** · [E22a](#e22a) · Étant donné un téléphone, quand la personne ouvre un groupe, alors l'écran est en lecture seule avec « Nouvelle session dans ce groupe » en pleine largeur en tête, et la session peut être démarrée (RF-CONT-24).
- **CA-CONT-140** · [E22b](#e22b) · Étant donné le texte des instructions d'un groupe, une consigne par ligne, quand un agent d'un de ses projets démarre, alors il reçoit dans l'ordre les instructions de « Tous les projets », celles de chacun de ses groupes, puis les décisions acceptées du projet, qui l'emportent en cas de conflit (RF-CONT-20).
- **CA-CONT-141** · [E22b](#e22b) · Étant donné des instructions modifiées, quand la personne clique sur « Enregistrer », alors une confirmation compte les projets touchés et précise que les agents déjà lancés ne sont pas touchés (RF-CONT-20).
- **CA-CONT-142** · [E22b](#e22b) · Étant donné l'onglet « Instructions », quand la personne clique sur « Aperçu du texte transmis », alors l'aperçu d'[E9f](#e9f) s'ouvre.
- **CA-CONT-143** · [E22b](#e22b) · Étant donné « Tous les projets », quand la personne l'ouvre, alors il a le même onglet « Instructions » sans autres réglages, contient toujours tous les projets et n'apparaît pas dans la barre latérale (RF-CONT-19).
- **CA-CONT-144** · [E22b](#e22b) · Étant donné un téléphone, quand la personne ouvre les instructions, alors elles se lisent avec la mention « Modifiable depuis le poste » (RF-CONT-24).
- **CA-CONT-145** · [E22c](#e22c) · Étant donné un groupe qui porte déjà un nom, quand la personne crée un groupe avec ce même nom, alors la création est refusée avec le message « Un groupe porte déjà ce nom. » sous le champ.
- **CA-CONT-146** · [E22c](#e22c) · Étant donné plusieurs projets cochés dans la fenêtre, quand la personne clique sur « Créer le groupe », alors le premier coché est le projet principal et seuls les projets déjà ajoutés sont listés (RF-CONT-19).
- **CA-CONT-147** · [E22c](#e22c) · Étant donné un groupe qui vient d'être créé, quand la personne consulte ses réglages, alors il n'a pas d'instructions, rien ne change pour les agents de ses projets, et il est affiché dans la barre latérale par défaut (RF-CONT-20).
- **CA-CONT-148** · [E22c](#e22c) · Étant donné un téléphone, quand la personne cherche à créer un groupe, alors l'écran « Projets » en lecture seule affiche l'encart « Ajouter des projets se fait depuis le poste », avec l'icône écran, et n'offre ni ajout de projet ni création de groupe (RF-CONT-24).
- **CA-CONT-160** · [E22d](#e22d) · Étant donné un groupe, quand la personne ouvre sa page, alors elle réunit les sessions de tous ses projets, une seule fois chacune même si plusieurs de leurs projets sont dans le groupe, et le bandeau T'attend et les indicateurs ne comptent que ces sessions, avec les mêmes boutons et règles que la vue d'ensemble, le coût du jour restant estimé.
- **CA-CONT-161** · [E22d](#e22d) · Étant donné la page d'un groupe, quand la personne lit la colonne « Projet », alors elle indique le projet principal de la session suivi du nombre de projets ajoutés (« api-tarifs +2 »), et un clic sur le nom ouvre la page de ce projet ([E21c](#e21c)).
- **CA-CONT-162** · [E22d](#e22d) · Étant donné la page d'un groupe, quand la personne clique sur « Nouvelle session dans ce groupe », alors le formulaire s'ouvre avec le groupe déjà choisi et son projet principal en tête, y compris depuis le téléphone ([E16c](#e16c)) (RF-CONT-22).
- **CA-CONT-163** · [E22d](#e22d) · Étant donné un groupe ouvert par son nom dans la barre latérale, par son menu ⋯ ou par « Tous les projets », quand la page s'affiche, alors le fil d'Ariane est « Groupes › Club des Trois Lacs », la ligne du groupe est active dans la barre latérale et les onglets sont Sessions, Instructions et Réglages ; un groupe masqué de la barre latérale s'ouvre depuis « Tous les projets » (RF-SESS-15).

##### E9a · Contexte d'un projet

- **CA-CONT-01** · [E9a](#e9a) · Étant donné le projet api-tarifs avec des décisions acceptées et un groupe qui contient api-tarifs avec des instructions, quand la personne ouvre l'onglet « Contexte » de la page du projet, alors elle voit les instructions de « Tous les projets » puis celles de chacun des groupes du projet, les décisions acceptées du projet et la place du projet dans l'architecture, qui sont transmises à chaque agent au lancement (RF-CONT-01, RF-CONT-15).
- ~~**CA-CONT-02** · [E9a](#e9a) · Étant donné une décision du dépôt reliée par « fait exception à » à une décision d'un socle, quand la personne consulte la liste, alors la décision du socle reste visible, barrée et marquée « Écartée », elle n'est pas transmise, et la décision du dépôt l'indique sous son titre (RF-CONT-03).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5 : plus de « fait exception à », une décision du projet l'emporte (RF-CONT-15)).
- **CA-CONT-03** · [E9a](#e9a) · Étant donné une décision seulement proposée par un agent, quand la personne ouvre l'onglet « Contexte » de la page du projet, alors le bandeau de validation s'affiche avec son compteur, repris sur l'onglet « Contexte » de la page du projet, la décision n'est pas transmise, et « Examiner » ouvre la décision (RF-CONT-02).
- **CA-CONT-04** · [E9a](#e9a) · Étant donné aucune décision à valider, quand la personne ouvre l'onglet « Contexte » de la page du projet, alors le bandeau n'apparaît pas (RF-CONT-02).
- **CA-CONT-05** · [E9a](#e9a) · Étant donné l'onglet « Contexte » d'un projet, quand la personne choisit « Nouvelle décision », « Aperçu du texte transmis » ou « Modifier » sur les instructions d'un groupe, alors elle arrive respectivement sur [E9c](#e9c), [E9f](#e9f) et [E22b](#e22b) (RF-CONT-10, RF-CONT-15).
- **CA-CONT-164** · [E9a](#e9a) · Étant donné l'onglet « Contexte » d'un projet, quand la personne l'ouvre depuis la barre latérale, le menu ⋯ ou une notification de décision proposée, alors le fil d'Ariane est « Projets › api-tarifs › Contexte » et la ligne du projet est active dans la barre latérale (RF-SESS-15).
- ~~**CA-CONT-86** · [E9a](#e9a) · Étant donné des dépôts connus dont seuls certains ont une décision à eux, proposée ou acceptée, quand la personne ouvre le choix du dépôt, alors il ne propose que ces dépôts, plus celui qu'elle vient d'ouvrir ; quand aucun dépôt n'a de décision, l'écran affiche « Aucun dépôt n'a encore de décision : elles arrivent proposées par un agent, ou écrites ici. » avec « Nouvelle décision » (RF-CONT-10).~~ Retiré (17/11/2026, plus de choix du projet dans le contexte : on arrive depuis la page du projet ou la notification d'une décision proposée).

##### E9b · Décision proposée par un agent, à valider

- **CA-CONT-06** · [E9b](#e9b) · Étant donné une décision proposée par un agent, quand la personne clique sur « Accepter », alors la décision est enregistrée comme acceptée, la personne revient au contexte du projet ([E9a](#e9a)) et le bandeau disparaît (RF-CONT-02).
- **CA-CONT-07** · [E9b](#e9b) · Étant donné une décision acceptée, quand les prochains agents d'api-tarifs sont lancés, alors ils la reçoivent, et les agents déjà en cours ne la reçoivent pas (RF-CONT-01).
- **CA-CONT-08** · [E9b](#e9b) · Étant donné une décision proposée, quand la personne clique sur « Modifier avant d'accepter », alors les champs contexte, décision, conséquences et alternatives écartées se rouvrent et la version acceptée est celle que la personne a relue (RF-CONT-10).
- **CA-CONT-09** · [E9b](#e9b) · Étant donné une décision proposée, quand la personne clique sur « Refuser » avec ou sans motif, alors la décision passe à « Refusée », elle n'est jamais transmise, l'agent n'est pas relancé et le motif est conservé avec la décision (RF-CONT-02).
- **CA-CONT-10** · [E9b](#e9b) · Étant donné une décision proposée, quand la personne consulte son historique, alors elle y voit l'auteur (l'agent), la date de proposition, puis la validation de la personne (RF-CONT-10).

##### E9c · Nouvelle décision

- **CA-CONT-11** · [E9c](#e9c) · Étant donné le formulaire « Nouvelle décision », quand la personne ouvre « Porte sur », alors la décision porte sur un projet, par défaut celui de la page dont elle vient, et il n'y a plus de décision de socle : ce qui vaut pour plusieurs projets s'écrit en instructions dans un groupe ([E22b](#e22b)) (RF-CONT-15).
- **CA-CONT-12** · [E9c](#e9c) · Étant donné le formulaire « Nouvelle décision », quand la personne laisse vide le titre, le contexte ou la décision, alors la création est refusée car ces trois champs sont obligatoires (RF-CONT-10).
- ~~**CA-CONT-13** · [E9c](#e9c) · Étant donné une décision de dépôt, quand la personne renseigne « Fait exception à » avec une décision d'un socle, alors cette décision est retirée du socle pour ce seul dépôt et sans changement ailleurs ; le champ n'apparaît pas pour une décision de socle (RF-CONT-03).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5 : plus de « Fait exception à », une décision acceptée du projet l'emporte sur les instructions (RF-CONT-15), voir CA-CONT-103).
- **CA-CONT-14** · [E9c](#e9c) · Étant donné une nouvelle décision, quand la personne choisit « Accepter la décision », alors elle est transmise aux prochains agents, et quand elle choisit « Garder en proposition », alors elle reste hors du contexte transmis (RF-CONT-01, RF-CONT-10).
- **CA-CONT-87** · [E9c](#e9c) · Étant donné une nouvelle décision de projet, quand la personne ouvre « Porte sur », alors tous les projets y figurent, même sans décision (RF-CONT-10).
- **CA-CONT-100** · [E9a](#e9a) · Étant donné les instructions de « Tous les projets » et des groupes du projet, quand la personne les lit dans l'onglet « Contexte », alors elles se lisent ici et s'écrivent dans le groupe : « Modifier » ouvre les instructions du groupe ([E22b](#e22b)) (RF-CONT-15).
- **CA-CONT-101** · [E9a](#e9a) · Étant donné des décisions acceptées du projet et des instructions de ses groupes, quand la personne consulte la liste, alors chaque instruction reste transmise, aucune décision ne nomme d'instruction, et le texte transmis annonce que les décisions du projet l'emportent sur toutes les instructions (RF-CONT-15).
- **CA-CONT-102** · [E9a](#e9a) · Étant donné un projet sans aucune décision, quand la personne ouvre l'onglet « Contexte », alors l'écran dit « Aucune décision pour api-tarifs : elles arrivent proposées par un agent, ou écrites ici. » et propose « Nouvelle décision » (RF-CONT-10).
- **CA-CONT-103** · [E9c](#e9c) · Étant donné une décision acceptée du projet, quand le contexte est transmis, alors elle l'emporte sur les instructions des groupes du projet sans rien à relier, le champ « Fait exception à » n'existant plus, et le texte transmis l'indique aux agents (RF-CONT-15).
- **CA-CONT-104** · [E9a](#e9a) · Étant donné les instructions des groupes, le contexte et l'isolation, quand une session ou un agent tente de les modifier, alors cela n'est pas possible : ils se règlent par la personne seule (RF-CONT-09).

##### E9d · Décision acceptée et historique

- **CA-CONT-15** · [E9d](#e9d) · Étant donné une décision acceptée modifiée, quand la personne l'ouvre, alors chaque version garde son auteur, sa date et sa note, la version 1 reste lisible à côté de la version actuelle et choisir une version l'affiche dans le corps de la page (RF-CONT-11).
- **CA-CONT-16** · [E9d](#e9d) · Étant donné une décision acceptée, quand la personne clique sur « Remplacer » et écrit une nouvelle décision, alors la décision remplacée passe à « Remplacée » et garde un renvoi vers sa remplaçante (RF-CONT-11).
- **CA-CONT-17** · [E9d](#e9d) · Étant donné une décision acceptée, quand la personne clique sur « Abandonner » et confirme, avec ou sans motif, alors la décision n'est plus envoyée aux agents mais reste lisible avec son historique (RF-CONT-11).
- **CA-CONT-18** · ~~[E9d](#e9d) · Étant donné la décision liée à DEC-6, T-12 et T-13, quand la personne consulte les relations, alors DEC-6 la précise, T-12 l'a reçue à son lancement, T-13 la recevra, et un clic ouvre l'élément lié (RF-CONT-01).~~ Retiré (17/11/2026, tâches et worker retirés des specs, DT-43).
- **CA-CONT-19** · [E9d](#e9d) · Étant donné un mobile, quand la personne ouvre une décision acceptée, alors elle la lit sans aucun bouton d'action, son historique et ses liens étant repliés (RF-CONT-09).
- **CA-CONT-165** · [E9d](#e9d) · Étant donné une décision ouverte depuis le contexte d'un projet, quand la personne lit le haut de la page, alors le fil d'Ariane est « Projets › api-tarifs › DEC-6 » (RF-SESS-15).

##### E9e · Modifier une décision acceptée

- **CA-CONT-20** · [E9e](#e9e) · Étant donné la décision en version 2, quand la personne clique sur « Modifier », alors les champs reprennent le texte de la version 2, la partie changée est surlignée tant qu'elle n'est pas enregistrée, et le projet visé ne se change pas (RF-CONT-11).
- **CA-CONT-21** · [E9e](#e9e) · Étant donné une note vide, quand la personne clique sur « Enregistrer la version 3 », alors l'enregistrement est refusé, le champ passe en erreur avec le message « Écris une note pour dire ce qui change. », il reçoit le focus et aucune version n'est créée (RF-CONT-11).
- **CA-CONT-22** · [E9e](#e9e) · Étant donné une note renseignée, quand la personne enregistre la version 3, alors elle s'ajoute à l'historique sans remplacer les précédentes, avec auteur, date et note pour chacune (RF-CONT-10, RF-CONT-11).
- **CA-CONT-23** · [E9e](#e9e) · Étant donné la version 3 enregistrée, quand les agents sont lancés ensuite, alors les agents lancés ensuite reçoivent la version 3 et ceux déjà lancés gardent la version 2 qu'ils ont reçue (RF-CONT-11).
- **CA-CONT-24** · [E9e](#e9e) · Étant donné un mobile, quand la personne ouvre l'écran de modification, alors il renvoie vers le poste (RF-CONT-10).

##### E9f · Aperçu du texte transmis

- **CA-CONT-25** · [E9f](#e9f) · Étant donné un projet, quand la personne ouvre l'aperçu, alors elle lit les instructions de « Tous les projets », puis celles de chacun des groupes du projet, les décisions acceptées du projet qui l'emportent, et la place dans l'architecture, et « Copier » met ce texte dans le presse-papiers (RF-CONT-01, RF-CONT-15).
- **CA-CONT-26** · [E9f](#e9f) · Étant donné des décisions seulement proposées par un agent, quand la personne ouvre l'aperçu, alors elles n'y figurent pas et la ligne du dessous rappelle ce qui manque (RF-CONT-02).
- **CA-CONT-105** · [E9f](#e9f) · Étant donné une session à plusieurs projets, quand la personne ouvre l'aperçu, alors le texte compte un bloc par projet, le projet principal d'abord, dans la limite de 10 000 caractères (RF-CONT-01).
- **CA-CONT-106** · [E9f](#e9f) · Étant donné une décision du projet qui l'emporte sur une instruction, quand la personne ouvre l'aperçu, alors l'instruction n'est pas retirée du texte et le texte dit laquelle l'emporte (RF-CONT-15).
- **CA-CONT-107** · [E9f](#e9f) · Étant donné une session interactive, quand le contexte est transmis, alors cela demande le suivi en direct et le texte est limité à 10 000 caractères (RF-CONT-01).
- **CA-CONT-27** · ~~[E9f](#e9f) · Étant donné aucune tâche choisie, quand la personne ouvre l'aperçu, alors les liens ne sont pas comptés dans l'estimation des tokens (RF-CONT-01).~~ Retiré (17/11/2026, tâches et worker retirés des specs, DT-43).
- **CA-CONT-28** · [E9f](#e9f) · Étant donné une décision acceptée, modifiée ou abandonnée depuis l'ouverture, quand la personne rouvre le panneau, alors le texte est recalculé à partir des décisions du moment (RF-CONT-11).

##### E14a · Socles : liste et héritages (retiré le 17/11/2026)

- ~~**CA-CONT-55** · [E14a](#e14a) · Étant donné un socle global et un socle partagé, quand la personne ouvre la liste, alors le socle global s'applique à tous les dépôts (ici les 15), le socle partagé seulement à ceux qui l'héritent, et ils s'empilent dans le contexte d'un dépôt (RF-CONT-03).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).
- ~~**CA-CONT-56** · [E14a](#e14a) · Étant donné un socle avec des dépôts qui en héritent, quand la personne clique sur « + 9 autres », alors la liste complète des dépôts se déplie (RF-CONT-03).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).
- ~~**CA-CONT-57** · [E14a](#e14a) · Étant donné une exception locale, quand la personne consulte les exceptions, alors api-tarifs garde Jest (DEC-5) au lieu de « Tests avec Vitest », écartée pour lui seul (RF-CONT-03).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).
- ~~**CA-CONT-58** · [E14a](#e14a) · Étant donné un changement de socle (décision, dépôts), quand la personne veut enregistrer, alors une confirmation indique le nombre de dépôts concernés avant l'enregistrement, et les agents déjà lancés ne sont pas touchés (RF-CONT-03, RF-CONT-11).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).
- ~~**CA-CONT-59** · [E14a](#e14a) · Étant donné un mobile, quand la personne ouvre l'écran, alors elle le lit seulement, sans bouton de création ni de gestion des dépôts (RF-CONT-09).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).

##### E14b · Nouveau socle (retiré le 17/11/2026)

- ~~**CA-CONT-60** · E14b · Étant donné le choix « Global », quand la personne le sélectionne, alors la liste des dépôts disparaît ; avec « Partagé », le socle s'applique aux seuls dépôts cochés (RF-CONT-03).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).
- ~~**CA-CONT-61** · E14b · Étant donné un socle qui hérite d'un autre, quand la personne le crée, alors il reçoit les décisions de l'autre en plus des siennes (RF-CONT-03).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).
- ~~**CA-CONT-62** · E14b · Étant donné un héritage en boucle, quand la personne clique sur « Créer le socle », alors le message « Un socle ne peut pas hériter de lui-même, même indirectement. » s'affiche, le champ passe en erreur et « Créer le socle » reste sans effet (RF-CONT-03).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).
- ~~**CA-CONT-63** · E14b · Étant donné un socle vide, quand les dépôts cochés sont lancés, alors ils n'en reçoivent rien de plus tant qu'il n'a pas de décision acceptée (RF-CONT-01, RF-CONT-03).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).
- ~~**CA-CONT-64** · E14b · Étant donné un mobile, quand la personne ouvre l'écran, alors il renvoie vers le poste (RF-CONT-09).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).

##### E14c · Modifier un socle (retiré le 17/11/2026)

- ~~**CA-CONT-65** · E14c · Étant donné un socle existant, quand la personne clique sur « Modifier le socle », alors le formulaire du nouveau socle s'ouvre prérempli (nom, portée, héritage, dépôts) ; une fois enregistré, les prochains agents des dépôts qu'il couvre désormais reçoivent ses décisions (RF-CONT-03).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).
- ~~**CA-CONT-66** · E14c · Étant donné une décision d'un socle écrite et acceptée d'emblée, ou changée par une nouvelle version, quand la personne enregistre, alors la même confirmation compte les dépôts concernés, socles qui en héritent compris ; une décision seulement proposée s'enregistre sans confirmation (RF-CONT-03, RF-CONT-11).~~ Retiré (17/11/2026, socles remplacés par les groupes, lot 5).

##### E10a · Intégrations : connexions (retiré le 16/11/2026)

- ~~**CA-CONT-29** · E10a · Étant donné les intégrations GitHub, Jira et Confluence, quand la personne ouvre l'écran, alors chaque ligne indique ce qui est reconnu et lu dans un lien (titre, état, auteur ou responsable, selon le service) et le nombre de liens déjà ajoutés aux tâches, sessions et décisions (RF-CONT-04).~~ Retiré (16/11/2026, Bosco ne lit plus Jira ni Confluence ; remplacé par CA-CONT-88).
- ~~**CA-CONT-30** · E10a · Étant donné une connexion Confluence en échec, quand la personne ouvre l'écran, alors la ligne passe en erreur avec la cause et la conséquence : 3 liens Confluence ne sont plus rafraîchis mais restent affichés avec leurs dernières informations connues, « Renouveler le jeton » est proposé et le reste continue de fonctionner (RF-CONT-04).~~ Retiré (16/11/2026, plus de jeton Jira ni Confluence ; remplacé par CA-CONT-89).
- ~~**CA-CONT-31** · E10a · Étant donné des liens rafraîchis toutes les heures, quand la personne clique sur « Rafraîchir maintenant », alors la lecture est relancée sans attendre, et un lien dont les informations ne peuvent pas être lues est gardé tel quel, avec son adresse (RF-CONT-04).~~ Retiré (16/11/2026, écran E10a retiré).
- ~~**CA-CONT-32** · E10a · Étant donné l'adresse d'un service non configuré ou inconnu, quand elle est ajoutée, alors elle est acceptée et gardée avec le titre de la page seulement, sans état ni auteur (RF-CONT-04).~~ Retiré (16/11/2026, écran E10a retiré).
- ~~**CA-CONT-33** · E10a · Étant donné les accès aux intégrations, quand un agent est lancé, alors il ne reçoit que le titre, l'état et l'adresse d'un lien et jamais les accès, et aucune session ni aucun agent ne peut modifier ces réglages (RF-CONT-05, RF-CONT-09).~~ Retiré (16/11/2026, écran E10a retiré).
- ~~**CA-CONT-88** · E10a · Étant donné les intégrations, quand la personne ouvre l'écran, alors la ligne GitHub indique ce qui est lu dans un lien (titre, état, auteur) et le nombre de liens, et une ligne « Jira et Confluence » dit qu'ils sont reconnus à leur adresse et lus par les agents, avec le nombre de liens et un renvoi à la lecture par les agents ([E11b](#e11b)), sans connexion ni jeton à régler (RF-CONT-04, RF-CONT-14).~~ Retiré (16/11/2026, écran E10a retiré).
- ~~**CA-CONT-89** · E10a · Étant donné la connexion GitHub en échec (GitHub CLI déconnecté), quand la personne ouvre l'écran, alors la ligne passe en erreur avec la cause et la conséquence, et les liens GitHub restent affichés avec leurs dernières informations connues (RF-CONT-04).~~ Retiré (16/11/2026, écran E10a retiré).

##### E10b · Liens d'une tâche

- **CA-CONT-34** · [E10b](#e10b) · Étant donné une adresse GitHub, Jira ou Confluence collée, quand la personne la saisit, alors le service est reconnu et affiché avant l'ajout (RF-CONT-04).
- **CA-CONT-35** · [E10b](#e10b) · Étant donné une adresse non reconnue, quand la personne l'ajoute, alors le lien est ajouté avec le titre de la page seulement (RF-CONT-04).
- ~~**CA-CONT-36** · [E10b](#e10b) · Étant donné un lien ajouté, quand la personne consulte la liste, alors elle voit pour chaque lien le titre, l'état, l'auteur ou responsable et l'heure de la dernière lecture, relues toutes les heures (RF-CONT-04).~~ Retiré (16/11/2026, les liens Jira et Confluence ne sont plus lus par Bosco ; remplacé par CA-CONT-90).
- ~~**CA-CONT-37** · [E10b](#e10b) · Étant donné un lien dont l'intégration est en erreur, quand la personne consulte la liste, alors il reste dans la liste, signalé « Non rafraîchi », avec ses dernières informations connues, et le renvoi mène aux connexions (E10a) (RF-CONT-04).~~ Retiré (16/11/2026, le renvoi mène au compte GitHub ; remplacé par CA-CONT-97).
- **CA-CONT-38** · [E10b](#e10b) · Étant donné un lien retiré par la croix, quand la personne confirme le retrait, alors il n'est supprimé que de cette tâche, et l'agent reçoit les liens avec sa consigne : titre, état et adresse, sans le contenu des pages ni les accès aux intégrations (RF-CONT-01, RF-CONT-05).
- **CA-CONT-90** · [E10b](#e10b) · Étant donné des liens ajoutés, quand la personne consulte la liste, alors un lien GitHub montre son titre, son état, son auteur et l'heure de la dernière lecture, relues toutes les heures ; un ticket Jira (site `*.atlassian.net`, `/browse/CLÉ`) montre sa clé, et une page Confluence (`/wiki/`) le titre tiré de son adresse, ou l'adresse, tous deux marqués « Lu par l'agent », sans état ni lecture par Bosco (RF-CONT-04).
- **CA-CONT-97** · [E10b](#e10b) · Étant donné un lien GitHub dont la lecture échoue (GitHub CLI déconnecté), quand la personne consulte la liste, alors il reste dans la liste, signalé « Non rafraîchi » avec la cause et ses dernières informations connues, et le renvoi mène au compte GitHub par défaut ([E11b](#e11b)) (RF-CONT-04).

### <a id="34-applications"></a>3.4 Applications

#### Règles fonctionnelles de la fonctionnalité

- **RF-APPS-01** · **1. Une seule interface** : les applications montrent l'interface de Bosco telle qu'elle est, sur ordinateur et sur téléphone ; tout écran existe une fois. Seuls la barre système, les notifications, l'appairage et le certificat sont propres à une application.
- **RF-APPS-02** · **2. L'application du poste est facultative** : Bosco se lance toujours comme avant, en service ouvert dans le navigateur, sur Linux comme sur macOS (où il n'y a pas d'application). Sur Linux, l'application fait tourner Bosco : l'ouvrir démarre le service, la fermer le garde dans la barre système ; « Quitter Bosco » l'arrête ; elle peut se lancer à l'ouverture de session. Si un service Bosco tourne déjà sur le poste, l'application s'y relie par défaut, ou le remplace si on le choisit. Elle s'installe par un paquet pour Debian et Ubuntu, qui contient tout Bosco : rien d'autre à installer. Un paquet plus récent installé pendant que Bosco tourne se signale, et Bosco ne passe à la nouvelle version que quand on le relance ; une version plus ancienne ne démarre jamais sur les données qu'une plus récente a mises à jour.
- **RF-APPS-03** · **3. Rien ne quitte le réseau local** (règle 7 de la fonctionnalité « Sessions ») : le téléphone parle au poste sur le réseau local, sans service de notification d'Apple ou de Google. Les notifications du téléphone n'arrivent que tant que l'application est ouverte, ou connectée en arrière-plan si on l'a choisi (option désactivée par défaut, avec une notification permanente).
- **RF-APPS-04** · **4. L'appairage se fait par le QR code du poste** ([E4c](#e4c)) : il porte l'adresse, le code et l'empreinte du certificat de Bosco ; l'application ne fait confiance qu'à ce certificat, sans avertissement de sécurité. Le téléphone garde son accès dans le trousseau du système.
- **RF-APPS-05** · **5. Les versions se publient depuis un workflow** : le workflow « Release » de GitHub, lancé à la main sur le canal stable ou bêta (X.Y.Z-beta.N, en pre-release), calcule la version depuis les Conventional Commits de main (une nouveauté monte la version mineure, une correction le correctif, avant la 1.0), l'écrit dans le service et les deux applications (avec un versionCode Android toujours croissant), régénère le journal des versions et construit le paquet .deb, l'AppImage, leurs fichiers de mise à jour et l'APK signé avec la clé de release. Une fois tout construit, il pousse le commit et l'étiquette vX.Y.Z, puis crée la release avec les notes de la version, les fichiers et leurs sommes SHA-256. Un essai à blanc construit tout sans rien publier.
- **RF-APPS-06** · **6. L'AppImage se met à jour seule** : une fois par jour au plus, sur le canal choisi dans [E4k](#e4k), elle cherche une version plus récente dans les releases, la télécharge en arrière-plan, puis la barre système propose « Relancer pour mettre à jour · version X » et une notification le dit. Le paquet .deb et l'APK ne se mettent pas à jour seuls : Bosco signale la nouvelle version (règle 10 de la fonctionnalité « Réglages »), et un paquet installé par-dessus se signale comme avant ([E17c](#e17c)).

#### <a id="e17"></a>E17 · Application desktop

[specs](https://specs.bosco.suitebase.dev/ui/apps/e17.html) · `apps/e17.html` · implémentation : **Livré (Écarts : E17b est une boîte de dialogue native ; lancée depuis le dépôt sans chrome-sandbox configuré (sudo), l'application se lance sans bac à sable. Versions et releases (règles 5 et 6, DT-49) développées dans ci/build-desktop-and-android (fpasquet/bosco#50) : workflow Release, AppImage qui se met à jour seule avec « Relancer pour mettre à jour » dans le menu de la barre système, APK signé avec la clé de release, version de l'application Android dans ses réglages et donnée à la page.)**

##### <a id="e17a"></a>E17a · Application du poste : barre système

Sur le poste, l'application fait tourner Bosco et vit dans la barre système du bureau. Le cadre montre le bureau Linux à 15:14 : le menu déroulé sous l'icône, la fenêtre de l'application sur la vue d'ensemble, et une notification native d'autorisation. L'application est facultative : Bosco se lance toujours comme avant, dans le navigateur.

- **Depuis** le lancement de l'application · [E17B](#e17b)
- **Ensuite** [E2B](#e2b) au clic sur une session du menu · [E1B](#e1b) avec « Ouvrir Bosco »

Règles de l'écran :

1. L'icône de Bosco vit dans la barre système du bureau. Sa pastille donne le nombre de sessions qui t'attendent ; l'icône change d'aspect dès qu'une session t'attend, et revient à la normale quand il n'y en a plus.
2. Le menu de la barre système liste les sessions qui t'attendent, avec leur dernière demande ; un clic ouvre la session dans la fenêtre de l'application ([E2b](#e2b)). Dessous : ouvrir Bosco, démarrer une session ([E16a](#e16a)).
3. « Suspendre les notifications 1 h » coupe les notifications du bureau pendant une heure ; la pastille et les cartes T'attend continuent de se mettre à jour.
4. « Lancer au démarrage » : Bosco démarre à l'ouverture de session du poste, fenêtre fermée, directement dans la barre système.
5. Fermer la fenêtre garde Bosco dans la barre système. « Quitter Bosco » arrête le service, et avec lui les tours pilotés en cours, après confirmation. Bosco reste utilisable sans l'application, dans le navigateur (macOS compris).
6. Notification native du bureau : mêmes règles que celles des notifications de Bosco ([E15b](#e15b)). « Ouvrir » affiche la session dans la fenêtre de l'application.

**Mobile** : sans objet sur le téléphone. L'application du téléphone est décrite en [E18a](#e18a).

##### <a id="e17b"></a>E17b · Application du poste : un service Bosco tourne déjà

Au premier lancement de l'application, si un service Bosco tourne déjà sur le poste, une boîte de dialogue propose de s'y relier ou de le remplacer. L'application est facultative : se relier au service est le choix recommandé.

- **Depuis** le premier lancement de l'application
- **Ensuite** [E17A](#e17a) après « Continuer »

Règles de l'écran :

1. Au premier lancement, l'application cherche un service Bosco déjà présent sur le poste. S'il y en a un, elle le dit au lieu de lancer un second service ; sinon elle démarre le sien sans rien demander (règle 2).
2. « Se relier au service » est le choix recommandé : l'application n'est qu'une fenêtre sur le service, qui continue de tourner sans elle. Bosco reste donc toujours utilisable dans le navigateur, comme avant. La barre système et les notifications marchent aussi dans ce cas.
3. « Remplacer le service par l'application » arrête le service existant et l'empêche de redémarrer seul ; l'application fait alors tourner Bosco. Les mêmes données sont reprises : sessions et réglages, rien n' est perdu.

**Mobile** : sans objet sur le téléphone.

##### <a id="e17c"></a>E17c · Application du poste : mise à jour installée

Un paquet plus récent de l'application a été installé pendant que Bosco tournait : ses fichiers sont remplacés, mais Bosco tourne encore sur l'ancienne version. L'application le remarque d'elle-même et propose de relancer Bosco. Le cadre montre le bureau à 17:42, une minute après l'installation.

- **Depuis** [E17A](#e17a), après l'installation d'un paquet plus récent
- **Ensuite** [E17A](#e17a) sur la nouvelle version, après « Relancer »

Règles de l'écran :

1. Une mise à jour installée passe en tête du menu de la barre système, avec sa version, tant que Bosco n'a pas été relancé. « Relancer Bosco » arrête le service de l'application, puis rouvre l'application et son service sur la nouvelle version ; la fenêtre revient sur la vue d'ensemble. Bosco ne se relance jamais tout seul : un tour piloté en cours n'est pas interrompu sans qu'on l'ait choisi.
2. Une seule notification par version installée, même quand les notifications sont suspendues. Un clic sur la notification fait comme la ligne du menu. Pour mettre à jour l'application depuis le dépôt, une seule commande reconstruit et installe le paquet ; chaque paquet porte une version plus récente que le précédent.

**Mobile** : sans objet sur le téléphone. L'application du téléphone se met à jour par un nouveau paquet Android, sans écran propre.

##### <a id="e17d"></a>E17d · Application du poste : données d'un Bosco plus récent

L'application et le service lancé depuis le dépôt partagent les données du poste. Quand un Bosco plus récent les a mises à jour, une version plus ancienne refuse de démarrer dessus plutôt que de risquer de les abîmer, et le dit.

- **Depuis** le lancement de l'application, quand son service s'arrête au démarrage
- **Ensuite** l'application se ferme après « Ok »

Règles de l'écran :

1. Le service vérifie, avant de toucher aux données, qu'aucune mise à jour plus récente que lui n'y est passée. Sinon il ne démarre pas et ne modifie rien : sessions et réglages restent tels que le Bosco plus récent les a laissés. La même règle vaut pour le service lancé depuis le dépôt, qui l'écrit dans son terminal.
2. « Ok » ferme l'application. Tout autre arrêt du service au démarrage (port déjà pris, par exemple) s'affiche de la même façon, avec ses derniers messages, au lieu de fermer l'application sans un mot.

**Mobile** : sans objet sur le téléphone. L'application du téléphone se met à jour par un nouveau paquet Android, sans écran propre.

#### <a id="e18"></a>E18 · Application Android

[specs](https://specs.bosco.suitebase.dev/ui/apps/e18.html) · `apps/e18.html` · implémentation : **Livré (Écarts : « Oublier ce poste » ne retire pas le téléphone côté poste (à faire dans Sources) ; la notification n'a pas encore le bouton « Autoriser » ; en arrière-plan sans l'option, Android gèle l'application et les notifications attendent son retour.)**

##### <a id="e18a"></a>E18a · Application Android : appairage par QR code

Au premier lancement, l'application Android s'appaire au poste en lisant son QR code. Écran pour téléphone seulement : pas de version desktop. L'appairage se fait sur le réseau local, avec l'adresse, le code et l'empreinte du certificat portés par le QR code.

- **Depuis** le premier lancement de l'application Android
- **Ensuite** [E18B](#e18b) une fois appairée

Règles de l'écran :

1. Le QR code affiché par le poste ([E4c](#e4c)) porte l'adresse de Bosco, le code d'appairage et l'empreinte de son certificat. La caméra le lit ; une fois lu, l'écran montre le poste trouvé.
2. Le certificat de Bosco est vérifié par son empreinte, reçue par le QR code : l'application n'a plus d'avertissement de sécurité à afficher (règle 4). Elle ne fait confiance qu'à ce certificat.
3. Le code est à usage unique et valable 5 minutes, comme dans [E4c](#e4c). Il est rempli à la lecture du QR code, et peut aussi se saisir à la main.
4. « Appairer » termine l'appairage. L'accès est gardé dans le trousseau du téléphone ; « Oublier ce poste » le retire, dans les réglages de l'application ([E18d](#e18d)).

##### <a id="e18b"></a>E18b · Application Android : connectée

Une fois appairée, l'application Android ouvre la vue d'ensemble de Bosco, celle du téléphone ([E1b](#e1b)). Écran pour téléphone seulement : pas de version desktop. Un message bref signale ici une session qui t'attend.

- **Depuis** [E18A](#e18a) après « Appairer » · le lancement de l'application
- **Ensuite** [E2B](#e2b) au clic sur une session qui t'attend · [E18C](#e18c) si le poste ne répond plus

Règles de l'écran :

1. L'application montre l'interface téléphone de Bosco telle quelle, la même que dans le navigateur du téléphone (règle 1) : bandeau T'attend, sessions par projet, barre du bas. Il n'y a pas de barre d'adresse : c'est une application.
2. Quand une session t'attend pendant que l'application est ouverte, un message bref s'affiche en haut de l'écran, comme dans [E15c](#e15c).
3. Une notification (application fermée ou en arrière-plan) et son bouton « Ouvrir » ouvrent directement la session concernée, sans passer par la vue d'ensemble.

##### <a id="e18c"></a>E18c · Application Android : poste injoignable

Quand le téléphone ne trouve plus le poste, l'application affiche un écran plein qui dit pourquoi et réessaie seul. Écran pour téléphone seulement : pas de version desktop.

- **Depuis** [E18B](#e18b) quand le poste ne répond plus
- **Ensuite** [E18B](#e18b) dès que le poste répond de nouveau · [E18A](#e18a) avec « Changer de poste »

Règles de l'écran :

1. Le téléphone ne joint Bosco que sur le réseau local du poste, sans service intermédiaire (règle 3) : hors de ce réseau, l'écran le dit et rappelle l'adresse du poste.
2. L'application réessaie toute seule toutes les 5 s ; « Réessayer » force une tentative tout de suite, « Changer de poste » ouvre l'appairage d'un autre poste ([E18a](#e18a)).
3. Rien n'est perdu : l'écran garde l'heure de la dernière mise à jour, et les réponses se donnent au retour sur le réseau du poste.

##### <a id="e18d"></a>E18d · Application Android : réglages de l'application

Les réglages propres à l'application : le poste appairé et les notifications. À droite, le volet de notifications d'Android, avec la notification permanente et une notification d'autorisation. Écran pour téléphone seulement : pas de version desktop.

- **Depuis** [E18B](#e18b) par le menu de l'écran
- **Ensuite** [E18A](#e18a) après « Oublier ce poste » · [E15B](#e15b) avec « Choisir ce qui notifie »

Règles de l'écran :

1. « Oublier ce poste » retire l'accès du trousseau du téléphone et révoque l'appairage côté poste aussi : le téléphone doit être appairé de nouveau pour revenir ([E18a](#e18a)).
2. « Rester connecté en arrière-plan » garde une connexion au poste pour notifier application fermée, tant que le téléphone est sur le réseau du poste. C'est une option, désactivée par défaut : rien ne quitte le réseau local.
3. Tant que l'option est active, Android affiche une notification permanente « Bosco suit tes sessions », avec le nombre de sessions qui t'attendent.
4. « Autoriser » depuis la notification demande la confirmation du téléphone, comme dans Bosco (règle 7 de la fonctionnalité « Sessions », [E2b](#e2b)). « Ouvrir » ouvre la session.
5. Ce qui notifie (autorisations, questions, fins de tour) se règle dans Bosco ([E15b](#e15b)).

#### Critères d'acceptation

##### E17 · Application du poste

- **CA-APPS-01** · [E17a](#e17a) · Étant donné l'application du poste lancée sans service Bosco, quand elle s'ouvre, alors elle démarre le service et montre l'interface de Bosco dans sa fenêtre ; fermer la fenêtre garde Bosco dans la barre système, « Quitter Bosco » arrête le service ; « Lancer au démarrage » démarre Bosco à l'ouverture de session, fenêtre fermée.
- **CA-APPS-02** · [E17a](#e17a) · Étant donné des sessions qui t'attendent, quand la personne regarde la barre système, alors l'icône porte leur nombre, et son menu les liste ; un clic ouvre la session dans la fenêtre ; « Nouvelle session » ouvre E16a ; « Suspendre les notifications 1 h » les coupe une heure.
- **CA-APPS-03** · [E17a](#e17a) · Étant donné l'application du poste, quand une notification part (règles d'E15), alors elle s'affiche en notification native du bureau, avec « Ouvrir » qui ouvre la session dans la fenêtre ; le service ne l'envoie pas une seconde fois.
- **CA-APPS-04** · [E17b](#e17b) · Étant donné un service Bosco qui répond déjà sur le poste, quand l'application s'ouvre la première fois, alors elle propose de s'y relier (choix par défaut) ou de le remplacer ; reliée, elle n'est qu'une fenêtre sur le service, et Bosco reste utilisable dans le navigateur, comme avant.
- **CA-APPS-09** · [E17a](#e17a) · Étant donné le paquet de l'application du poste installé sur Debian ou Ubuntu, sans Node sur le poste, quand elle s'ouvre, alors elle démarre Bosco avec le Node qu'elle embarque et son bac à sable activé ; installer un paquet plus récent garde les sessions et les réglages.
- **CA-APPS-10** · [E17c](#e17c), [E17d](#e17d) · Étant donné un paquet plus récent de l'application installé pendant que Bosco tourne, quand l'application le remarque, alors elle le signale une fois par une notification et en tête du menu de la barre système, et « Relancer Bosco » arrête son service puis rouvre l'application et le service sur la nouvelle version ; étant donné des données mises à jour par un Bosco plus récent, quand une version plus ancienne démarre, alors son service refuse de démarrer sans rien modifier, et l'application le dit.

- **CA-APPS-11** · [E17a](#e17a) · Étant donné l'AppImage de l'application du poste, quand une version plus récente est publiée sur le canal choisi, alors elle la télécharge en arrière-plan (une recherche par jour au plus), le dit par une notification et propose en tête du menu de la barre système « Relancer pour mettre à jour · version X », qui l'installe et relance Bosco.
- **CA-APPS-13** · [E17a](#e17a) · Étant donné le workflow Release lancé sur un canal, quand il calcule la version, alors une stable prend celle des Conventional Commits (ou celle demandée), une beta la beta suivante (X.Y.Z-beta.N), toujours plus récente que toute version étiquetée ; le versionCode Android croît toujours, une stable après ses betas.
- **CA-APPS-14** · [E17a](#e17a) · Étant donné le workflow Release hors essai à blanc, quand tout est construit, alors il pousse le commit « chore(release): vX.Y.Z » et l'étiquette sur main, puis crée la release (pre-release pour une beta) avec les notes de la version, le paquet .deb, l'AppImage, latest-linux.yml (ou beta-linux.yml), l'APK signé avec la clé de release et SHA256SUMS ; sans la clé de release, il s'arrête ; un essai à blanc ne publie rien.

##### E18 · Application Android

- **CA-APPS-05** · [E18a](#e18a) · Étant donné le QR code d'appairage du poste (E4c), quand l'application Android le scanne et que le code est saisi, alors elle s'appaire, ne fait confiance qu'au certificat dont le QR code donne l'empreinte (sans avertissement), et garde son accès dans le trousseau du téléphone.
- **CA-APPS-06** · [E18b](#e18b) · Étant donné l'application appairée sur le réseau du poste, quand elle s'ouvre, alors elle montre l'interface téléphone de Bosco telle qu'elle est dans le navigateur ; un lien de notification ouvre la session.
- **CA-APPS-07** · [E18c](#e18c) · Étant donné le poste injoignable, quand l'application s'ouvre ou perd la connexion, alors elle le dit, avec l'adresse et la dernière mise à jour, réessaie toute seule et propose « Réessayer » et « Changer de poste ».
- **CA-APPS-08** · [E18d](#e18d) · Étant donné « Rester connecté en arrière-plan » activé (désactivé par défaut), quand l'application est fermée sur le réseau du poste, alors une notification permanente « Bosco suit tes sessions » le signale et les notifications de Bosco arrivent ; « Autoriser » depuis une notification demande la confirmation du téléphone ; « Oublier ce poste » révoque l'accès, sur le poste aussi.
- **CA-APPS-12** · [E18b](#e18b) · Étant donné l'application Android, quand elle ouvre l'interface, alors elle donne sa version à la page (« BoscoAndroid/0.3.0 »), que l'onglet À propos affiche, et ses réglages la montrent.

### <a id="35-reglages"></a>3.5 Réglages

#### Règles fonctionnelles de la fonctionnalité

- **RF-REGL-01** · **Un seul endroit** : les réglages globaux de Bosco sont réunis sous « Réglages », en bas de la barre latérale, en sept onglets : Sources, Téléphone, Notifications, Abonnement Claude, Bac à sable, Données, À propos. Ce qui ne concerne qu'un projet ou un groupe se règle dans sa page, jamais ici.
- **RF-REGL-02** · **Réservés à toi** : les réglages sont réservés à toi et valent tout de suite ; sur le téléphone ils se lisent seulement, sauf ce que chaque écran permet (règle 7 de la fonctionnalité « Sessions »).
- **RF-REGL-03** · **Réglages d'un profil** : chaque profil surveillé règle dans Bosco les autorisations, le modèle et l'effort par défaut des sessions qu'on y lance avec lui ([E4g](#e4g)). Sans réglage, chaque champ coche « Défaut : … », la valeur que dit le profil Claude Code (« Défaut : Sonnet 5.5 ») ; Bosco garde ces réglages sans modifier le profil. Ils cèdent à ceux du projet, du groupe et de la session (règle 16 de la fonctionnalité « Sessions »).
- **RF-REGL-04** · **Retirer une source** : « Retirer la source », dans le menu ⋯ de la ligne d'un profil ([E4h](#e4h)), arrête sa lecture et fait oublier à Bosco ses sessions (historique, usage, notifications) et ses réglages ; ce que Bosco avait installé dans le profil en est retiré, réglages d'avant remis. Les groupes et les sessions en bac à sable qui l'utilisaient reprennent l'abonnement par défaut. Rien n'est supprimé dans le dossier de Claude Code, et le profil se rajoute avec « Ajouter un dossier ». Impossible tant qu'un tour d'une session de ce profil tourne, pour la source « Bacs à sable » et depuis le téléphone.
- **RF-REGL-05** · **Historique importé** : Bosco importe les sessions des 30 derniers jours des profils surveillés, ou tout leur historique encore présent sur le poste, au choix, au premier lancement ([E1a](#e1a)) ou dans l'onglet Données ([E4i](#e4i)). Le choix vaut pour tous les profils, ceux ajoutés ensuite et chaque redémarrage ; passer à tout l'historique lit les sessions plus anciennes en arrière-plan, revenir aux 30 jours garde ce qui est déjà importé.
- **RF-REGL-06** · **Réinitialiser Bosco** : depuis l'onglet Données, après avoir écrit « RÉINITIALISER » ([E4j](#e4j)), Bosco efface tout ce qu'il a gardé (sources, projets et groupes, sessions lues et pilotées, usage, notifications, contexte, téléphones appairés, réglages), retire de chaque profil ce qu'il y avait installé, arrête les bacs à sable et supprime leurs copies, puis revient au premier lancement. Les dossiers et les sessions de Claude Code ne sont jamais touchés ; une branche de bac à sable pas encore récupérée est signalée avant. Réservé au poste.
- **RF-REGL-07** · **Accès à l'abonnement** : un profil accède à son abonnement par sa connexion Claude (/login, qui écrit .credentials.json dans le profil) ou par un jeton longue durée (claude setup-token), que Claude Code reçoit par la variable CLAUDE_CODE_OAUTH_TOKEN et ne range dans aucun fichier du profil. Le jeton se déclare dans les réglages du profil ([E4g](#e4g)) : la personne y choisit le fichier où elle l'a rangé ; Bosco ne garde que son chemin, jamais le jeton, vérifie seulement que le fichier se lit et n'est pas vide, puis le lit au lancement de chaque tour et le passe à Claude Code par son environnement, sur le poste comme en bac à sable, sans le copier. Un jeton déclaré l'emporte sur la connexion du profil ; « Retirer » revient à la connexion. Un profil avec un accès est un abonnement comme un autre (nouvelle session, abonnement par défaut, groupes, projets, quota) ; sans accès, ou avec un fichier devenu illisible, il reste visible mais grisé, avec la raison et le chemin vers ses réglages.
- **RF-REGL-08** · **Version** : l'onglet À propos ([E4k](#e4k)) dit la version de Bosco qui tourne, une beta marquée « bêta », une version construite hors d'une release avec son commit, et la façon dont Bosco est installé (paquet .deb, AppImage, depuis le dépôt) ; sur le téléphone, aussi la version de l'application Android. La version vient du dépôt (package.json), écrite par le workflow Release (règle 5 de la fonctionnalité « Applications »).
- **RF-REGL-09** · **Mises à jour** : Bosco cherche une version plus récente dans les releases publiées sur GitHub, une fois par jour au plus, par un appel en lecture sans identifiant (NF-20). La recherche est active par défaut et se coupe ; le canal « Stable » ne propose que les versions stables, « Bêta » aussi les betas (par défaut, celui de la version qui tourne). « Vérifier maintenant » cherche tout de suite. Rien ne s'installe sans la personne : le paquet .deb et l'APK se téléchargent, seule l'AppImage se met à jour d'elle-même, à la relance.
- **RF-REGL-10** · **Bandeau** : après une mise à jour, le bandeau « Bosco X installé » s'affiche une fois, jusqu'à ce qu'on le ferme ; sinon, une version disponible s'annonce par « Version X disponible », avec le fichier à télécharger, jusqu'à ce qu'on ferme l'avis de cette version. « Voir les nouveautés » mène à l'onglet À propos.
- **RF-REGL-11** · **Nouveautés** : le journal des versions (CHANGELOG.md), tiré des Conventional Commits de main et embarqué avec chaque version, s'affiche dans l'onglet À propos ; la release d'une version en reprend la section.

#### <a id="e4"></a>E4 · Sources, téléphone et données

[specs](https://specs.bosco.suitebase.dev/ui/reglages/e4.html) · `reglages/e4.html` · implémentation : **Livré (Développé (feat/data-management, fpasquet/bosco#63) : menu ⋯ « Retirer la source » (E4h), sixième onglet Données (E4i) avec période importée, taille du dossier de données et réinitialisation (E4j), lecture seule sur le téléphone.)**

##### <a id="e4a"></a>E4a · Sources : profils surveillés et réglages

Premier onglet des Réglages : les dossiers que Bosco lit, le suivi en direct, le canal de Bosco et le seuil d'inactivité. L'accès depuis le téléphone a son propre onglet (E4c). Chaque source montre si le suivi en direct est installé et quand le dernier signal est arrivé : c'est ici qu'on voit d'un coup d'œil que tout est branché.

- **Depuis** « Réglages » en bas de la barre latérale (onglet Sources par défaut) · [E1a](#e1a) après « Surveiller ces profils » · la ligne d'état des sources, en pied de la barre latérale
- **Ensuite** [E4b](#e4b) au clic sur « Vérifier le suivi en direct » · [E4h](#e4h) avec « Retirer la source » du menu ⋯ · [E4i](#e4i) l'onglet Données · [E4c](#e4c) l'onglet Téléphone · [E1b](#e1b) en revenant à la vue d'ensemble

Règles de l'écran :

1. Une source est un dossier de configuration de Claude Code, ou la source « Bacs à sable » (pastille 10). Désactiver l'interrupteur arrête la lecture de ce dossier sans rien effacer : les sessions déjà lues restent dans l'historique. Bosco ne modifie jamais les fichiers lus (règles 1 et 7). Si une version de Claude Code change le format des sessions, la source passe « À mettre à jour » : Bosco ne lit plus ses nouvelles sessions tant qu'il n'est pas mis à jour.
2. Le suivi en direct s'installe profil par profil. Quand il manque, la ligne propose « Installer », qui ouvre [E4b](#e4b) ; sinon, le lien « Vérifier le suivi en direct » y mène aussi. Sans lui, Bosco ne peut pas savoir qu'une session t'attend, et « Autoriser » reste indisponible (règles 2 et 3).
3. Le seuil d'inactivité, 15 minutes par défaut, fixe le délai sans événement après lequel une session passe à « Inactive » (règle 2). Réglable de 5 à 60 minutes.
4. L'accès depuis le téléphone n'est plus réglé ici : il a son onglet « Téléphone » ([E4c](#e4c)), avec l'adresse, les téléphones appairés et l'appairage (règle 7 de la fonctionnalité « Sessions »).
5. Les notifications ont leur onglet des Réglages ([E15b](#e15b)) : ce qui notifie, et la notification du bureau, envoyée même quand Bosco n'est pas au premier plan (règle 8 de la fonctionnalité « Sessions »).
6. « Ajouter un dossier » ajoute une source : un autre dossier de configuration de Claude Code, à surveiller comme un profil. Il n'existe que sur le poste : sur le téléphone, la liste renvoie à l'ordinateur (pastille 6 du mobile).
7. Bosco garde sa propre copie des sessions : Claude Code efface ses fichiers après 30 jours par défaut, mais l'historique reste lisible dans Bosco. Une session effacée par Claude Code ne se reprend plus (règle 10).
8. Le canal de Bosco, lui aussi installé profil par profil, permet d'écrire depuis Bosco à une session ouverte dans un terminal. « Installer » ouvre [E4f](#e4f).
9. Sur le téléphone, « Réglages » est un onglet de la barre du bas, dont cet écran est la racine : la liste des sept onglets des Réglages (Sources, Téléphone, Notifications, Abonnement Claude, Bac à sable, Données, À propos) puis « Conteneurs en cours » ([E19a](#e19a)), chacun ouvrant son écran en lecture seule. Le contenu de Sources suit la liste. Les projets et les groupes ont leur propre onglet « Projets » ([E20a](#e20a)).
10. La source « Bacs à sable » est tenue par Bosco : il l'ajoute au premier bac à sable et elle porte le fil des sessions en bac à sable. La désactiver les ferait disparaître, d'où l'absence d'interrupteur et de « Gérer ». Elle n'a ni suivi en direct à installer ni canal : c'est Bosco qui lance ces sessions, d'où « Piloté par Bosco ».
11. « Gérer » sur la ligne d'un profil (pro, perso) ouvre ses réglages ([E4g](#e4g)) : compte, autorisations, modèle et effort par défaut des sessions. La ligne « Bacs à sable » n'a pas de « Gérer » : Bosco la tient lui-même.
12. « ⋯ » sur la ligne d'un profil ouvre « Plus d'actions », dont « Retirer la source » (en rouge), qui ouvre la confirmation [E4h](#e4h) (règle 4). Contrairement à l'interrupteur, qui met la lecture en pause, retirer une source fait oublier à Bosco le dossier et ses sessions. La ligne « Bacs à sable » n'a pas ce menu, et le téléphone non plus.

**Mobile** : racine de l'onglet « Réglages » du téléphone (pastille 9). Les sources deviennent des cartes, les réglages une liste d'options à ouvrir, en lecture seule (règle 2). L'ajout d'un dossier n'existe que sur le poste, avec un renvoi explicite à l'ordinateur (pastille 6) ; l'appairage d'un téléphone et le retrait d'une source se font aussi depuis le poste.

##### <a id="e4b"></a>E4b · Sources : installation du suivi en direct

Un panneau latéral, au-dessus de la liste des sources, guide l'installation du suivi en direct d'un profil en trois étapes : ce que cela permet, l'installation, la vérification. Ici, la dernière étape est terminée.

- **Depuis** [E4a](#e4a) (« Vérifier le suivi en direct » ou « Installer ») · [E1a](#e1a) via « Ensuite : suivi en direct »
- **Ensuite** [E1b](#e1b) au clic sur « Terminer » · [E4a](#e4a) en fermant le panneau

Règles de l'écran :

1. L'installation se fait profil par profil et se défait en un clic : « Désinstaller » remet les réglages d'avant. Le panneau garde l'écran des sources visible derrière lui. Si Bosco est arrêté, Claude Code continue normalement.
2. Rien n'est installé sans clic. À l'étape d'installation, une copie des réglages actuels du profil est gardée par défaut (case cochée), et les réglages existants sont conservés : Bosco ajoute les siens sans rien remplacer. Un seul Bosco suit un profil : si un autre Bosco du poste y avait installé le suivi (celui des développements, ou l'application du poste), ses réglages sont remplacés par ceux de ce Bosco, pour que Claude Code ne signale pas d'erreur quand l'autre est arrêté. L'étape montre d'abord les 6 événements qui seront suivis et le serveur Bosco ajouté au profil (décisions).
3. La vérification repose sur un vrai signal d'une session ouverte, pas sur la seule écriture des réglages. Si aucune session n'est ouverte, l'étape l'indique : « Ouvre une session Claude Code dans ce profil pour terminer la vérification ».
4. La source « Bacs à sable » n'a pas de suivi en direct à installer : c'est Bosco qui lance ces sessions ([E4a](#e4a), pastille 10). « Terminer » ramène à [E1b](#e1b), où le bandeau « T'attend » propose désormais « Autoriser » et « Refuser ».

**Mobile** : l'installation se fait sur le poste, pas sur le téléphone. L'écran mobile renvoie à l'ordinateur et montre seulement l'état du suivi des trois sources (pas de bouton d'installation ni de désinstallation).

#### <a id="e11"></a>E11 · Bac à sable et abonnement

[specs](https://specs.bosco.suitebase.dev/ui/reglages/e11.html) · `reglages/e11.html` · implémentation : **Livré (Développé (feat/navigation-by-place, feat/multi-project-sessions, feat/session-defaults) : barre à cinq onglets, domaines propres à chaque projet, lien de l'abonnement par défaut vers les réglages du profil (E4g).)**

##### <a id="e11b"></a>E11b · Sortie réseau et secretsMis de côté

Ancien second sous-onglet de l'isolation du worker. L'identifiant est gardé pour ne pas le réutiliser.

#### <a id="e4"></a>E4 · Sources, téléphone et données

[specs](https://specs.bosco.suitebase.dev/ui/reglages/e4.html) · `reglages/e4.html` · implémentation : **Livré (Développé (feat/data-management, fpasquet/bosco#63) : menu ⋯ « Retirer la source » (E4h), sixième onglet Données (E4i) avec période importée, taille du dossier de données et réinitialisation (E4j), lecture seule sur le téléphone.)**

##### <a id="e4c"></a>E4c · Téléphone : accès depuis le téléphone

Onglet « Téléphone » des Réglages : l'interrupteur « Accès depuis le téléphone », l'adresse et les téléphones appairés (aucun ici). « Appairer un téléphone » ouvre une fenêtre, au-dessus de l'onglet, qui donne l'adresse à ouvrir sur le téléphone, par copie ou par QR code, et un code à saisir. Le code vaut 5 minutes et une seule fois. Sur le téléphone, un écran plein ne demande que ce code.

- **Depuis** l'onglet « Téléphone » des Réglages, en activant l'accès ou par « Appairer un téléphone »
- **Ensuite** l'onglet « Téléphone », une fois le téléphone appairé · [E2b](#e2b) sur le téléphone, pour confirmer une autorisation

Règles de l'écran :

1. L'accès n'existe que sur le réseau local, et seulement une fois activé : rien n'est exposé sur Internet (règle 7). Le QR code évite de taper l'adresse, qui suit celle du poste et change avec le réseau, et le code : il ouvre la page d'appairage avec le code rempli, et le téléphone s'appaire seul. Hors de ce réseau, ou sur un Wi-Fi qui isole les appareils, le téléphone ne joint pas le poste.
2. Le code est valable 5 minutes, à usage unique, avec 5 essais au plus. Passé le délai ou après les essais, il est refusé : « Générer un nouveau code » en crée un autre et invalide l'ancien.
3. Après l'appairage, la fenêtre se ferme et le téléphone apparaît dans la liste des téléphones appairés de l'onglet, avec la date de l'appairage. Il se retire d'un clic, ce qui coupe son accès aussitôt. « Annuler » ferme la fenêtre sans rien activer de plus.
4. Bosco crée son propre certificat : les échanges sont chiffrés, mais le navigateur ne peut pas le vérifier. Il affiche donc un avertissement, à accepter une fois sur chaque téléphone. Les notifications du téléphone ne sont pas prévues : elles exigeraient un certificat reconnu.
5. Sur ce téléphone, « Autoriser » demande ensuite une confirmation avant d'envoyer la réponse à l'agent ([E2b](#e2b)).

**Mobile** : l'écran de gauche est celui qui s'ouvre sur le téléphone à l'adresse affichée par le poste, sans les onglets de l'application, puisqu'elle n'est pas encore accessible. Un champ de six chiffres et un bouton « Appairer » de 44 px suffisent.

#### <a id="e19"></a>E19 · Conteneurs en cours

[specs](https://specs.bosco.suitebase.dev/ui/reglages/e19.html) · `reglages/e19.html` · implémentation : **Livré**

##### <a id="e19b"></a>E19b · Conteneurs en cours : redémarrer un service de testMis de côté

Ancien écran de redémarrage d'un service de test. L'identifiant est gardé pour ne pas le réutiliser.

##### <a id="e19d"></a>E19d · Conteneurs en cours : restés après une tâcheMis de côté

Ancien écran des conteneurs restés après leur tâche. L'identifiant est gardé pour ne pas le réutiliser.

#### <a id="e12"></a>E12 · Environnement de test

[specs](https://specs.bosco.suitebase.dev/ui/reglages/e12.html) · `reglages/e12.html` · implémentation : **Écart (Mis de côté avec les tâches (DT-40, DT-43) : à reprendre sur un bac à sable de session (DT-37).)**

##### <a id="e12a"></a>E12a · Environnement de test d'un projet

Ce qui est lancé autour de l'agent pour tester un projet : l'image de l'agent et les services de test (base de données, cache), avec ce qui est écarté et pourquoi.

- **Depuis** l'onglet « Environnements de test » des Réglages · le pied de [E11a](#e11a)
- **Ensuite** le choix « Choisir » ouvre la sélection des services · [E8a](#e8a) pour les droits du projet

Règles de l'écran :

1. Les services de test sont lus dans le fichier des services de test du projet, à la branche de départ (ici develop), jamais dans la branche d'une tâche non relue : un agent ne peut pas se donner des services en modifiant ce fichier.
2. « Automatique » lance les services qui ont une image, sauf l'application elle-même et les images exclues par défaut. « Choisir » permet de cocher les services un à un ; « Aucun » désactive les services de test.
3. Certaines options de lancement sont retirées par sécurité : ports publiés, volumes nommés. Rien n'est publié sur le poste et les données sont jetables (règle 8).
4. Les services tournent sur un réseau privé sans Internet. L'agent les joint par leur nom (database, redis), pas par une adresse.
5. Chaque service est limité en mémoire et en processeur, et l'attente est bornée. Si un service ne démarre pas à temps, la tâche continue sans services et l'agent en est prévenu : l'échec n'est pas bloquant.
6. L'image de l'agent se choisit par projet ; sans choix, l'image par défaut décrite dans [E11a](#e11a) s'applique. Les images privées sont téléchargées par le worker avec son propre accès, que l'agent ne voit pas.

**Mobile** : écran poussé en lecture seule, cartes « Lancés », « Écartés » et « Dernier lancement ». Aucune modification possible ; la mention « Modifiable depuis le poste » l'explique.

#### <a id="e4"></a>E4 · Sources, téléphone et données

[specs](https://specs.bosco.suitebase.dev/ui/reglages/e4.html) · `reglages/e4.html` · implémentation : **Livré (Développé (feat/data-management, fpasquet/bosco#63) : menu ⋯ « Retirer la source » (E4h), sixième onglet Données (E4i) avec période importée, taille du dossier de données et réinitialisation (E4j), lecture seule sur le téléphone.)**

##### <a id="e4d"></a>E4d · Réglages : dépôts découvertsRetiré

Remplacé par les projets que tu choisis (E20). L'identifiant est gardé pour ne pas le réutiliser.

##### <a id="e4f"></a>E4f · Sources : installer le canal de Bosco

Un panneau latéral, au-dessus de la liste des sources, guide l'installation du canal de Bosco d'un profil : ce que cela permet, l'installation, puis la commande pour lancer ses sessions avec le canal. Ici, le profil pro est installé et il reste à lancer une session avec le canal.

- **Depuis** [E4a](#e4a) (« Installer » sur la ligne d'un profil) · [E2A](#e2a) via le lien de la bande grise
- **Ensuite** [E2I](#e2i) en lançant une session avec le canal · [E4A](#e4a) en fermant le panneau

Règles de l'écran :

1. L'installation se fait profil par profil et se défait en un clic : « Retirer » remet les serveurs du profil comme avant. Rien n'est installé sans clic, et Bosco ajoute son canal sans rien remplacer des serveurs existants.
2. Le canal ne marche que pour une session lancée avec cette commande. Pour un profil autre que ~/.claude, elle est précédée du dossier de configuration du profil (ici CLAUDE_CONFIG_DIR=~/.claude-perso pour perso). Un alias évite de la retaper.
3. Fonction en aperçu de recherche de Claude Code : à chaque lancement, il faut confirmer un canal en développement local, et une organisation Team ou Enterprise peut désactiver les canaux. Il faut aussi un compte claude.ai. Une fois la session ouverte, Claude Code affiche la ligne « Channels (experimental) messages from server:bosco-channel inject directly in this session ».
4. Rien ne change pour une session lancée sans le canal : la bande grise d'[E2a](#e2a) reste affichée, on répond dans le terminal. Avec le canal, la session se lit comme [E2i](#e2i).

**Mobile** : la feuille d'installation s'ouvre en plein écran, avec les mêmes étapes. Les commandes sont affichées sans bouton de copie : on les copie depuis le poste.

##### <a id="e4g"></a>E4g · Sources : réglages d'un profil

La page d'un profil surveillé : son compte, et les valeurs par défaut des sessions lancées dans Bosco avec lui (autorisations, modèle, effort). Un profil sans réglage reprend ce que dit le profil Claude Code, lu sans être modifié.

- **Depuis** [E4a](#e4a) (« Gérer » sur la ligne d'un profil)
- **Ensuite** [E11c](#e11c) pour changer le profil par défaut · [E4a](#e4a) en revenant à la liste

Règles de l'écran :

1. Les autorisations par défaut des sessions de ce profil : un des cinq modes (Demander, Accepter les modifications, Plan, Approuver pour moi, Accès complet), chacun avec son icône. « Accès complet » choisi ici demande quand même une confirmation à chaque session sur le poste (règle 17 de la fonctionnalité « Sessions »). « Approuver pour moi » est grisé, avec sa raison, quand le modèle par défaut ne le permet pas.
2. Le modèle par défaut. Sans réglage, le champ coche « Défaut : Sonnet 5.5 » : la valeur que dit le profil Claude Code, lue sans être modifiée, ou « Défaut » seul quand il ne dit rien. Choisir une valeur ici ne touche jamais aux fichiers du profil : Bosco garde ses réglages à lui (règle 3).
3. L'effort par défaut, sur le même principe : « Défaut : moyen » sans réglage, et valeur choisie ici gardée par Bosco. Les autorisations aussi : leur menu commence par « Défaut : Demander ».
4. L'ordre de priorité : le choix de la session l'emporte sur le groupe choisi, puis sur le projet principal, puis sur ces réglages, puis sur ce que dit le profil Claude Code (règle 16 de la fonctionnalité « Sessions »). Dans une nouvelle session, l'option « Défaut : … » du modèle et de l'effort dit sous elle le niveau qui la règle (« défaut du profil pro »), et la puce des autorisations l'écrit à côté.
5. « Utilisé par » liste les groupes (ici Club des Trois Lacs et Gîtes du Haut-Vallon) pour lesquels ce profil est le profil par défaut et le nombre de sessions ouvertes. Enregistrer ne change pas ces sessions ouvertes : les réglages valent pour les suivantes ; un choix se change entre deux tours depuis la session elle-même (E2e).
6. Sur le téléphone, écran poussé en lecture seule depuis la ligne du profil : les valeurs s'affichent, « Défaut : … » pour celles du profil Claude Code, sans sélecteur ni bouton ; le renvoi dit « Modifiable depuis le poste ».
7. L'accès du profil à son abonnement (règle 7). « Connexion Claude (/login) » quand le profil est connecté. Sans connexion : « Aucun accès », avec les deux voies : se connecter avec /login dans ce profil, ou « Utiliser un jeton longue durée » (claude setup-token), qui ouvre le navigateur de fichiers (fichiers cachés visibles) pour choisir le fichier où la personne a rangé son jeton. Une fois déclaré, la ligne dit « Jeton longue durée (claude setup-token) » avec le chemin du fichier écrit comme dans le terminal, et l'emporte sur la connexion du profil ; « Retirer » oublie le chemin. Bosco ne garde que le chemin, jamais le jeton, et vérifie seulement que le fichier se lit et n'est pas vide. Sans adresse connue du compte, la ligne du compte dit « Jeton longue durée ». Fichier devenu absent, illisible ou vide : la raison s'affiche sous l'accès, en orange. Sur le téléphone, l'accès se lit seulement.

**Mobile** : écran poussé en lecture seule (pastille 6) ; les modifications se font depuis le poste.

##### <a id="e4h"></a>E4h · Sources : retirer une source

La confirmation avant de retirer un profil des sources. Contrairement à l'interrupteur, qui met la lecture en pause, Bosco oublie le dossier et ses sessions, et retire du profil ce qu'il y avait installé. Rien n'est supprimé dans le dossier de Claude Code.

- **Depuis** [E4a](#e4a) avec « Retirer la source » du menu ⋯ de la ligne d'un profil
- **Ensuite** [E4a](#e4a) sans la source, après « Retirer la source » ou « Annuler » · [E1a](#e1a) si c'était la dernière source surveillée

Règles de l'écran :

1. Retirer une source arrête sa lecture et fait oublier à Bosco ses sessions : historique, usage, notifications (règle 4). C'est ce qui la distingue de l'interrupteur d'[E4a](#e4a), qui met la lecture en pause en gardant tout. Le nombre de sessions est celui que Bosco a lues dans ce profil.
2. Ce que Bosco a installé dans le profil en est retiré, comme avec « Désinstaller » ([E4b](#e4b), [E4f](#e4f)) : suivi en direct, canal et serveur de Bosco, avec les réglages d'avant remis. La ligne n'apparaît que si quelque chose était installé.
3. Les groupes dont ce profil était le profil par défaut ([E22a](#e22a)) reprennent l'abonnement par défaut de Bosco ([E11c](#e11c)), comme les sessions en bac à sable qui l'utilisaient. Si c'était l'abonnement par défaut, le profil surveillé suivant le devient, et la ligne le dit. Ses réglages ([E4g](#e4g)) sont oubliés.
4. Rien n'est supprimé sur le poste : Bosco ne modifie jamais les sessions de Claude Code (règle 1 de la fonctionnalité « Sessions »). « Ajouter un dossier » rajoute le profil, et son historique est relu selon la période choisie dans l'onglet Données ([E4i](#e4i)).
5. Une session de ce profil dont un tour tourne dans Bosco empêche de le retirer : le bouton est grisé et une ligne dit « Une session de ce profil tourne : arrête-la d'abord ». Il n'y en a pas dans cet exemple. Après le retrait, la liste d'[E4a](#e4a) s'affiche sans la source ; si c'était la dernière, Bosco revient au premier lancement ([E1a](#e1a)).
6. Sur le téléphone, les sources se lisent seulement : pas de menu ⋯ ni de retrait, le renvoi dit « Modifiable depuis le poste ».

**Mobile** : pas de retrait depuis le téléphone (règle 2) : la maquette est la liste des sources en lecture seule, sans menu ⋯.

##### <a id="e4i"></a>E4i · Données : historique importé et réinitialisation

Sixième onglet des Réglages : ce que Bosco garde de tes sessions et où. On y choisit la période importée depuis les profils (les 30 derniers jours, ou tout l'historique encore présent sur le poste), et on y trouve la réinitialisation de Bosco, qui efface tout ce que Bosco a gardé sans toucher à Claude Code.

- **Depuis** l'onglet « Données » des Réglages · la ligne « Données » de la racine des Réglages du téléphone
- **Ensuite** [E4j](#e4j) avec « Réinitialiser Bosco… » · [E1e](#e1e) (bandeau d'import) après « Tout l'historique »

Règles de l'écran :

1. « Données » est le sixième onglet des Réglages, après « Bac à sable », avec le fil d'Ariane « Réglages › Données » (règle 1).
2. La période importée vaut pour tous les profils surveillés : « 30 derniers jours » par défaut, ou « Tout l'historique », choisi aussi au premier lancement ([E1a](#e1a)). Elle vaut tout de suite, pour les profils ajoutés ensuite et à chaque redémarrage (règle 5).
3. Le nombre de sessions importées et la date de la plus ancienne disent ce que Bosco a déjà lu ; la ligne suivante, ce que « Tout l'historique » ajouterait : les sessions plus anciennes encore présentes dans les profils (Claude Code efface les siennes après 30 jours par défaut, règle 10 de la fonctionnalité « Sessions »).
4. Passer à « Tout l'historique » lit en arrière-plan les sessions plus anciennes, les plus récentes d'abord : elles rejoignent l'historique et l'usage au fil de la lecture, avec le bandeau d'import ([E1e](#e1e)). Revenir à « 30 derniers jours » garde ce qui est déjà importé : seules les lectures suivantes s'en tiennent aux 30 derniers jours.
5. La base de Bosco : son dossier, écrit comme dans le terminal, et sa taille, bacs à sable compris. Bosco garde sa propre copie des sessions qu'il a lues.
6. « Réinitialiser Bosco… » ouvre la confirmation [E4j](#e4j) (règle 6). La carte dit, avant tout clic, ce qui est effacé, ce qui est retiré des profils et ce qui reste : les dossiers et les sessions de Claude Code ne sont jamais touchés.
7. Sur le téléphone, écran poussé en lecture seule : la période, le nombre de sessions, la plus ancienne et la base. Ni choix de la période ni réinitialisation : « Modifiable depuis le poste ».

**Mobile** : écran poussé en lecture seule (pastille 7), sans la carte « Réinitialiser Bosco ».

##### <a id="e4j"></a>E4j · Données : réinitialiser Bosco

La confirmation avant de tout effacer. Elle chiffre ce qui part, prévient de ce qui serait perdu (une branche de bac à sable pas encore récupérée) et demande d'écrire un mot pour confirmer : l'action ne se défait pas.

- **Depuis** [E4i](#e4i) avec « Réinitialiser Bosco… »
- **Ensuite** [E1a](#e1a) (premier lancement) après « Tout effacer » · [E4i](#e4i) avec « Annuler »

Règles de l'écran :

1. Tout ce que Bosco a gardé est effacé, chiffré pour qu'on sache ce qui part : sources, projets et groupes, sessions lues et leur usage, sessions pilotées, notifications, contexte des projets, téléphones appairés et réglages (règle 6).
2. Ce que Bosco a installé dans chaque profil en est retiré, comme avec « Désinstaller » ([E4b](#e4b), [E4f](#e4f)), réglages d'avant remis : un profil ne garde rien qui pointe vers un Bosco vidé. La ligne nomme les profils concernés.
3. Les bacs à sable sont arrêtés et leurs copies supprimées. Une branche pas encore récupérée ([E2j](#e2j)) serait perdue : l'avertissement la nomme, et n'apparaît que s'il y en a une.
4. Pour confirmer, on écrit « RÉINITIALISER » (sans tenir compte des majuscules ni des accents) : un clic de trop ne suffit pas à tout effacer.
5. « Tout effacer » reste grisé tant que le mot n'est pas écrit. Une session dont un tour tourne dans Bosco est arrêtée avant l'effacement. Ensuite, Bosco s'ouvre sur le premier lancement ([E1a](#e1a)), qui propose de nouveau les profils trouvés sur le poste.
6. Pas de réinitialisation depuis le téléphone. Comme les téléphones appairés sont effacés, un téléphone perd son accès après une réinitialisation et revient à l'appairage ([E18a](#e18a)).

**Mobile** : la réinitialisation n'existe que sur le poste (pastille 6) : l'onglet Données du téléphone se lit seulement.

##### <a id="e4k"></a>E4k · À propos : version, mises à jour et nouveautés

Septième onglet des Réglages : la version de Bosco qui tourne, la recherche d'une version plus récente dans les releases publiées sur GitHub (canal stable ou bêta), la version disponible avec ses notes et son fichier, et le journal des versions embarqué. Un bandeau en haut de page annonce une fois la version installée, ou une version disponible tant qu'on ne l'a pas fermé.

- **Depuis** l'onglet « À propos » des Réglages · « Version, mises à jour et nouveautés » de la fenêtre À propos · « Voir les nouveautés » du bandeau · la ligne « À propos » de la racine des Réglages du téléphone
- **Ensuite** la release sur GitHub avec « Voir sur GitHub »

Règles de l'écran :

1. « À propos » est le septième onglet des Réglages, après « Données », avec le fil d'Ariane « Réglages › À propos » (règle 1). La fenêtre À propos du logo y mène par « Version, mises à jour et nouveautés ».
2. La version qui tourne et la façon dont Bosco est installé : paquet .deb, AppImage (mise à jour automatique) ou depuis le dépôt. Une beta se lit « 0.3.0-beta.1 · bêta » ; une version construite hors d'une release (make beta, make dev) porte son commit, « 0.2.0 · 3118cb5 » (règle 8).
3. Bosco cherche une version plus récente une fois par jour au plus, dans les releases publiées sur GitHub, par un appel en lecture sans identifiant (NF-20). La recherche se coupe ; le canal « Stable » ne propose que les versions stables, « Bêta » aussi les betas. « Vérifier maintenant » cherche tout de suite ; un échec s'affiche avec son message (règle 9).
4. La version disponible, plus récente que celle qui tourne sur le canal choisi : ses notes, telles que la release les donne, le paquet .deb à télécharger (l'APK sur le téléphone) et la release sur GitHub. L'AppImage n'a rien à télécharger : elle se met à jour seule, puis la barre système propose « Relancer pour mettre à jour » ([E17a](#e17a)).
5. Le journal des versions embarqué avec la version qui tourne (CHANGELOG.md, tiré des commits de main) : une section par version, les changements groupés par type, chaque ligne liée à sa PR, et le comparatif complet (règle 11).
6. Le bandeau, en haut de toute page sauf celle-ci : « Bosco 0.3.0 installé » une fois après une mise à jour, sinon « Version 0.3.0 disponible » avec le fichier à télécharger. « Voir les nouveautés » mène à cet onglet ; fermé, le bandeau ne revient plus pour cette version (règle 10).
7. Sur le téléphone, écran poussé en lecture seule : la version de Bosco, celle de l'application Android (qu'elle donne à la page), la dernière recherche et son canal, la version disponible avec l'APK, et les nouveautés. Ni réglage ni « Vérifier maintenant ».

**Mobile** : écran poussé en lecture seule (pastille 7) ; la version disponible propose l'APK.

#### <a id="e11"></a>E11 · Bac à sable et abonnement

[specs](https://specs.bosco.suitebase.dev/ui/reglages/e11.html) · `reglages/e11.html` · implémentation : **Livré (Développé (feat/navigation-by-place, feat/multi-project-sessions, feat/session-defaults) : barre à cinq onglets, domaines propres à chaque projet, lien de l'abonnement par défaut vers les réglages du profil (E4g).)**

##### <a id="e11a"></a>E11a · Isolation du bac à sable

Où et avec quelles limites travaille une session en bac à sable : un conteneur par session, des ressources plafonnées, ce que l'agent peut ou non voir et les seuls domaines qu'il peut joindre. Onglet « Bac à sable » des Réglages, sans sous-onglet.

- **Depuis** l'onglet « Bac à sable » des Réglages, « Réglages » en bas de la barre latérale
- **Ensuite** [E11c](#e11c) pour l'abonnement et son quota · [E19a](#e19a) pour les conteneurs en cours · [E2j](#e2j) pour les refus de domaine d'une session

Règles de l'écran :

1. Un conteneur par session en bac à sable, sur la copie du dépôt et la branche de cette session. Il s'arrête après 30 minutes sans message et repart au message suivant ; la copie reste jusqu'à ce que la branche soit récupérée.
2. Le tableau résume ce que l'agent voit : fichiers, secrets, réseau. Seul l'accès à l'abonnement Claude de la session lui est transmis ; ni compte GitHub, ni .npmrc, ni connecteur. L'image est la même pour tous les bacs à sable.
3. Les ressources sont plafonnées pour chaque bac à sable : mémoire, processeurs et nombre de processus. L'utilisateur sans droits d'administration est verrouillé : il ne se désactive pas. Les conteneurs en cours se suivent dans [E19a](#e19a).
4. La liste par défaut est verrouillée : ce sont les domaines dont Claude Code et les installations ont besoin ; elle ne se modifie pas.
5. Un domaine ajouté vaut tout de suite, sans relancer les bacs à sable déjà démarrés (RF-CONT-07) ; la croix « Retirer » vaut de même. « *.domaine » couvre les sous-domaines. Les domaines refusés se lisent dans chaque session ([E2j](#e2j)). Chaque projet peut aussi ajouter ses propres domaines ([E21a](#e21a)) : ils s'ajoutent à cette liste pour ses bacs à sable, et une session à plusieurs projets réunit ceux de ses projets.
6. Le filtrage se fait par nom de domaine : un domaine autorisé reste une sortie possible pour une donnée que l'agent y enverrait. Mieux vaut peu de domaines.
7. Ces réglages sont réservés au poste : aucune session ni aucun agent ne peut les lire pour les contourner ni les modifier (CA-CONT-42). Sur le téléphone, ils se lisent seulement.

**Mobile** : écran poussé en lecture seule, ouvert depuis Réglages. Le tableau devient une liste ; ni champ d'ajout ni croix, et la mention « Modifiable depuis le poste » l'explique.

##### <a id="e11c"></a>E11c · Abonnement Claude

L'abonnement proposé à chaque nouvelle session et le quota qui retient ou arrête les tours. Onglet « Abonnement Claude » des Réglages, après Notifications. Il reprend le bloc de quota qui vivait dans l'isolation.

- **Depuis** l'onglet « Abonnement Claude » des Réglages · le message d'une session retenue par le quota ([E2g](#e2g))
- **Ensuite** [E11a](#e11a) pour l'isolation du bac à sable · [E16b](#e16b) pour choisir l'abonnement au démarrage

Règles de l'écran :

1. L'abonnement par défaut est proposé à chaque nouvelle session ; on peut en choisir un autre au démarrage ([E16b](#e16b)). « Modifier » ouvre un choix parmi les profils surveillés qui ont un accès, avec leur compte, puis « Enregistrer ». Sans aucun accès, la carte le dit et renvoie à une connexion dans un profil surveillé. Cet abonnement est le **profil par défaut** de Bosco : ses autorisations, son modèle et son effort par défaut se règlent dans [E4g](#e4g). Un projet ou un groupe peut choisir un autre profil, et la session a le dernier mot (règle 16 de la fonctionnalité « Sessions »).
2. Deux seuils par fenêtre (5 h et semaine). Au-delà du seuil d'attente, un message à une session retenue est refusé avec la raison (« Quota de l'abonnement : 5 h à 52 %, reprise vers 16:00 ») et un message en attente n'est pas envoyé. Au-delà du seuil d'arrêt, le tour en cours s'interrompt et le fil dit « Tour arrêté : Quota de l'abonnement atteint : fenêtre de 5 h à 81 % ». L'attente reste sous l'arrêt, de 1 à 100 % (CA-CONT-99).
3. Le quota se lit par abonnement : part utilisée de la fenêtre de 5 h et de la semaine, avec l'heure de remise à zéro. Il est lu à chaque tour d'une session pilotée de l'abonnement ; un abonnement jamais lu est considéré libre jusqu'au premier tour, et une fenêtre dont l'heure de remise à zéro est passée repart de 0 %. Les sessions lancées dans un terminal ne sont jamais arrêtées par Bosco.
4. Par défaut, les seuils ne retiennent que les sessions en bac à sable : le poste est laissé tranquille (CA-SESS-116). La seconde option étend la retenue aux sessions pilotées sur le poste (CA-SESS-117). Le choix vaut pour les messages suivants.

**Mobile** : écran poussé en lecture seule, ouvert depuis Réglages : jauges, seuils et portée s'affichent, sans champ ni bouton. Le choix de l'abonnement et les seuils se modifient depuis le poste.

#### <a id="e19"></a>E19 · Conteneurs en cours

[specs](https://specs.bosco.suitebase.dev/ui/reglages/e19.html) · `reglages/e19.html` · implémentation : **Livré**

##### <a id="e19a"></a>E19a · Conteneurs en cours : panneau déplié

Ce que Bosco fait tourner en ce moment, et ce que chaque élément consomme : les bacs à sable démarrés et les tours en cours sur le poste. Le panneau s'ouvre par-dessus n'importe quelle page, ici la vue d'ensemble, qui reste utilisable.

- **Depuis** « Conteneurs » en bas de la barre latérale, sur toutes les pages · sur le téléphone, Réglages › « Conteneurs en cours »
- **Ensuite** [E2j](#e2j) avec « Voir la session » d'un bac à sable · [E2g](#e2g) avec « Arrêter le tour » · [E19c](#e19c) si Docker ne répond pas

Règles de l'écran :

1. « Conteneurs » n'apparaît en bas de la barre latérale que si quelque chose tourne : le nombre de bacs à sable, de tours sur le poste et la mémoire au total, mis à jour toutes les 5 s ; le panneau y ajoute le processeur. Un clic déplie ou replie le panneau, sur n'importe quelle page ; il reste déplié d'une page à l'autre, et l'appareil s'en souvient (règle 13).
2. Deux groupes : « Bacs à sable », une ligne par bac à sable démarré, et « Tours sur le poste », les sessions pilotées dont un tour est en cours. Seul ce que Bosco a lancé est listé : ni les autres conteneurs du poste ni les sessions ouvertes dans un terminal.
3. Le processeur et la mémoire d'un bac à sable se lisent par rapport à son plafond ([E11a](#e11a) : 2 cœurs et 4 Go). À partir de 80 %, la jauge passe en orange avec « Proche du plafond » : au-delà de sa mémoire, un conteneur voit ses commandes échouer. Un tour sur le poste n'a pas de plafond : sa valeur s'affiche seule.
4. Une action par nature, jamais de démarrage à la main. « Voir la session » ouvre la session ([E2j](#e2j)). Un bac à sable s'arrête depuis sa session, pas d'ici. « Arrêter le tour » interrompt le tour en cours de la session pilotée, qui se reprend ensuite ([E2g](#e2g)).
5. Sous chaque bac à sable, ses services de données (règle 12 des sessions, DT-48) : nom, image, état et ce qu'ils consomment, contre leur propre plafond (1 cœur, 1 Go). Ils comptent dans le total. Le tour d'une session en bac à sable se compte avec son bac à sable, jamais parmi les tours sur le poste ; sur le téléphone, la carte du bac à sable liste ses services.

**Mobile** : écran poussé, ouvert depuis Réglages › « Conteneurs en cours ». Une carte par bac à sable (« Voir la session ») et par tour (« Arrêter le tour »), les jauges sous le titre.

##### <a id="e19c"></a>E19c · Conteneurs en cours : Docker ne répond pas

Quand Docker ne répond plus, Bosco ne peut ni mesurer les bacs à sable ni en démarrer. Le résumé le dit au lieu de disparaître, et le panneau montre les dernières mesures, datées.

- **Depuis** « Conteneurs · Docker ne répond pas » en bas de la barre latérale
- **Ensuite** [E19a](#e19a) dès que Docker répond

Règles de l'écran :

1. Le résumé reste affiché quand Docker ne répond pas, en orange avec « Docker ne répond pas » : Bosco ne sait plus si un bac à sable tourne, il ne le cache donc pas.
2. L'encadré dit depuis quand et ce qui ne marche plus. Un message à une session en bac à sable ne peut pas la démarrer tant que Docker ne répond pas ; les sessions pilotées sur le poste ne sont pas touchées. « Réessayer » relance la connexion tout de suite ; sinon Bosco réessaie toutes les 30 s.
3. Les dernières mesures restent visibles, grisées et datées, actions désactivées. Dès que Docker répond, le panneau revient à [E19a](#e19a) avec des valeurs à jour.

**Mobile** : même écran poussé qu'[E19a](#e19a), l'encadré en tête avec « Réessayer » en 44 px.

#### Critères d'acceptation

##### E4 · Sources, téléphone et données

- **CA-REGL-01** · [E4a](#e4a) · Étant donné « Réglages » en bas de la barre latérale, quand la personne l'ouvre, alors la page s'ouvre sur l'onglet Sources et propose six onglets, dans l'ordre : Sources, Téléphone, Notifications, Abonnement Claude, Bac à sable, Données, avec le fil d'Ariane « Réglages › Sources » et « Réglages » actif dans la barre latérale (RF-REGL-01, RF-SESS-15).
- **CA-REGL-02** · [E4a](#e4a) · Étant donné un réglage qui ne concerne qu'un projet ou un groupe (abonnement par défaut du groupe, instructions, domaines du projet, « Où elle tourne »), quand la personne cherche où le régler, alors il se trouve dans la page du projet ou du groupe et jamais dans les six onglets de « Réglages » (RF-REGL-01).
- **CA-REGL-03** · [E4a](#e4a) · Étant donné un réglage modifié sur le poste, quand la personne l'enregistre ou le change, alors il vaut tout de suite, et aucune session ni aucun agent ne peut le modifier (RF-REGL-02, RF-CONT-09).
- **CA-REGL-04** · [E4a](#e4a) · Étant donné l'onglet Sources, quand la personne le lit, alors l'accès depuis le téléphone n'y est plus réglé et se trouve dans l'onglet « Téléphone », celui des notifications ayant aussi son propre onglet ([E4c](#e4c), [E15b](#e15b)) (RF-REGL-01).
- **CA-REGL-05** · [E4a](#e4a) · Étant donné le téléphone, quand la personne touche l'onglet « Réglages » de la barre du bas, alors la racine liste les six onglets (Sources, Téléphone, Notifications, Abonnement Claude, Bac à sable, Données) puis « Conteneurs en cours » ([E19a](#e19a)), chacun ouvrant son écran en lecture seule, le contenu de Sources suivant la liste, et les projets et les groupes ayant leur propre onglet « Projets » (RF-REGL-02, RF-SESS-07).
- **CA-REGL-06** · [E4a](#e4a) · Étant donné le téléphone, quand la personne regarde les sources, alors elles sont des cartes en lecture seule, l'ajout d'un dossier et l'installation du suivi en direct renvoient à l'ordinateur et l'appairage d'un téléphone se déclenche depuis le poste (RF-REGL-02).
- **CA-REGL-07** · [E4c](#e4c) · Étant donné l'onglet « Téléphone » des Réglages, quand la personne l'ouvre, alors il montre l'interrupteur « Accès depuis le téléphone », l'adresse et la liste des téléphones appairés (aucun au départ), « Appairer un téléphone » ouvrant la fenêtre au-dessus de l'onglet, avec le fil d'Ariane « Réglages › Téléphone » (RF-SESS-07, RF-SESS-15).
- **CA-SESS-56** · [E4a](#e4a) · Étant donné une source, quand la personne désactive son interrupteur, alors la lecture de ce dossier s'arrête, rien n'est effacé et les sessions déjà lues restent dans l'historique (RF-SESS-01).
- **CA-SESS-57** · [E4a](#e4a) · Étant donné une version de Claude Code qui change le format des sessions, quand Bosco ne sait plus le lire, alors la source passe « À mettre à jour » et ses nouvelles sessions ne sont plus lues.
- **CA-SESS-186** · [E4a](#e4a) · Étant donné un profil dont le suivi en direct a été installé par une autre version de Bosco (adresse, secret ou événements différents), quand la personne ouvre l'onglet Sources, alors le profil est « À mettre à jour » et « Mettre à jour » réinstalle le suivi en direct.
- **CA-SESS-58** · [E4a](#e4a) · Étant donné un profil sans suivi en direct, quand la personne regarde sa ligne, alors « Installer » ouvre [E4b](#e4b) ; sinon « Vérifier le suivi en direct » y mène (RF-SESS-02, RF-SESS-03).
- **CA-SESS-59** · [E4a](#e4a) · Étant donné le seuil d'inactivité, quand la personne le règle, alors il vaut 15 minutes par défaut et se règle de 5 à 60 minutes (RF-SESS-02).
- **CA-SESS-60** · [E4c](#e4c) · Étant donné l'accès depuis le téléphone, quand la personne ouvre l'onglet « Téléphone » des Réglages pour la première fois, alors il est désactivé et l'activer ouvre la fenêtre d'appairage ; un téléphone appairé se retire d'un clic (RF-SESS-07).
- **CA-SESS-61** · [E4a](#e4a) · Étant donné la notification du bureau, quand la personne ouvre l'onglet « Notifications » des Réglages ([E15b](#e15b)), alors elle est activée par défaut et désactivable, sans toucher au tiroir des notifications (RF-SESS-08).
- **CA-SESS-62** · [E4b](#e4b) · Étant donné le panneau d'installation, quand la personne arrive à l'étape d'installation, alors une copie des réglages actuels du profil est cochée par défaut et l'étape montre les 6 événements suivis et le serveur Bosco ajouté au profil, rien n'étant installé sans clic.
- **CA-SESS-63** · [E4b](#e4b) · Étant donné une installation faite, quand la personne clique sur « Désinstaller », alors les réglages d'avant sont remis.
- **CA-SESS-105** · [E4b](#e4b) · Étant donné un profil dont un autre Bosco du poste suit les sessions (service des développements, application du poste), quand la personne installe le suivi en direct depuis ce Bosco, alors les hooks de l'autre Bosco sont remplacés par les siens, les autres réglages restant intacts ; « Désinstaller » ne retire ensuite que les siens.
- **CA-SESS-64** · [E4b](#e4b) · Étant donné aucune session ouverte dans le profil, quand la personne arrive à la vérification, alors l'étape indique « Ouvre une session Claude Code dans ce profil pour terminer la vérification ».
- **CA-SESS-65** · [E4b](#e4b) · Étant donné la dernière étape terminée, quand la personne clique sur « Terminer », alors la vue d'ensemble [E1b](#e1b) s'ouvre et le bandeau « T'attend » propose « Autoriser » et « Refuser » (RF-SESS-03).
- **CA-SESS-66** · [E4c](#e4c) · Étant donné l'activation de l'accès depuis le téléphone, quand la fenêtre s'ouvre, alors elle donne l'adresse par copie ou par QR code et un code valable 5 minutes, à usage unique, avec 5 essais au plus (RF-SESS-07).
- **CA-SESS-67** · [E4c](#e4c) · Étant donné un code expiré ou dont les essais sont épuisés, quand la personne le saisit, alors il est refusé ; « Générer un nouveau code » en crée un autre et invalide l'ancien.
- **CA-SESS-68** · [E4c](#e4c) · Étant donné un téléphone qui saisit le bon code, quand l'appairage réussit, alors la fenêtre se ferme et le téléphone apparaît dans la liste des téléphones appairés de l'onglet « Téléphone » avec la date d'appairage ; le retirer coupe son accès aussitôt.
- **CA-SESS-69** · [E4c](#e4c) · Étant donné la fenêtre ouverte, quand la personne clique sur « Annuler », alors la fenêtre se ferme sans rien activer de plus.
- **CA-SESS-70** · [E4c](#e4c) · Étant donné un téléphone hors du réseau local, quand il tente de joindre le poste, alors il ne le joint pas, rien n'étant exposé sur Internet ; sur un téléphone appairé, « Autoriser » demande une confirmation (RF-SESS-07).
- **CA-SESS-75** · [E4c](#e4c) · Étant donné un code d'appairage affiché sur le poste, quand la personne scanne le QR code de la fenêtre avec son téléphone, alors la page d'appairage s'ouvre avec le code rempli et le téléphone s'appaire sans rien saisir ; le champ du code n'accepte que 6 chiffres.
- **CA-SESS-77** · [E4d](#e4d) · ~~Étant donné « Dépôts git seulement », activé par défaut, quand une session tourne hors d'un dépôt git (dossier personnel, dossier temporaire), alors elle se range sous « Hors dépôt git » sans créer de dépôt ; désactivé, son dossier de travail compte comme un dépôt.~~ Retiré (17/11/2026, E4d remplacé par les projets choisis, lot 5).
- **CA-SESS-78** · [E4d](#e4d) · ~~Étant donné « Worktrees rattachés à leur dépôt », activé par défaut, quand une session tourne dans un worktree git (comme ceux de `.claude/worktrees/`), alors elle se range avec le dépôt d'origine, sous sa branche, au lieu de compter comme un dépôt à part.~~ Retiré (17/11/2026, E4d remplacé par les projets choisis, lot 5).
- **CA-SESS-79** · [E4d](#e4d) · ~~Étant donné des dossiers de dépôts et des dossiers exclus (`/tmp` par défaut), quand une session tourne dans un dépôt hors des premiers ou dans un des seconds, alors elle se range sous « Hors dépôt git » ; les dossiers exclus l'emportent, sans dossier de dépôts tout le poste compte, et un chemin s'écrit comme dans le terminal (`~/www`).~~ Retiré (17/11/2026, E4d remplacé par les projets choisis, lot 5).
- **CA-SESS-80** · [E4d](#e4d) · ~~Étant donné la liste « Dépôts trouvés », faite des dépôts où une session Claude Code a tourné, les plus récents d'abord, quand la personne masque un dépôt, alors il disparaît de la barre latérale, des filtres, des tâches et du contexte, ses sessions restent dans la vue d'ensemble, et un clic l'affiche de nouveau.~~ Retiré (17/11/2026, E4d remplacé par les projets choisis, lot 5).
- **CA-SESS-81** · [E4d](#e4d) · ~~Étant donné une nouvelle tâche (E6a), quand la personne choisit son dépôt, alors seuls les dépôts git affichés sont proposés, les plus récents d'abord, même si « Dépôts git seulement » est désactivé.~~ Retiré (17/11/2026, E4d remplacé par les projets choisis, lot 5).
- **CA-SESS-82** · [E4d](#e4d) · ~~Étant donné un réglage des dépôts changé, quand la personne revient à la vue d'ensemble, alors les sessions s'y rangent aussitôt selon le réglage, sans relire l'historique ; sur le téléphone, ces réglages se lisent sans pouvoir être changés.~~ Retiré (17/11/2026, E4d remplacé par les projets choisis, lot 5).
- **CA-REGL-15** · [E4a](#e4a) · Étant donné la liste des sources, quand la personne regarde la source « Bacs à sable », alors Bosco l'a ajoutée au premier bac à sable, elle porte le fil des sessions en bac à sable, elle n'a ni interrupteur ni « Gérer » ni suivi en direct à installer ni canal, et sa ligne dit « Piloté par Bosco » (RF-SESS-12).
- **CA-REGL-16** · [E4a](#e4a) · Étant donné la ligne d'un profil (pro, perso) de l'onglet Sources, quand la personne clique sur « Gérer », alors la page de ses réglages s'ouvre ([E4g](#e4g)) : compte, autorisations, modèle et effort par défaut des sessions (RF-REGL-03).

##### E4f · Canal de Bosco

- **CA-SESS-102** · [E4f](#e4f) · Étant donné un profil surveillé, quand la personne installe le canal de Bosco, alors il s'ajoute aux serveurs du profil sans rien remplacer, et Bosco donne la commande qui lance une session avec lui (avec le dossier de configuration pour un profil autre que `~/.claude`) et son alias ; « Retirer » l'enlève.

##### E4g · Réglages d'un profil

- **CA-REGL-17** · [E4g](#e4g) · Étant donné un profil surveillé de l'onglet Sources, quand la personne l'ouvre, alors la page montre son compte et les valeurs par défaut des sessions lancées dans Bosco avec lui (autorisations, modèle, effort), chacune avec son origine (RF-REGL-03).
- **CA-REGL-18** · [E4g](#e4g) · Étant donné les autorisations par défaut du profil, quand la personne ouvre le choix, alors il propose les cinq modes avec leur icône (Demander, Accepter les modifications, Plan, Approuver pour moi, Accès complet), « Approuver pour moi » étant grisé avec sa raison quand le modèle par défaut ne le permet pas, et « Accès complet » choisi ici demande quand même une confirmation à chaque session sur le poste (RF-REGL-03, RF-SESS-17).
- **CA-REGL-19** · [E4g](#e4g) · Étant donné un profil sans réglage de modèle ou d'effort, quand la personne regarde le champ, alors le champ coche « Défaut : Sonnet 5.5 », la valeur du profil Claude Code (« Défaut » seul quand il ne dit rien), et choisir une valeur ici ne modifie jamais les fichiers du profil (RF-REGL-03).
- **CA-REGL-20** · [E4g](#e4g) · Étant donné une session lancée dans Bosco, quand ses autorisations, son modèle ou son effort sont lus, alors le choix de la session l'emporte sur le groupe choisi, puis sur le projet principal, puis sur ces réglages du profil, puis sur ce que dit le profil Claude Code, et une nouvelle session le dit (« défaut du profil pro ») à côté des autorisations et sous l'option « Défaut : … » du modèle et de l'effort (RF-REGL-03, RF-SESS-16).
- **CA-REGL-21** · [E4g](#e4g) · Étant donné « Utilisé par », quand la personne le lit, alors il liste les groupes dont ce profil est le profil par défaut et le nombre de sessions ouvertes, et enregistrer ne change pas ces sessions ouvertes : les réglages valent pour les suivantes (RF-REGL-03).
- **CA-REGL-22** · [E4g](#e4g) · Étant donné le téléphone, quand la personne ouvre un profil depuis sa ligne, alors l'écran est poussé en lecture seule, avec les valeurs et leur origine, sans sélecteur ni bouton, et la mention « Modifiable depuis le poste » (RF-REGL-02, RF-REGL-03).
- **CA-REGL-32** · [E4g](#e4g) · Étant donné un profil surveillé, quand la personne ouvre ses réglages, alors « Accès à l'abonnement » dit « Connexion Claude (/login) » si le profil est connecté, sinon « Aucun accès » avec les deux voies (`/login` dans ce profil, ou « Utiliser un jeton longue durée ») ; le jeton longue durée (`claude setup-token`) se déclare en choisissant le fichier qui le contient, que Bosco vérifie lisible et non vide et dont il ne garde que le chemin, jamais le jeton ; un jeton déclaré l'emporte sur la connexion, « Retirer » l'oublie, un fichier devenu illisible affiche sa raison, et le téléphone lit l'accès sans le changer (RF-REGL-07).
- **CA-REGL-33** · [E4g](#e4g) · Étant donné un profil dont le jeton longue durée est déclaré et se lit, quand la personne lance une session, alors ce profil est proposé comme abonnement dans la nouvelle session ([E16a](#e16a)), l'abonnement par défaut ([E11c](#e11c)) et les valeurs par défaut des groupes et des projets, et chaque tour reçoit le jeton par la variable `CLAUDE_CODE_OAUTH_TOKEN` au moment de son lancement, sur le poste comme en bac à sable, sans que le jeton soit copié dans le bac à sable, écrit dans un journal ou renvoyé par l'API ; un profil surveillé sans accès apparaît grisé dans le choix « Abonnement Claude » avec « aucun accès · à régler dans le profil », qui mène à ses réglages (RF-REGL-07).

##### E4h · Retirer une source

- **CA-REGL-24** · [E4h](#e4h) · Étant donné la ligne d'un profil de l'onglet Sources sur le poste, quand la personne ouvre son menu ⋯ et choisit « Retirer la source », alors une confirmation s'ouvre avec le chemin du profil, le nombre de sessions que Bosco oubliera, ce qui sera retiré du profil et les groupes qui reprendront l'abonnement par défaut ; la source « Bacs à sable » et le téléphone n'ont pas ce menu (RF-REGL-04).
- **CA-REGL-25** · [E4h](#e4h) · Étant donné la confirmation, quand la personne clique sur « Retirer la source », alors la source disparaît de la liste, ses sessions de l'historique, de l'usage et des notifications, ses réglages (E4g) sont oubliés et le suivi en direct, le canal et le serveur de Bosco sont retirés du profil avec ses réglages d'avant remis, sans qu'aucun fichier de session de Claude Code ne soit modifié ni supprimé ; « Annuler » ne change rien (RF-REGL-04).
- **CA-REGL-26** · [E4h](#e4h) · Étant donné un profil retiré qui était le profil par défaut d'un groupe, d'une session en bac à sable ou de Bosco, quand la personne lance ensuite une session, alors elle part avec l'abonnement par défaut, le profil surveillé suivant devenant l'abonnement par défaut s'il le fallait ; une session de ce profil dont un tour tourne empêche le retrait, bouton grisé avec « Une session de ce profil tourne : arrête-la d'abord » (RF-REGL-04).
- **CA-REGL-27** · [E4h](#e4h) · Étant donné un profil retiré, quand la personne le rajoute avec « Ajouter un dossier », alors il revient comme une nouvelle source et ses sessions sont relues selon la période importée (RF-REGL-04, RF-REGL-05).

##### E4i · Données

- **CA-REGL-28** · [E4i](#e4i) · Étant donné l'onglet « Données » des Réglages, quand la personne l'ouvre, alors il montre la période importée (« 30 derniers jours » par défaut, ou « Tout l'historique »), le nombre de sessions importées et la date de la plus ancienne, le nombre de sessions plus anciennes encore présentes dans les profils surveillés, le dossier et la taille de la base de Bosco, et la carte « Réinitialiser Bosco », avec le fil d'Ariane « Réglages › Données » ; sur le téléphone, l'écran est en lecture seule, sans réinitialisation (RF-REGL-01, RF-REGL-05).
- **CA-REGL-29** · [E4i](#e4i) · Étant donné « 30 derniers jours », quand la personne choisit « Tout l'historique », alors les sessions plus anciennes des profils surveillés sont lues en arrière-plan avec le bandeau d'import et rejoignent l'historique et l'usage, puis le choix vaut pour les profils ajoutés ensuite et après un redémarrage ; revenir à « 30 derniers jours » ne retire aucune session déjà importée (RF-REGL-05).

##### E4j · Réinitialiser Bosco

- **CA-REGL-30** · [E4j](#e4j) · Étant donné « Réinitialiser Bosco… », quand la personne l'ouvre, alors la confirmation chiffre ce qui sera effacé, nomme les profils dont le suivi en direct, le canal ou le serveur de Bosco seront retirés et chaque branche de bac à sable pas encore récupérée, et « Tout effacer » reste grisé tant que « RÉINITIALISER » n'est pas écrit (RF-REGL-06).
- **CA-REGL-31** · [E4j](#e4j) · Étant donné le mot écrit, quand la personne clique sur « Tout effacer », alors les tours en cours sont arrêtés, les bacs à sable arrêtés et leurs copies supprimées, ce que Bosco a installé est retiré de chaque profil (réglages d'avant remis), toutes les données de Bosco sont effacées (sources, projets, groupes, sessions, usage, notifications, contexte, téléphones appairés, réglages) et Bosco s'ouvre sur le premier lancement ; aucun fichier des dossiers de Claude Code n'est modifié ni supprimé (RF-REGL-06).

##### E4k · À propos

- **CA-REGL-34** · [E4k](#e4k) · Étant donné l'onglet « À propos » des Réglages, quand la personne l'ouvre, alors il dit la version qui tourne (« 0.3.0-beta.1 · bêta » pour une beta, la version et son commit hors d'une release) et la façon dont Bosco est installé (paquet .deb, AppImage, depuis le dépôt) ; sur le téléphone, l'écran se lit sans réglage, avec la version de l'application Android.
- **CA-REGL-35** · [E4k](#e4k) · Étant donné des releases publiées plus récentes que la version qui tourne, quand Bosco cherche une mise à jour, alors le canal « Stable » propose la plus récente des versions stables et « Bêta » la plus récente, beta comprise, avec ses notes, le paquet .deb à télécharger (l'APK sur le téléphone, rien pour l'AppImage) et la release sur GitHub.
- **CA-REGL-36** · [E4k](#e4k) · Étant donné la recherche automatique, quand Bosco tourne, alors il lit les releases une fois par jour au plus, sans identifiant, et plus du tout quand la recherche est coupée ; une recherche en échec garde son message, s'affiche, et se retente le lendemain ; un canal inconnu est refusé.
- **CA-REGL-37** · [E4k](#e4k) · Étant donné un lancement sur une autre version que le précédent, quand la personne ouvre Bosco, alors le bandeau « Bosco X installé » s'affiche une fois, mène aux nouveautés par « Voir les nouveautés », et ne revient plus une fois fermé ; le premier lancement n'annonce rien.
- **CA-REGL-38** · [E4k](#e4k) · Étant donné une version disponible, quand la personne ouvre une page, alors le bandeau « Version X disponible » propose les nouveautés et le fichier à télécharger ; fermé, il ne revient plus pour cette version, que l'onglet À propos continue de montrer.
- **CA-REGL-39** · [E4k](#e4k) · Étant donné le journal des versions embarqué avec la version qui tourne, quand la personne ouvre l'onglet À propos, alors les nouveautés s'affichent en Markdown, une section par version, changements groupés par type et liés à leur PR.

##### E11a · Isolation du bac à sable

- ~~**CA-CONT-39** · [E11a](#e11a) · Étant donné une tâche du worker, quand elle tourne, alors elle a son conteneur jetable, supprimé à la fin, et seule la branche reste (RF-CONT-06).~~ Retiré (17/11/2026, worker et tâches mis de côté : E11a décrit désormais le bac à sable des sessions).
- ~~**CA-CONT-40** · [E11a](#e11a) · Étant donné le plafond de 4 agents atteint ou une mémoire insuffisante au-delà de la marge gardée libre, quand une tâche est lancée, alors elle reste « En file » avec la raison et part dès qu'une place se libère (RF-CONT-06).~~ Retiré (17/11/2026, worker et tâches mis de côté : E11a décrit désormais le bac à sable des sessions).
- **CA-CONT-41** · [E11a](#e11a) · Étant donné les ressources plafonnées pour chaque bac à sable, quand la personne consulte l'écran, alors elle voit la mémoire, les processeurs et le nombre de processus, et l'utilisateur sans droits d'administration est verrouillé, sans pouvoir être désactivé (RF-CONT-06).
- **CA-CONT-42** · [E11a](#e11a) · Étant donné les réglages d'isolation, quand une session ou un agent tente de les lire ou de les modifier, alors cela n'est pas possible : ils sont réservés à la personne (RF-CONT-09).

- **CA-CONT-98** · [E11c](#e11c) · Étant donné l'abonnement Claude, quand la personne ouvre le bloc « Quota de l'abonnement » de l'onglet « Abonnement Claude » des Réglages, alors chaque abonnement montre l'usage de sa fenêtre de 5 h et de sa semaine, avec l'heure de remise à zéro, lu au dernier tour d'une session de cet abonnement ; une fenêtre dont l'heure de remise à zéro est passée repart de 0 % (RF-SESS-13).
- **CA-CONT-99** · [E11c](#e11c) · Étant donné les seuils du quota, quand la personne les change, alors ils valent dès le prochain message ou le prochain tour ; un seuil d'attente doit rester sous son seuil d'arrêt, entre 1 et 100 %, sinon le champ est refusé avec un message (RF-SESS-13).
- **CA-REGL-08** · [E11a](#e11a) · Étant donné l'onglet « Bac à sable » des Réglages, quand la personne l'ouvre depuis « Réglages » en bas de la barre latérale, alors il s'affiche sans sous-onglet, avec le fil d'Ariane « Réglages › Bac à sable », et un conteneur par session en bac à sable s'arrête après 30 minutes sans message et repart au message suivant, la copie restant jusqu'à ce que la branche soit récupérée (RF-SESS-12, RF-REGL-01).
- **CA-REGL-09** · [E11a](#e11a) · Étant donné le tableau de ce que l'agent voit, quand la personne le lit, alors il résume fichiers, secrets et réseau, seul l'accès à l'abonnement Claude de la session est transmis (ni compte GitHub, ni .npmrc, ni connecteur) et l'image est la même pour tous les bacs à sable (RF-SESS-12).
- **CA-REGL-10** · [E11a](#e11a) · Étant donné la liste des domaines autorisés, quand la personne ajoute un domaine (ou `*.domaine` pour ses sous-domaines) ou le retire par sa croix, alors le changement vaut tout de suite sans relancer les bacs à sable déjà démarrés, la liste par défaut étant verrouillée ; l'avertissement rappelle qu'un domaine autorisé reste une sortie possible pour une donnée (RF-CONT-07).
- **CA-REGL-11** · [E11a](#e11a) · Étant donné le téléphone, quand la personne ouvre l'onglet « Bac à sable » depuis Réglages, alors l'écran est poussé en lecture seule, le tableau devient une liste, sans champ d'ajout ni croix, avec la mention « Modifiable depuis le poste » (RF-REGL-02).
- **CA-CONT-108** · [E11a](#e11a) · Étant donné les domaines propres à un projet ([E21a](#e21a)), quand une session tourne en bac à sable, alors ils s'ajoutent à la liste générale pour les bacs à sable de ce projet, une session à plusieurs projets réunit ceux de ses projets, et un domaine ajouté vaut tout de suite sans relancer les bacs à sable déjà démarrés (RF-CONT-07).

##### E11c · Abonnement Claude

- **CA-SESS-116** · [E11c](#e11c) · Étant donné l'abonnement d'une session au-delà de son seuil d'attente, et les seuils réglés pour les sessions en bac à sable, quand la personne démarre une session en bac à sable ou lui écrit, alors le message est refusé avec la raison (« Quota de l'abonnement : 5 h à 52 %, reprise vers 16:00 »), et une session pilotée sur le poste démarre comme avant (RF-SESS-13).
- **CA-SESS-117** · [E11c](#e11c) · Étant donné les seuils réglés pour les sessions en bac à sable et pilotées sur le poste, quand l'abonnement dépasse le seuil d'attente, alors une session pilotée sur le poste est aussi retenue ; au-delà du seuil d'arrêt, le tour en cours s'interrompt et le fil dit « Tour arrêté » avec la raison (RF-SESS-13).
- **CA-REGL-12** · [E11c](#e11c) · Étant donné l'onglet « Abonnement Claude » des Réglages, quand la personne l'ouvre, alors il vient après Notifications, le fil d'Ariane est « Réglages › Abonnement Claude » et la carte propose l'abonnement par défaut de chaque nouvelle session ; « Modifier » ouvre un choix parmi les profils surveillés qui ont un accès, avec leur compte, puis « Enregistrer », et sans aucun accès la carte le dit et renvoie à une connexion dans un profil surveillé (RF-SESS-13, RF-REGL-01).
- **CA-REGL-13** · [E11c](#e11c) · Étant donné un abonnement jamais lu, quand la personne consulte le quota, alors il est considéré libre jusqu'au premier tour d'une session pilotée de cet abonnement, et les sessions lancées dans un terminal ne sont jamais arrêtées par Bosco (RF-SESS-13).
- **CA-REGL-14** · [E11c](#e11c) · Étant donné le téléphone, quand la personne ouvre l'onglet « Abonnement Claude » depuis Réglages, alors l'écran est poussé en lecture seule : jauges, seuils et portée s'affichent sans champ ni bouton, le choix de l'abonnement et les seuils se modifiant depuis le poste (RF-REGL-02).
- **CA-REGL-23** · [E11c](#e11c) · Étant donné l'abonnement par défaut de l'onglet « Abonnement Claude », quand la personne le consulte, alors il est le profil par défaut de Bosco, ses autorisations, son modèle et son effort par défaut se règlent dans [E4g](#e4g), et un projet ou un groupe peut choisir un autre profil, la session ayant le dernier mot (RF-SESS-13, RF-SESS-16).
- **CA-CONT-181** · [E19a](#e19a) · Étant donné une session en bac à sable dont un tour est en cours, quand la personne lit le panneau, alors la session n'apparaît que sous « Bacs à sable », jamais parmi les « Tours sur le poste » ni avec « Arrêter le tour » (RF-CONT-13).
- **CA-CONT-182** · [E19a](#e19a) · Étant donné un bac à sable dont le projet a des services de données, quand la personne lit le panneau, alors chaque service s'affiche sous son bac à sable avec son image, son état et ce qu'il consomme contre son plafond, et compte dans le total (RF-CONT-13).

##### E19a · Conteneurs en cours : panneau déplié

- **CA-CONT-70** · [E19a](#e19a) · Étant donné que rien ne tourne, quand la personne regarde le bas de la barre latérale, alors « Conteneurs » n'y figure pas ; dès qu'un bac à sable ou un tour de session pilotée tourne, il apparaît avec le nombre de bacs à sable, de tours sur le poste et la mémoire au total, mis à jour toutes les 5 s (RF-CONT-13).
- **CA-CONT-71** · [E19a](#e19a) · Étant donné le résumé « Conteneurs », quand la personne clique dessus, alors le panneau se déplie par-dessus la page, qui reste utilisable ; il reste déplié d'une page à l'autre, et l'appareil s'en souvient après un rechargement ; un nouveau clic ou « Replier » le replie.
- **CA-CONT-72** · [E19a](#e19a) · Étant donné des bacs à sable démarrés et une session pilotée en cours, quand la personne lit le panneau, alors il montre deux groupes : « Bacs à sable » (une ligne par bac à sable démarré) et « Tours sur le poste » (les sessions pilotées dont un tour est en cours) ; aucun autre conteneur du poste ni aucune session ouverte dans un terminal n'y figure.
- **CA-CONT-73** · [E19a](#e19a) · Étant donné un conteneur à 80 % ou plus de son plafond de processeur ou de mémoire (2 cœurs et 4 Go par bac à sable), quand le panneau s'affiche, alors sa valeur passe en orange avec « Proche du plafond » ; une session pilotée, sans plafond, affiche sa valeur seule.
- **CA-CONT-74** · [E19a](#e19a) · Étant donné les lignes du panneau, quand la personne agit, alors « Voir la session » d'un bac à sable ouvre la session ([E2j](#e2j)), un bac à sable ne s'arrête que depuis sa session, « Arrêter le tour » interrompt la session pilotée, qui se reprend ensuite ([E2g](#e2g)) ; aucun bouton ne démarre un conteneur.
- **CA-CONT-75** · ~~[E19a](#e19a) · Étant donné le pied du panneau, quand la personne le lit, alors il donne les agents au travail sur le plafond et la mémoire disponible au-delà de la marge gardée libre ([E11a](#e11a)).~~ Retiré (17/11/2026, tâches et worker retirés des specs, DT-43).
- **CA-CONT-76** · [E19a](#e19a) · Étant donné un mobile, quand la personne ouvre « Conteneurs en cours » depuis Réglages, alors un écran poussé montre une carte par bac à sable (« Voir la session ») et par tour (« Arrêter le tour »), les jauges sous le titre.

##### E19c · Conteneurs en cours : Docker ne répond pas

- **CA-CONT-80** · [E19c](#e19c) · Étant donné que Docker ne répond plus, quand la personne regarde la barre latérale, alors « Conteneurs » reste affiché, en orange, avec « Docker ne répond pas ».
- **CA-CONT-81** · [E19c](#e19c) · Étant donné le panneau ouvert pendant la panne, quand la personne le lit, alors un encadré dit depuis quand Docker ne répond pas et ce qui ne marche plus, et les dernières mesures restent visibles, grisées et datées, leurs actions désactivées.
- **CA-CONT-82** · [E19c](#e19c) · Étant donné la panne, quand la personne clique sur « Réessayer », alors la connexion est retentée tout de suite ; sinon Bosco réessaie toutes les 30 s, et dès que Docker répond, le panneau revient à [E19a](#e19a) avec des valeurs à jour.

##### E11b · Isolation du worker : sortie réseau et secrets

- **CA-CONT-43** · [E11b](#e11b) · Étant donné la liste par défaut, quand la personne consulte les domaines, alors ils sont verrouillés et ne se retirent pas (RF-CONT-07).
- **CA-CONT-44** · [E11b](#e11b) · Étant donné un domaine ajouté par nom, ou par `*.domaine` pour ses sous-domaines, quand la personne le retire d'un clic, alors il disparaît de la liste, et tout domaine absent de la liste est refusé (RF-CONT-07).
- **CA-CONT-45** · [E11b](#e11b) · Étant donné un accès refusé, quand la personne consulte les refus, alors chaque refus est visible avec l'heure, la tâche et le domaine, et « Autoriser ce domaine » l'ajoute à la liste sans relancer la tâche (RF-CONT-07).
- **CA-CONT-46** · [E11b](#e11b) · Étant donné le filtrage par nom de domaine, quand la personne ouvre l'écran, alors l'avertissement reste affiché : un domaine autorisé reste une sortie possible pour un agent qui voudrait y envoyer des données (RF-CONT-07).
- **CA-CONT-47** · [E11b](#e11b) · Étant donné une tâche terminée, quand la personne consulte son dossier temporaire, alors les copies de l'accès Claude et du .npmrc ont été supprimées avec lui, et les accès des intégrations et les réglages du poste n'ont jamais été transmis (RF-CONT-05).
- **CA-CONT-48** · [E11b](#e11b) · Étant donné une tâche du worker, quand elle tourne, alors elle compte dans les limites de l'abonnement Claude du profil choisi (RF-CONT-12).
- **CA-CONT-67** · [E11b](#e11b) · Étant donné plusieurs profils surveillés, quand la personne clique sur « Modifier » à côté de l'abonnement Claude, alors seuls les profils qui ont un accès sont proposés, chacun avec son compte ; le profil choisi s'affiche avec son compte et vaut pour les tâches suivantes (RF-CONT-12).
- **CA-CONT-68** · [E11b](#e11b) · Étant donné un .npmrc au chemin choisi (`~/.npmrc` par défaut), quand une tâche démarre, alors elle en reçoit une copie en lecture seule, les domaines de ses registres sont autorisés d'office et listés par scope, et ses jetons ne s'affichent jamais ; un chemin relatif est refusé (RF-CONT-05).
- **CA-CONT-69** · [E11b](#e11b) · Étant donné plusieurs comptes connectés à GitHub CLI sur le poste, quand la personne regarde le compte GitHub par défaut, alors c'est le compte actif de GitHub CLI tant qu'elle n'en choisit pas un autre parmi les comptes connectés ; ce compte sert à Bosco sur le poste et n'est jamais transmis à l'agent (RF-CONT-05).
- **CA-CONT-91** · [E11b](#e11b) · Étant donné la lecture Jira et Confluence désactivée, ce qui est le cas par défaut, quand une tâche du worker démarre, alors son agent n'a aucun connecteur claude.ai ni serveur MCP, et `mcp-proxy.anthropic.com` n'est pas dans la liste des domaines (RF-CONT-14).
- **CA-CONT-92** · [E11b](#e11b) · Étant donné la lecture activée, quand une tâche du worker démarre, alors son agent peut appeler les seuls outils de lecture du connecteur Atlassian (ticket, liens distants d'un ticket, recherche JQL, page, sous-pages, recherche CQL, sites accessibles) ; tout autre outil de ce connecteur, et tout autre connecteur, lui est refusé, et aucun accès n'est copié dans son conteneur (RF-CONT-14).
- **CA-CONT-93** · [E11b](#e11b) · Étant donné la lecture activée, quand la personne consulte les domaines, alors `mcp-proxy.anthropic.com` figure dans la liste par défaut, verrouillé ; désactivée, il n'y figure plus (RF-CONT-07, RF-CONT-14).
- **CA-CONT-94** · [E11b](#e11b) · Étant donné un agent qui lit un ticket, une page ou lance une recherche par le connecteur, quand la personne ouvre le journal de la tâche, alors chaque lecture y est notée avec ce qui a été lu (clé du ticket, page ou recherche) (RF-CONT-14).
- **CA-CONT-95** · [E11b](#e11b) · Étant donné la lecture activée et un compte claude.ai sans connecteur Atlassian branché, quand une tâche démarre, alors le journal de la tâche dit que le connecteur est indisponible et la tâche continue sans lui (RF-CONT-14).
- **CA-CONT-96** · [E11b](#e11b) · Étant donné l'interrupteur de lecture, quand la personne le change sur le poste, alors le choix vaut pour les tâches qui démarrent ensuite ; sur le téléphone, il est en lecture seule, et aucune session ni aucun agent ne peut le changer (RF-CONT-09, RF-CONT-14).

##### E12a · Environnement de test d'un projet

- **CA-CONT-49** · [E12a](#e12a) · Étant donné le projet et sa branche de départ (ici develop), quand la personne consulte l'écran, alors les services de test sont lus dans le fichier des services de test de cette branche, jamais dans celle d'une tâche non relue (RF-CONT-08).
- **CA-CONT-50** · [E12a](#e12a) · Étant donné le choix « Automatique », quand les services sont lancés, alors ceux qui ont une image le sont, sauf l'application elle-même et les images exclues par défaut ; « Choisir » permet de cocher les services un à un et « Aucun » désactive les services de test (RF-CONT-08).
- **CA-CONT-51** · [E12a](#e12a) · Étant donné des options de lancement retirées par sécurité, quand la personne consulte les services écartés, alors elle voit les ports publiés et les volumes nommés écartés, rien n'est publié sur le poste et les données sont jetables (RF-CONT-08).
- **CA-CONT-52** · [E12a](#e12a) · Étant donné des services de test lancés, quand l'agent les joint, alors ils sont sur un réseau privé sans Internet, joints par leur nom (database, redis) et non par une adresse (RF-CONT-08).
- **CA-CONT-53** · [E12a](#e12a) · Étant donné un service qui ne démarre pas à temps, quand la tâche est lancée, alors elle continue sans services, l'agent en est prévenu et l'échec n'est pas bloquant (RF-CONT-08).
- **CA-CONT-54** · [E12a](#e12a) · Étant donné un projet sans image choisie, quand une tâche est lancée, alors l'image par défaut décrite dans [E11a](#e11a) s'applique (RF-CONT-06).

##### E19b · Conteneurs en cours : redémarrer un service de test

- **CA-CONT-77** · [E19b](#e19b) · Étant donné un service de test, quand la personne clique sur « Redémarrer », alors la confirmation nomme la tâche qui l'utilise et ce qu'elle perd ; « Garder le service » ferme sans rien faire ; un agent n'a pas d'action « Redémarrer ».
- **CA-CONT-78** · [E19b](#e19b) · Étant donné la confirmation, quand la personne redémarre le service, alors il redémarre sans être recréé (ses données de test restent), sa ligne affiche « Redémarrage… » puis ses valeurs reviennent dès que sa vérification d'état répond, et le journal de la tâche note le redémarrage avec l'heure ; l'agent n'est pas prévenu.
- **CA-CONT-79** · [E19b](#e19b) · Étant donné un service qui ne répond pas dans les 180 s après son redémarrage, quand l'attente se termine, alors sa ligne passe « En échec » et le journal de la tâche le note.

##### E19d · Conteneurs en cours : restés après une tâche

- **CA-CONT-83** · [E19d](#e19d) · Étant donné un conteneur dont la tâche est finie (validée, rejetée, en échec, annulée), resté après un arrêt brutal de Bosco ou une suppression qui a échoué, quand la personne ouvre le panneau, alors il figure en tête dans « Restés après leur tâche », avec l'heure de la prochaine suppression automatique.
- **CA-CONT-84** · [E19d](#e19d) · Étant donné des conteneurs restés, quand Bosco démarre puis toutes les heures, alors il les supprime ; « Supprimer » et « Tout supprimer maintenant » les suppriment tout de suite, sans confirmation.
- **CA-CONT-85** · [E19d](#e19d) · Étant donné des conteneurs restés, quand la personne lit les totaux, alors ils ne comptent ni dans le processeur, ni dans la mémoire, ni dans la capacité du worker, ni dans le résumé de la barre latérale ; seule la place prise sur le disque est indiquée.

## <a id="4-interface-et-identite-visuelle"></a>4. Interface et identité visuelle

### <a id="41-principes"></a>4.1 Principes

Disposition retenue : proposition A « Tour de contrôle », avec les colonnes d'état de la proposition B en second regroupement. Barre latérale permanente (navigation, dépôts, profils, état des sources). L'écran d'accueil répond d'abord à « qui attend ma réponse ? » par un bandeau en tête. Thème « Atelier clair », densité standard. L'interface est en français et tutoie l'utilisateur.

- **Chargement** : un écran qui attend ses données garde sa forme, avec des blocs animés à la place du contenu (liste, détail et sa colonne, cartes de réglages, formulaire), jamais une page vide ni une roue seule ; les lecteurs d'écran entendent « Chargement ». Le fil d'une session montre aussi ses lignes animées tant que la conversation se lit. Sans mouvement quand le système en demande moins.

### <a id="42-logo"></a>4.2 Logo

Le logo est le sifflet de bosco, l'appeau avec lequel le maître d'équipage appelle l'équipage : Bosco appelle le développeur quand une session a besoin de lui. Pictogramme blanc sur `primary`, sur une grille de 24 px avec un trait de 2 px. Deux fichiers, dans les specs (`specs/ui/assets/`), à reprendre tels quels :

- `logo.svg` : le sifflet complet, avec sa chaînette, pour 24 px et plus ;
- `favicon.svg` : sans la chaînette, avec un trait plus épais, pour 16 et 32 px (favicon, icône de notification du bureau).

Dans l'interface, le pictogramme est tracé en ligne et prend la couleur du texte (`currentColor`). Il est décoratif à côté du nom sur ordinateur (`aria-hidden`) et porte le nom « Bosco » dans l'en-tête du téléphone, où il est seul (`role="img"`).

### <a id="43-identite-visuelle-tokens"></a>4.3 Identité visuelle (tokens)

Les tokens sont le contrat entre les maquettes et le code : ils se reprennent tels quels (bloc `@theme` de Tailwind CSS v4). Les maquettes et l'application emploient les classes de daisyUI 5.7.50, avec un thème daisyUI pointé sur ces tokens (`base-100` → `surface`, `base-200` → `surface-alt`, `base-300` → `line`, `base-content` → `ink`, `error` → `danger`, rayons et hauteur des champs tirés des tokens) : une couleur se change dans les tokens, jamais dans le thème (DT-25).

| Token | Valeur | Usage |
|---|---|---|
| `font-sans` | `"Instrument Sans", ui-sans-serif, system-ui, sans-serif` |  |
| `font-display` | `"Instrument Sans", ui-sans-serif, system-ui, sans-serif` |  |
| `font-mono` | `"JetBrains Mono", ui-monospace, monospace` |  |
| `color-canvas` | `#f3f6f5` |  |
| `color-surface` | `#ffffff` |  |
| `color-surface-alt` | `#ebf0ef` |  |
| `color-line` | `#d9e1df` |  |
| `color-line-strong` | `#7f8c88` |  |
| `color-ink` | `#142321` |  |
| `color-muted` | `#52615d` |  |
| `color-nav` | `#ffffff` |  |
| `color-nav-ink` | `#142321` |  |
| `color-nav-muted` | `#52615d` |  |
| `color-nav-active` | `#dfeeeb` |  |
| `color-primary` | `#0d6e66` |  |
| `color-primary-hover` | `#0a5751` |  |
| `color-primary-soft` | `#dfeeeb` |  |
| `color-on-primary` | `#ffffff` |  |
| `color-success` | `#1f7a45` |  |
| `color-success-soft` | `#e2f2e8` |  |
| `color-warning` | `#8a5300` |  |
| `color-warning-soft` | `#fcefd4` |  |
| `color-danger` | `#b42318` |  |
| `color-danger-soft` | `#fce8e6` |  |
| `color-on-danger` | `#ffffff` |  |
| `color-info` | `#1d5ba3` |  |
| `color-info-soft` | `#e4effb` |  |
| `color-series-1` | `#2a78d6` |  |
| `color-series-2` | `#eb6834` |  |
| `color-series-3` | `#1baf7a` |  |
| `color-series-4` | `#eda100` |  |
| `radius-control` | `0.375rem` |  |
| `radius-card` | `0.625rem` |  |
| `spacing-control` | `2.25rem` |  |
| `spacing-row` | `3rem` |  |
| `shadow-card` | `0 1px 2px rgb(20 35 33 / 0.06)` |  |
| `shadow-overlay` | `0 12px 32px rgb(20 35 33 / 0.18)` |  |
| `color-overlay` | `#1423214d` | voile sous les fenêtres et panneaux (bg-overlay) : encre à 30 % |

### <a id="44-composants"></a>4.4 Composants

Classes de daisyUI employées par les maquettes, reprises par les composants de l'application : `btn` (`btn-primary` principal, `btn-outline` secondaire, `btn-ghost` discret, `btn-error`, tailles `btn-sm` et `btn-xs`, `btn-block` sur mobile), `badge badge-soft` par état (`badge-ghost` pour le neutre), `input`, `checkbox`, `toggle` (état par `aria-checked`), `table`, `kbd`, `modal` et `modal-box` (`modal-bottom` pour les feuilles mobiles). Les couleurs et les mises en page passent par les tokens (`bg-surface`, `text-muted`, `border-line`) ; les panneaux latéraux et les cartes restent en utilitaires des tokens.

| Composant | Rôle | Écrans |
|---|---|---|
| Coquille desktop et mobile | Barre latérale, ou en-tête et onglets bas | Tous |
| Écran poussé mobile | Retour, titre, menu | Détails |
| Badge d'état | Un libellé et une couleur par état, partout identiques | Tous |
| Bandeau d'attente | Sessions qui t'attendent, avec leur question | [E1b](#e1b) |
| Carte d'autorisation | Commande, motif, Refuser, Autoriser | [E2b](#e2b) |
| Carte de session | Colonnes par état, mini-fil des trois dernières actions | [E1d](#e1d) |
| Fil d'événements | Messages et actions, repliables | [E2a](#e2a) |
| Vue de diff | Fichiers et lignes modifiés | E2c, E7a |
| Tableau d'origine | Valeur effective et origine d'un réglage | E8a |
| Modale et feuille mobile | Confirmations | E7b, E7c, E13c |
| Panneau latéral | Détails sans quitter l'écran | [E4b](#e4b), [E9f](#e9f), E10b |

### <a id="45-responsive-et-mobile"></a>4.5 Responsive et mobile

Deux tailles de référence : desktop 1280 × 820, mobile 390 × 844. Point de rupture principal à 768 px. Chaque écran a sa maquette mobile. Sur téléphone, on consulte et on répond ; on configure sur le poste. Saisie d'un chemin, d'une décision ou d'un socle, droits, isolation et intégrations renvoient au poste. Cibles tactiles de 44 px au moins.

### <a id="46-accessibilite"></a>4.6 Accessibilité

Niveau visé : WCAG 2.2 AA. Contrastes du thème vérifiés le 06/11/2026. Un état n'est jamais porté par la seule couleur : il a toujours son libellé. Navigation complète au clavier sur desktop, focus visible, animations désactivées si le système le demande.

## <a id="5-exigences-non-fonctionnelles"></a>5. Exigences non fonctionnelles

| Id | Catégorie | Exigence | Vérification |
|---|---|---|---|
| **NF-01** | Temps réel | Avec le suivi en direct, un changement d'état d'une session apparaît en moins de 3 s | Test de bout en bout chronométré sur une vraie session |
| **NF-02** | Performance | La vue d'ensemble s'affiche en moins de 1 s avec 3 180 sessions en base | Mesure sur un jeu de données de cette taille |
| **NF-03** | Performance | Une recherche dans l'historique répond en moins de 500 ms sur 3 180 sessions | Mesure automatisée |
| **NF-04** | Sobriété | Au repos, Bosco consomme moins de 400 Mo de mémoire et moins de 1 % de processeur | Mesure sur le poste pendant 10 min |
| **NF-05** | Autonomie | Si Bosco est arrêté, Claude Code continue normalement : un hook en échec ne bloque aucune session | Test : arrêter Bosco pendant une session |
| **NF-06** | Reprise | Au redémarrage, Bosco rattrape les sessions écrites pendant son arrêt | Test d'arrêt et de relance |
| **NF-07** | Reprise | Mise de côté avec les tâches (17/11/2026, DT-43) : un redémarrage du service n'interrompait pas les tâches du worker. | — |
| **NF-08** | Résilience | Une ligne de transcript inconnue n'arrête pas l'ingestion : elle est ignorée et comptée | Test sur des fichiers altérés |
| **NF-09** | Compatibilité | Le comportement de RF-SESS-03 est vérifié par un test automatisé à chaque nouvelle version de Claude Code | Test d'intégration avec une vraie session |
| **NF-10** | Capacité | Mise de côté avec les tâches (17/11/2026, DT-43) : le worker faisait tourner 4 agents en parallèle. | — |
| **NF-11** | Isolation | Un agent en bac à sable ne peut lire ni le dossier personnel, ni les autres projets que ceux de sa session, ni joindre un domaine hors liste | Test d'évasion automatisé |
| **NF-12** | Nettoyage | Un bac à sable supprimé ne laisse ni conteneur, ni réseau, ni dossier temporaire, même après un arrêt brutal | Test d'arrêt brutal, nettoyage au démarrage |
| **NF-13** | Sécurité | Sans accès téléphone activé, Bosco n'écoute sur aucune interface réseau autre que la boucle locale et le pont des conteneurs | Vérification des ports ouverts |
| **NF-14** | Sécurité | Un téléphone n'accède à rien avant l'appairage ; le code vaut 5 min, un seul usage, 5 essais | Test automatisé |
| **NF-15** | Sécurité | Aucun accès d'intégration ni identifiant du poste n'apparaît dans un journal ou chez un agent | Revue et test de recherche de secrets |
| **NF-16** | Données | Rien ne quitte le poste, hors les appels de Claude Code, des intégrations configurées et la recherche des releases (NF-20) | Revue des appels sortants |
| **NF-17** | Conservation | Tout l'historique est conservé, même après effacement par Claude Code (30 jours par défaut) | Test sur une session purgée |
| **NF-18** | Accessibilité | WCAG 2.2 AA sur les écrans desktop | Contrôle automatisé puis revue |
| **NF-19** | Qualité | Chaque critère d'acceptation est couvert par un test qui le cite | `trace.mjs` |
| **NF-20** | Données | La recherche d'une version plus récente est un GET en lecture aux releases publiques de GitHub, une fois par jour au plus, sans identifiant ni cookie, avec un agent utilisateur générique ; elle se coupe dans l'onglet À propos | Test du rythme sur une horloge factice, revue de l'appel |

## <a id="6-architecture"></a>6. Architecture

### <a id="61-vue-densemble"></a>6.1 Vue d'ensemble

```mermaid
flowchart LR
  U[Développeur] --> W[Bosco sur le poste]
  T[Téléphone appairé] -. réseau local .-> W
  CC[Sessions Claude Code] -- hooks et MCP --> W
  W -- lit --> F[Fichiers de session]
  W -- pilote --> D[Docker]
  D --> A[Agents du worker]
  W --> G[GitHub]
  A -- proxy filtré --> C[API Claude, connecteurs claude.ai et registres]
```

Bosco est une application locale : tout tourne sur le poste. Elle observe les sessions Claude Code, leur répond quand c'est permis, et lance des agents isolés dans Docker.

### <a id="62-composants"></a>6.2 Composants

```mermaid
flowchart TB
  subgraph Service utilisateur
    API[API et interface web]
    ING[Ingestion]
    BUS[Bus d'événements]
    MCP[Serveur MCP]
  end
  DB[(SQLite)]
  WK[Processus worker]
  EG[Proxy de sortie]
  AG[Conteneurs d'agents]
  SV[Services de test]
  ING --> DB
  ING --> BUS --> API
  API --> DB
  WK --> DB
  WK --> AG
  WK --> SV
  AG --> EG
  AG --> MCP
```

Chaque composant suit l'architecture hexagonale (DT-15) : le domaine et ses cas d'usage sont partagés, les composants n'en sont que des adaptateurs. Le service et le worker sont deux processus distincts, qui partagent la même base.

| Composant | Rôle | Lots |
|---|---|---|
| Ingestion | Lit les transcripts, reçoit les hooks, normalise, calcule l'état, copie en base | 1 |
| Bus d'événements | Pousse chaque changement vers les flux SSE | 1 |
| API et interface web | API NestJS (REST, flux SSE), Next.js hébergé dans le même processus, notifications du bureau | 1, 2, 3 |
| Serveur MCP | Tâches pour « Ma session », propositions de décisions | 2, 3 |
| Processus worker | File, dépendances, copie du dépôt, agents, services, rapatriement de branche | 2, 3 |
| Proxy de sortie | Filtre le réseau des agents par nom de domaine | 3 |
| CLI `bosco` | Démarrer, état, `bosco resume` | 1 |

### <a id="63-flux-principaux"></a>6.3 Flux principaux

**Autorisation demandée** ([E2b](#e2b), RF-SESS-03). Le dialogue du terminal et le hook démarrent ensemble : la première réponse l'emporte. Comportement vérifié sur Claude Code 2.1.319 dans les deux sens, non documenté.

```mermaid
sequenceDiagram
  participant S as Session Claude Code
  participant V as Bosco
  participant U as Développeur
  S->>V: PermissionRequest (hook HTTP)
  S-->>U: Dialogue dans le terminal
  V-->>U: Bandeau et notification
  alt Réponse dans Bosco
    U->>V: Autoriser ou Refuser (motif)
    V-->>S: Réponse du hook
  else Réponse dans le terminal
    U->>S: Choix dans le dialogue
    S-->>V: Hook annulé, action suivante reçue
    V-->>U: « Répondu ailleurs »
  end
```

**Tâche du worker** (E5b, E7a, règle 01 des tâches).

```mermaid
sequenceDiagram
  participant V as Service
  participant W as Worker
  participant D as Docker
  participant A as Agent
  V->>W: Tâche prête
  W->>W: Vérifie place, mémoire, préalables
  W->>D: Réseau privé et services de test
  W->>D: Conteneur de l'agent, copie du dépôt
  D->>A: Démarre avec consigne et contexte
  A-->>W: Événements en flux
  W-->>V: Journal et usage
  A->>W: Compte rendu
  W->>W: Rapatrie la branche, archive la session
  W->>D: Supprime conteneurs et réseau
  W-->>V: Tâche à relire
```

**Découverte d'une session** (RF-SESS-01). L'ingestion surveille les dossiers de chaque profil et reprend chaque fichier à sa dernière position. Les hooks donnent le temps réel ; les transcripts donnent l'historique et rattrapent ce qui a été manqué.

### <a id="64-modele-de-donnees"></a>6.4 Modèle de données

```mermaid
erDiagram
  SOURCE ||--o{ SESSION : contient
  PROJET ||--o{ SESSION : "travaille dans"
  SESSION }o--o{ PROJET : "voit aussi"
  GROUPE }o--o{ PROJET : "réunit"
  SESSION ||--o{ EVENEMENT : journalise
  TACHE ||--o| SESSION : "s'exécute dans"
  PROJET ||--o{ TACHE : cible
  TACHE }o--o{ TACHE : "attend"
  PROJET ||--o{ DECISION : porte
  DECISION ||--o{ VERSION_DECISION : historise
  TACHE ||--o{ LIEN : possède
  TELEPHONE ||--o{ ACCES : appaire
```

Règles d'intégrité tirées des specs :

- une session a un seul état (RF-SESS-02), une tâche aussi (règle 02 des tâches) ;
- un événement a un numéro séquentiel et n'est jamais modifié ;
- une dépendance entre tâches ne forme pas de boucle ;
- un projet a un chemin unique ; un groupe a un nom unique et un projet principal tant qu'il a des projets (RF-CONT-19) ;
- une décision acceptée change par une nouvelle version, jamais en place (RF-CONT-11) ;
- une tâche en mode Ma session n'a pas de garde-fous (règle 05 des tâches).

Droits, plafonds et réglages sont stockés par niveau (général, groupe, projet, tâche) et résolus au lancement.

### <a id="65-integrations-externes"></a>6.5 Intégrations externes

| Service | Usage | Mode | Points d'attention |
|---|---|---|---|
| Claude Code | Observation et réponses | Hooks HTTP, transcripts, MCP | Format de transcript interne, à tester à chaque version |
| Claude Agent SDK | Agents du worker | Bibliothèque, abonnement | Limites partagées avec les sessions : le quota de l'abonnement, lu à chaque tour, retient le worker (DT-39) |
| GitHub | Liens enrichis | API, jeton | Rafraîchi toutes les heures |
| GitHub CLI | Branches et PR en brouillon | `git`, `gh` du poste | Absent : seule la validation sans pousser reste |
| Connecteur Atlassian de claude.ai | Lecture des tickets et pages par les agents du worker, si activée (DT-36) | OAuth géré par claude.ai, joint par `mcp-proxy.anthropic.com` ; aucun accès dans Bosco | Absent du compte : la tâche continue sans lui, noté au journal |
| Docker | Agents et services | Socket du poste | Indisponible : les tâches attendent (E5c) |
| Registres npm privés | Paquets des dépôts | Copie du .npmrc du poste dans la tâche (DT-28) | Jeton lisible par l'agent : en lecture seule et de courte durée ; domaines autorisés d'office |

### <a id="66-securite-applicative"></a>6.6 Sécurité applicative

- **Authentification** : aucune sur la boucle locale. Un téléphone s'appaire par code, puis reçoit un jeton révocable (NF-14).
- **Autorisations** : matrice de la partie 2. Une session ou un agent ne peut pas modifier droits, isolation ni décisions acceptées (RF-CONT-02, RF-CONT-09).
- **Hooks** : l'entrée des hooks n'écoute que sur la boucle locale et exige un secret propre à l'installation.
- **Agents du worker** : utilisateur sans droits, capacités retirées, réseau interne, proxy à liste blanche, jeton MCP par tâche révoqué à la fin.
- **Secrets** : stockés hors de la base lisible par les agents, jamais journalisés (NF-15). La copie temporaire de l'accès Claude est lisible par l'agent pendant la tâche (RQ-05).
- **Docker** : le worker pilote Docker, ce qui équivaut à des droits root sur le poste ; il n'expose jamais le socket aux agents.

### <a id="67-conception-du-domaine"></a>6.7 Conception du domaine

L'architecture hexagonale (DT-15) n'est utile que si le domaine porte vraiment les règles. Cette partie fixe comment le découper et l'écrire ; les règles du code (§7.4) la reprennent pour les agents, et le lint vérifie les frontières (DT-23).

**Contextes.** Tout le code serveur vit dans une seule application, `apps/api`, avec un module par contexte : `src/<contexte>/`, en quatre couches.

- `domain/` : agrégats, objets valeur, événements, erreurs ;
- `application/` : un service par agrégat et `ports.ts` ;
- `infrastructure/` : les adaptateurs des ports (persistance MikroORM, lecture des transcripts, Docker, git, intégrations) ;
- `interface/http/` : contrôleurs, flux en direct, entrée des hooks, schémas de validation.

`<contexte>.module.ts` relie chaque port à son adaptateur, avec les jetons de `<contexte>/tokens.ts`. `src/shared/` est le noyau partagé (erreur de base, horloge, persistance commune), `src/app.module.ts` le point de composition. Le worker (DT-02) est un autre point d'entrée de la même application (`src/main-worker.ts`), lancé dans son propre processus, qui ne charge que les modules dont il a besoin ; la commande `bosco` aussi (`src/cli/main.ts`, déclarée en `bin` du paquet), ce qui lui permet d'appeler directement les cas d'usage (`bosco resume`). Les contrats partagés avec le web (types des vues, nom de l'application) vivent dans `packages/domain`, et nulle part ailleurs.

| Contexte | Agrégats | Règles portées | Lots |
|---|---|---|---|
| `sessions` | Session (avec son journal d'événements) | RF-SESS-01 à RF-SESS-05, RF-SESS-09 à RF-SESS-11 | 1 |
| `devices` | Téléphone appairé | RF-SESS-07 | 1b |
| `tasks` | Tâche | règle 01 des tâches à règle 04 des tâches, règle 06 des tâches à règle 08 des tâches | 2 |
| `policies` | Garde-fous (général, dépôt, tâche), isolation, sortie réseau | règle 05 des tâches, RF-CONT-06 à RF-CONT-09, RF-CONT-12 | 2 et 3 |
| `knowledge` | Décision (avec ses versions), Lien | RF-CONT-01, RF-CONT-02, RF-CONT-04, RF-CONT-05, RF-CONT-10, RF-CONT-11, RF-CONT-15 | 3 |
| `projects` | Projet, Groupe (avec ses instructions) | RF-CONT-16 à RF-CONT-24 | 10 |

Un contexte n'importe jamais les classes d'un autre : quand `tasks` a besoin de savoir qu'une session est close, il déclare un port (`SessionStatus`), que le point de composition (`src/app.module.ts`) branche sur le service de `sessions`.

**Agrégats et invariants.** Un agrégat garantit seul ses règles : on le charge, on appelle une méthode métier, on l'enregistre. Ses invariants se testent sans base ni framework.

| Agrégat | Invariants |
|---|---|
| Session | Un seul état à la fois, et seulement les transitions prévues (RF-SESS-02) ; une seule autorisation en attente, tranchée par la première réponse (RF-SESS-03) ; le journal ne fait que s'allonger, numéroté, jamais modifié ; une reprise n'existe que pour une session close (RF-SESS-09). |
| Tâche | Un seul état parmi les neuf de règle 02 des tâches, par des transitions nommées (`queue`, `block`, `start`, `submitForReview`, `validate`, `reject`, `fail`, `cancel`, `retry`) ; modifiable seulement avant son départ (règle 08 des tâches) ; jamais fusionnée (règle 06 des tâches). |
| Graphe des préalables | Service du domaine, car il couvre plusieurs tâches : pas de boucle, pas de préalable déjà en échec, échec en cascade (règle 03 des tâches), branche de départ selon règle 04 des tâches. |
| Garde-fous | Un niveau inférieur ne peut que resserrer : outils permis et plafond de tours d'une tâche jamais au-delà de son dépôt (règle 05 des tâches) ; figés au lancement d'une tâche. La résolution est une fonction pure du domaine. |
| Décision | Un agent propose, jamais n'accepte ni ne modifie une décision acceptée (RF-CONT-02) ; une décision acceptée change par une nouvelle version avec une note, les précédentes restent lisibles (RF-CONT-11). |
| Groupe | Nom unique ; projets ordonnés, le premier est le principal ; « Tous les projets » contient toujours tous les projets et n'a que des instructions (RF-CONT-19, RF-CONT-20). Remplace le socle (DT-41). |
| Téléphone appairé | Accès désactivé par défaut, appairage par code puis confirmation sur le poste (RF-SESS-07). |

**Objets valeur.** Immuables, comparés par valeur, valides dès leur création : identifiants (`SessionId`, `TaskId`, `DecisionId`), chemin de dépôt, nom de branche (`bosco/t-<n>-<sujet>`), coût estimé (dollars au tarif public, toujours présenté comme une estimation, RF-SESS-05), consommation de tokens (entrée, sortie, cache), budget, plafond de tours, règle d'outil (`Bash (npm test)`), durée. Aucun identifiant ni montant ne circule en `string` ou `number` nu dans le domaine.

**Événements du domaine.** Un agrégat note ce qui s'est passé (`PermissionRequested`, `PermissionAnswered`, `SessionStateChanged`, `TaskReadyForReview`, `TaskFailed`, `DecisionProposed`, `DecisionAccepted`…) ; le service les publie après l'enregistrement, par le port `EventPublisher`. Le flux SSE (DT-06), les notifications du bureau et le déblocage des tâches suivantes s'y abonnent dans les adaptateurs : le domaine ne connaît ni SSE, ni notifications. À ne pas confondre avec le journal d'événements d'une session, qui est une donnée lue dans les transcripts.

**Ports.** Déclarés par l'application qui en a besoin, nommés par ce qu'ils offrent : dépôts (`SessionRepository`, `TaskRepository`, `DecisionRepository`), `TranscriptReader`, `ContainerRunner`, `GitGateway` (git et GitHub CLI), `LinkPreviewer` (GitHub ; Jira et Confluence reconnus à leur adresse, sans lecture), `Notifier`, `EventPublisher`, `Clock`, `IdGenerator`. Chaque port a un adaptateur réel dans `apps/*/src/adapters/out` et un adaptateur en mémoire pour les tests du domaine.

**Cas d'usage et nommage.** Un service par agrégat (`session.service.ts`), une méthode par intention (`askPermission`, `answerPermission`, `queueTask`, `validateTask`, `acceptDecision`), jamais `execute`, `handle` ni `run`. `get…` lève une erreur si l'objet manque, `find…` renvoie `null` ; `list…`, `count…`, `has…`. Une méthode de contrôleur porte le nom de la méthode du service qu'elle appelle ; une dépendance injectée porte le nom de son type.

**Erreurs.** Une erreur du domaine hérite de l'erreur de base de son contexte et porte un code stable en camelCase (`permissionAlreadyPending`, `taskNotFound`) et un message en anglais. L'adaptateur HTTP les traduit en statut et en corps `{ statusCode, code, message }` ; l'interface traduit le code et n'affiche jamais le message. Un 5xx ne renvoie aucun détail interne.

**Assemblage.** Chaque `<contexte>.module.ts` relie ses ports à leurs adaptateurs (fabriques `useFactory` et jetons `Symbol`), avec des remplacements possibles pour les tests ; `src/app.module.ts` assemble les contextes et câble ce qui les croise. Le mapping MikroORM vit dans les adaptateurs (`EntitySchema` ou `defineEntity`, DT-18) : les classes du domaine restent sans décorateur.

### <a id="68-anti-patterns-a-eviter"></a>6.8 Anti-patterns à éviter

| Anti-pattern | À quoi on le reconnaît | À faire |
|---|---|---|
| Domaine anémique | Classes à propriétés publiques modifiées par les services ; règles dans les cas d'usage | Méthodes métier sur l'agrégat (`session.askPermission(at)`) qui protègent ses invariants |
| Framework dans le domaine | Import de `@nestjs/*`, `@mikro-orm/*`, `rxjs`, `node:fs`… dans `domain/` ou `application/` ; décorateurs sur les entités | Un port dans l'application, l'adaptateur dans `infrastructure/` ; refusé par le lint |
| Logique dans un adaptateur | Règle métier dans un contrôleur, le flux SSE, un hook ou un adaptateur de dépôt | L'adaptateur traduit et délègue au cas d'usage |
| Fuite de l'ORM | Un dépôt renvoie une entité MikroORM, un `QueryBuilder` ou une ligne brute | Le dépôt renvoie des objets du domaine |
| Temps et hasard implicites | `new Date()`, `Date.now()`, `randomUUID()` dans le domaine | Ports `Clock` et `IdGenerator`, horloge fixe dans les tests |
| Obsession des primitifs | `sessionId: string`, `cost: number` qui traversent les couches | Objets valeur |
| Couplage entre contextes | `tasks` importe la classe `Session` | Un port déclaré par `tasks`, branché à l'assemblage ; refusé par le lint |
| Cas d'usage générique | `execute(command)`, `handle(input)`, un service fourre-tout | Une méthode par intention, un service par agrégat |
| Paquet partagé sans second utilisateur | `packages/utils` pour une seule application | Le code reste dans l'application tant qu'il n'a qu'un utilisateur |
| Tests en double | Un test unitaire qui rejoue un scénario Gherkin | Un parcours se teste une fois, en scénario ; Vitest couvre ce que les scénarios n'atteignent pas (temps, cas rares, invariants) |
| Cérémonie DDD | Event sourcing, CQRS, bus de commandes, dépôt générique, couches de conversion sans règle | Bosco est un outil de poste : SQLite, agrégats simples, événements publiés après l'enregistrement |

### <a id="69-decisions-darchitecture"></a>6.9 Décisions d'architecture

**DT-01 · Dépôt dédié.** Bosco vit dans son propre dépôt, avec les specs. Écarté : rester avec les POC.

**DT-02 · Service et worker séparés.** Redémarrer l'interface ne coupe pas les tâches (NF-07). Deux processus, coordonnés par la base, lancés depuis la même application serveur (`main.ts` et `main-worker.ts`, DT-15). Écarté : un seul processus.

**DT-03 · Worker écrit à neuf.** Le code est écrit pour ce modèle de données, sans reprise. Coût : lot 2 plus long.

**DT-04 · SQLite local.** Mode WAL pour deux processus, FTS5 pour la recherche. Aucun service à installer. Écarté : base serveur, disproportionnée sur un poste.

**DT-05 · Hooks et transcripts.** Les hooks HTTP donnent le temps réel, les transcripts l'historique. Claude Code [précise](https://code.claude.com/docs/en/sessions.md) que leur format est interne : la lecture tolère l'inconnu (NF-08).

**DT-06 · SSE et bus en mémoire.** Un flux global et un flux par session, poussés à l'ingestion. Chaque flux commence par un instantané de l'état, puis envoie les changements, sur le même canal : la lecture de l'instantané et l'abonnement ont lieu dans le même tour de boucle, si bien qu'aucun changement ne peut se perdre entre les deux. L'essai de DT-21 l'a montré : avec une lecture REST séparée du flux, un changement reçu pendant la première lecture était perdu (2 échecs sur 12 passages d'un même scénario) ; avec l'instantané, 24 passages sur 24. Une reconnexion reçoit un nouvel instantané. Écartés : interrogation périodique (coûteuse), WebSocket (le trafic va surtout du serveur au client).

**DT-07 · Autorisations par hook `PermissionRequest`.** Fondé sur un comportement testé mais non documenté, d'où NF-09 et RQ-01.

**DT-08 · Conteneur jetable et services de test.** Docker natif, sans publication de ports, donc sans conflit entre tâches. Écartés : bac à sable bubblewrap (bloqué par AppArmor sur Ubuntu 24.04, sans accès aux services), sans isolation, Sysbox (inutile : un seul dépôt personnel lance Docker dans ses tests).

**DT-09 · Abonnement Claude pour le worker.** Décision du porteur du projet. Écarté : clé d'API. Conséquence : limites partagées avec les sessions (RQ-04).

**DT-10 · Téléphone sur le réseau local.** Certificat créé par Bosco, avertissement accepté une fois, appairage par code, sans VPN. Conséquence : pas d'accès hors réseau, pas de notifications sur le téléphone.

**DT-07 (précision).** Le hook attend 10 minutes, sa valeur par défaut. Au-delà, les boutons disparaissent de Bosco et le dialogue reste dans le terminal.

**DT-11 · Pull requests par `git` et `gh`.** Aucun jeton supplémentaire : Bosco utilise ceux du poste.

**DT-12 · API en NestJS.** Choix du porteur du projet : c'est la stack des API existantes. Le serveur MCP et le worker utilisent la même structure de modules. Conséquence : plus de mémoire au repos qu'avec Fastify seul (NF-04).

**DT-13 · Web en Next.js, hébergé par NestJS.** Choix du porteur du projet. NestJS sert Next.js dans son propre processus (serveur personnalisé) : un seul service et un seul port, sans proxy, avec le certificat du téléphone géré à un seul endroit. Les flux SSE sont servis par NestJS. Vérifié par l'essai de DT-21 : Next.js 16.4 servi par NestJS 12.4 avec l'adaptateur Fastify, sur un seul port, les routes de l'API passant avant celles de Next.js ; `next` est un module CommonJS, son export par défaut se récupère explicitement sous `nodenext`. Écartés : Next.js en processus séparé (un service de plus à superviser), export statique (les pages à identifiant dynamique, comme une session, s'y prêtent mal).

**DT-14 · MikroORM.** Choix du porteur du projet. Pilote SQLite, unité de travail, migrations versionnées. La recherche plein texte (FTS5) passe par des requêtes natives dans l'adaptateur. Écartés : Drizzle, Prisma, TypeORM.

**DT-15 · Architecture hexagonale par modules.** Choix du porteur du projet. Une seule application serveur, `apps/api`, avec un module par contexte métier et ses quatre couches (`domain`, `application`, `infrastructure`, `interface/http`, §6.7) ; le domaine et l'application restent sans dépendance technique ; NestJS, MikroORM, Docker et les intégrations sont des adaptateurs derrière des ports. Conséquence : un peu plus de code d'assemblage, en échange de tests du domaine rapides et sans infrastructure. Écarté : un paquet `packages/core` pour le domaine, partagé par l'API et le worker (un paquet à compiler avant l'API, trois couches réparties entre deux dossiers, pour un worker qui peut être un second point d'entrée de la même application).

**DT-16 · TypeScript 6 et ESM.** Choix du porteur du projet. TypeScript 6.0, dernière version de la branche 6, pour tout le code, en modules ESM ; les tests passent par Vitest, sans Jest. NestJS et MikroORM s'appuient sur les métadonnées des décorateurs (voir DT-18). Le passage à TypeScript 7 est prévu dès que l'outillage le permet (DT-20).

**DT-17 · Données et état côté web.** Choix du porteur du projet. TanStack Query porte tout ce qui vient du serveur : le cache des vues en direct est rempli par le flux (instantané puis changements, DT-06), celui des autres écrans par l'API REST ; il n'y a pas de second état à synchroniser. Zustand ne garde que l'état de l'interface (regroupement par dépôt ou par état, filtres, panneaux ouverts) ; le regroupement choisi est conservé d'une visite à l'autre (RF-SESS-06). Les formulaires passent par React Hook Form et son résolveur zod : valeurs, erreurs par champ et soumission, et les erreurs renvoyées par l'API se posent sur leur champ. Écartés : Redux (lourd pour ce besoin), Context React seul (rendus en cascade sur un écran mis à jour en direct), formulaires tenus à la main dans l'état local.

**DT-18 · TypeScript 6 seul pour compiler et vérifier.** Choix du porteur du projet : un seul compilateur à régler. `tsc -b` compile l'application serveur (service, worker, commande `bosco`) et les paquets en ESM (`module` et `moduleResolution` à `nodenext`), avec `experimentalDecorators`, `emitDecoratorMetadata` et un `rootDir` explicite. Next.js compile lui-même le web et vérifie ses types avec TypeScript 6 ; il exige `@types/node`. Vitest transforme les tests avec son outil intégré : les décorateurs « legacy » et leurs métadonnées y sont réglés explicitement dans `vitest.config` (`oxc.decorator`), sans dépendre d'un réglage par défaut. Pour garder le passage à TypeScript 7 simple (DT-20), la compilation passe par `tsc` et non par la CLI NestJS, et le mapping MikroORM est explicite (`EntitySchema` ou `defineEntity`), sans lecture des types. Essai du 07/11/2026 dans un monorepo pnpm 12.18, tout vert, avec Node 26.13 LTS, TypeScript 6.0.3, NestJS 12.4.0, MikroORM 7.2.8 sur SQLite, Vitest 5.1.0, Next.js 16.4.5, React 19.3, TanStack Query 5.107 et Zustand 5.1 : vérification de types, injection NestJS et lecture d'une entité du domaine par MikroORM après compilation par `tsc` et sous Vitest, build Next.js qui détecte bien une erreur de type. La même configuration passe aussi `tsc --noEmit` de TypeScript 7.0.2, pour l'API comme pour le web.

**DT-19 · ESLint et Prettier.** Choix du porteur du projet, dernières versions : ESLint 10 en configuration plate, typescript-eslint 8.72 avec règles typées (`recommendedTypeChecked`, `projectService`), `@next/eslint-plugin-next` pour le web (réglage `settings.next.rootDir` sur `apps/web` dans le monorepo), Prettier 3.9 et `eslint-config-prettier` pour qu'ESLint ne juge pas la mise en forme. Essai du 07/11/2026 avec TypeScript 6.0.3 : ESLint passe sur le code propre, signale une promesse non attendue (règle typée) et une balise `<img>` (règle Next.js) ; Prettier signale un fichier mal formé et accepte le reste. Écartés : oxlint, Biome.

**DT-20 · Passage à TypeScript 7.** Prévu, pas encore possible : TypeScript 7 n'a plus l'API JavaScript du compilateur, et typescript-eslint, qui en dépend, n'accepte TypeScript que jusqu'à la 6.0 (8.72.1, 26/10/2026). La nouvelle API arrive avec TypeScript 7.1 (beta du 20/10/2026) et sa prise en charge par typescript-eslint est en cours. Déclencheur : une version stable de typescript-eslint qui accepte TypeScript 7.1, vérifiée au démarrage de chaque lot. D'ici là, le projet compile et se vérifie en TypeScript 6 seul ; la CI ne lance pas TypeScript 7. Passage : monter `typescript`, puis rejouer typage, tests, ESLint et build Next.js ; c'est une tâche à part, hors des lots, estimée à moins d'une demi-journée de relecture.

**DT-21 · Stratégie de tests.** Choix du porteur du projet, après un essai complet le 07/11/2026.

- **Deux outils, un rôle chacun.** Vitest teste le domaine, les cas d'usage et les adaptateurs (MikroORM sur SQLite, lecture des transcripts, Docker). playwright-bdd 9.2, sur Playwright 1.65, joue les scénarios Gherkin.
- **Deux suites séparées, lancées l'une sans l'autre.** `e2e/api`, sans navigateur, et `e2e/web`, en deux groupes : `desktop` et `mobile` (scénarios tagués `@mobile`, profil Pixel 7). Chaque suite a sa configuration, ses phrases, ses données d'exemple, ses enregistrements et son rapport Cucumber. Elles ne partagent que le lancement de Bosco (`e2e/shared`) et le module d'enregistrement.
- **Deux styles de scénarios.** Ceux de l'API sont techniques et en anglais : route, code de réponse, JSON, événement du flux. Des phrases génériques les rendent presque gratuits à écrire : requête HTTP, requête restée en attente (hook), événement attendu sur le flux, capture d'une réponse avec des champs masqués, transcript d'exemple. Ceux du web sont des parcours en français, avec des phrases d'interface par rôle accessible (« je clique sur le bouton « Autoriser » »), les textes entre guillemets français, et la phrase « la page est accessible » (axe, WCAG 2.2 AA). La langue est celle de la suite. L'anglais, langue par défaut de Gherkin, ne demande rien. Les fichiers du web commencent par `# language: fr`, car le plugin Prettier et l'extension Cucumber de l'éditeur ne lisent la langue que là.
- **Une instance de Bosco par processus de test**, avec son port, son dossier Claude Code et sa base, remise à zéro entre deux scénarios par une route réservée aux tests (absente hors mode test). Les scénarios tournent en parallèle, sans données partagées.
- **Enregistrer, rejouer, nettoyer.** Un module du dépôt, d'environ 200 lignes, s'appuie sur `Agent` et `MockAgent` d'undici. Il est chargé par `node --import` dans le processus testé seulement : le code de l'application garde `fetch`. Modes : `replay` (par défaut et en CI : tout vient des fichiers, une requête inconnue échoue), `record` (rejoue l'existant, enregistre ce qui manque, sur le poste avec les vrais accès), `update` (réenregistre tout), `clean` (supprime ce qu'aucun processus de test n'a utilisé, rapports réunis à la fin). Un fichier JSON lisible par réponse, rangé par hôte dans le dossier de la suite ; le corps de la requête choisit la réponse ; les réponses successives se rejouent dans l'ordre ; en-têtes en liste blanche et secrets masqués à l'enregistrement, puis recherchés en CI. Dans le navigateur, les écrans sans temps réel rejouent les réponses de l'API de Bosco par `page.route`, avec le même format. Les transcripts et requêtes de hooks Claude Code suivent la même logique : enregistrés depuis de vraies sessions, anonymisés, rangés par version de Claude Code.
- **Qualité des `.feature`.** `prettier-plugin-gherkin` 4.0 les met en forme (indentation, tableaux alignés) dans le `prettier --check` habituel. Un contrôle du dépôt, d'environ 60 lignes sur le parseur officiel `@cucumber/gherkin`, vérifie le sens : langue de la suite (en-tête `# language: fr` pour le web, aucun pour l'API), tag de critère `@CA-…`, `@RF-…` ou `@NF-…` sur chaque scénario ou sa fonctionnalité, une action et un résultat par scénario, contexte seul dans `Contexte`, 15 scénarios au plus par fichier, noms uniques, description de la fonctionnalité.
- **Ce qui est versionné** : les `.feature`, les phrases, les captures (dans un dossier `__snapshots__` à côté des features, sans suffixe de plateforme) et les enregistrements. **Ce qui ne l'est pas** : `.features-gen/`, généré par `bddgen` à chaque lancement, les rapports et `test-results/`.
- **Tests réels** tagués `@reel`, exclus par défaut et lancés à la demande sur le poste : NF-09 (vraie session Claude Code), NF-11 (évasion d'un vrai conteneur), NF-12 (arrêt brutal du worker).
- **Répartition des critères.** Une règle du domaine se teste avec Vitest ; un contrat d'API (route, code, JSON, événement, hook) par un scénario `api` ; un parcours ou un état visible par un scénario web. La répartition critère par critère se fait en écrivant les tests, et `trace.mjs` la mesure : il lit les tags des `.feature` comme les noms des tests Vitest.
- **Points relevés par l'essai.** Une phrase ne se déclare qu'une fois : playwright-bdd ne distingue pas « Étant donné », « Quand » et « Alors ». Le plugin Prettier des `.feature` analyse en anglais tout fichier sans en-tête de langue. Un enregistrement manquant échoue avec un message d'undici peu parlant : le module devra nommer la requête et la commande à lancer. Deux enregistrements de la même requête se masquent l'un l'autre, et le nettoyage peut garder la copie plutôt que l'original : le module devra refuser les doublons au chargement.
- **Résultat de l'essai** (Node 26.13, TypeScript 6.0.3, pnpm 12.18) : 9 scénarios et 6 tests du module d'enregistrement. Sur 5 répétitions, chaque suite lancée seule : API, 25 passages sur 25 en 4,1 s ; web (4 scénarios, dont un sur mobile), 20 sur 20 en 4,3 s. Rejeu sans réseau, enregistrement contre la vraie API GitHub, nettoyage dans chaque suite du fichier devenu inutile ; 7 fautes relevées sur un fichier fautif ; une vraie violation d'accessibilité trouvée par axe (titre de page manquant) ; et la perte d'événement corrigée par DT-06.

Écartés : une configuration Playwright commune à l'API et au web (couplage inutile entre deux suites qui ne tournent pas ensemble) ; Cucumber sous Vitest pour l'API (deux exécuteurs Gherkin avec le web) ; gherklin (publié en TypeScript non compilé, il exige tsx, et ses règles génériques relèvent de la mise en forme, déjà assurée par Prettier) ; `SnapshotAgent` d'undici (expérimental, corps enregistrés en base64, ce qui cache les secrets aux contrôles) ; rejeu par fichier HAR de Playwright (il compare l'URL avec son port, alors que chaque processus de test a le sien, et ne signale pas les réponses inutilisées).

**DT-22 · Turborepo sur pnpm.** Choix du porteur du projet. Turborepo 2.11 (2.11.10) orchestre les tâches du monorepo pnpm : `build`, `typecheck`, `lint`, `test`, `lint:features`, `e2e:api` et `e2e:web`. Il ne remplace aucun outil : `tsc -b` compile toujours (DT-18), Next.js construit le web, Vitest et playwright-bdd testent.

- **Ordre et parallélisme.** Chaque tâche dépend des `build` des paquets dont elle dépend (`dependsOn: ["^build"]`) ; le reste tourne en parallèle. Le paquet des scénarios déclare l'API et le web en dépendances (`workspace:*`), pour qu'ils soient construits avant.
- **Cache local.** Une tâche dont les entrées n'ont pas changé rejoue son résultat et ses journaux sans s'exécuter. Les entrées suivent git : le `.gitignore` doit exclure tout ce qui est généré (`dist/`, `.next/`, `next-env.d.ts`, `*.tsbuildinfo`, `.turbo/`, `.features-gen/`, rapports, `test-results/`), sinon le cache ne tient jamais. Sorties déclarées : `dist/**`, `.next/**` sans `.next/cache`, rapports des suites.
- **Deux suites, deux entrées.** Les entrées de `e2e:api` excluent le dossier du web, et inversement : modifier un scénario du web ne relance pas la suite de l'API. Le dossier commun (`e2e/shared`) relance les deux. Le mode d'enregistrement (`BOSCO_REPLAY`) fait partie de l'empreinte.
- **Enregistrer et nettoyer hors cache.** Les modes `record`, `update` et `clean` écrivent des fichiers : leurs commandes passent `--force` (`pnpm e2e:api:record`, `pnpm e2e:web:record`, `pnpm e2e:clean`).
- **CI.** Les étapes passent par `turbo run` ; le dossier de cache de Turborepo est conservé entre deux exécutions par le cache de GitHub Actions.
- **Essai du 07/11/2026** (Node 26.13, pnpm 12.18) : premier lancement de `e2e:api` en 4 s (API, web, scénarios) ; second lancement entièrement en cache, en 10 ms ; `e2e:web` réutilise les builds déjà en cache ; une modification d'un scénario web ne relance que `e2e:web` ; une modification du code de l'API relance son build et `e2e:api`, pas celui du web. Sans `.gitignore`, chaque lancement reconstruisait tout.

Écartés : cache distant (un seul poste, la CI se suffit du cache local), Nx (plus lourd à régler pour cinq paquets), scripts pnpm seuls (`pnpm -r` ne sait ni éviter une tâche inchangée ni rejouer un résultat).

**DT-23 · Qualité du code partagée et frontières vérifiées.** Choix du porteur du projet. Un paquet `packages/configs` porte toutes les configurations (§7.3) : TypeScript, ESLint, Vitest et Prettier. Chaque paquet les étend en quelques lignes, et aucune règle ne se désactive dans le code. Les frontières de l'architecture hexagonale (§6.7) sont des règles ESLint de l'application serveur (`eslint/nest`), et non une convention écrite.

- **Essai du 07/11/2026** (ESLint 10.14, typescript-eslint 8.72.1, eslint-plugin-boundaries 7.4.2, TypeScript 6.0.3) : un domaine à deux contextes passe le lint, le typage et ses tests. Cinq violations écrites exprès sont refusées, chacune avec un message qui dit quoi faire : `@mikro-orm/core` dans le domaine, domaine qui importe l'application, contexte qui importe un autre contexte, `node:fs` dans l'application, fichier hors kebab-case. Sur le code de l'essai, écrit sans ces règles, le lint a relevé 46 défauts : 25 corrigés automatiquement, 21 à la main (expressions régulières à risque, valeurs `any`, méthode détachée de son objet, comparaison toujours fausse). Les 14 tâches `lint`, `typecheck`, `test` et `build` et les deux suites e2e passent ensuite.
- **Points relevés** :
  - `eslint-plugin-jsx-a11y` (6.10.2, octobre 2024) déclare ESLint 9 au plus. Il fonctionne avec ESLint 10, mais pnpm le signale (RQ-11).
  - Les motifs ignorés doivent commencer par `**/`, sinon les dossiers générés des sous-dossiers (`api/.features-gen`) sont analysés.
  - Le greffon Gherkin de Prettier se résout depuis `packages/configs`, pour que la racine n'ait pas à le déclarer.
  - Une fixture Playwright sans dépendance (`async ({}, use)`) demande l'option `allowObjectPatternsAsParameters` de `no-empty-pattern`, plutôt qu'un commentaire de désactivation.

Écartés : `dependency-cruiser` (un outil de plus, alors qu'ESLint lit déjà les imports), Biome et oxlint (DT-19), une configuration par application (des règles qui dérivent d'une application à l'autre).

**DT-24 · Règles pour les agents dans le dépôt.** Choix du porteur du projet. Claude Code écrit le code : les conventions sont des fichiers du dépôt, qu'il charge seul (§7.4). On y trouve `AGENTS.md` (lié à `CLAUDE.md`), des règles par zone dans `.claude/rules/` (en-tête `paths:`), un sous-agent qui confronte le code aux specs en fin de lot, et une liste de contrôles avant de rendre la main. Ce qu'une règle peut vérifier passe par le lint ; le texte garde ce que le lint ne voit pas, comme le nommage par intention, les anti-patterns de §6.8 ou ce que teste chaque niveau. Écarté : une documentation de conventions hors du dépôt, que l'agent ne lirait pas.

**DT-25 · daisyUI sur les tokens.** Choix du porteur du projet. Les maquettes et l'application emploient les classes de daisyUI 5.7.50 (`btn btn-primary`, `badge`, `input`, `toggle`, `modal`…), plutôt que des suites d'utilitaires qui les imitent. Un thème daisyUI pointé sur les tokens des specs règle leur rendu : l'identité « Atelier clair » ne change pas, et une couleur se change toujours dans les tokens, sans `data-theme` ni thème intégré. Les composants React (shadcn/ui sur Radix, pour les comportements clavier et l'accessibilité) posent ces classes par leurs variantes ; le skill `design-system` met le tout en place au lot 0 (`scaffold.mjs --specs`, copie des tokens par `tokens.mjs`), avec Storybook et le lint des classes. Les specs ont été migrées le 07/11/2026 : 180 boutons, 143 badges, 31 champs, 12 cases, 10 interrupteurs, 10 tableaux, 8 fenêtres, sans débordement relevé. shadcn/ui sur Radix et Storybook validés par le porteur du projet le 07/11/2026. Écartés : composants de daisyUI seuls (pas de gestion du clavier ni du focus des fenêtres et menus), classes maison.

**DT-26 · Fil complet d'une session.** Choix du porteur du projet (08/11/2026). Le détail d'une session (E2a) montre sa conversation complète, lue à la demande dans son transcript : le journal enregistré garde l'essentiel (recherche, résumé), le transcript reste la source du détail et n'est jamais recopié. La lecture tolère l'inconnu (DT-05, NF-08) ; une très longue session n'est lue que par sa fin (8 Mo), puis seules les lignes ajoutées sont relues ; un transcript effacé par Claude Code laisse le fil résumé du journal. Les sous-agents sont lus dans leur propre transcript (`<session>/subagents/`), rattachés à l'appel qui les a lancés, et le plan de l'agent est reconstitué depuis ses outils (TodoWrite, TaskCreate, TaskUpdate). Le rendu suit les patterns d'AI Elements de shadcn/ui (Reasoning, Tool, Terminal, Test Results, Stack Trace, Chain of Thought, Subagent, Queue, Sources), assemblés sur les composants `trace`, `code-block`, `message` et `bubble` rangés sous les classes du projet (DT-25) ; les réponses en Markdown passent par Streamdown, le code par Shiki (thèmes GitHub à contraste élevé, AA sur les lignes de diff ; commande d'un terminal en shell, sortie en ANSI).

**DT-27 · Dépôts découverts.** Choix du porteur du projet (08/11/2026). Le dépôt d'une session se calcule à l'affichage, d'après la racine git de son dossier de travail notée à la lecture du transcript et les réglages des dépôts (E4d) : dépôts git seulement, worktrees rattachés à leur dépôt d'origine (lu dans le fichier `.git` du worktree), dossiers de dépôts, dossiers exclus (`/tmp` par défaut) et dépôts masqués. Un réglage changé vaut donc aussitôt, sans relire l'historique. Les réglages vivent dans la table des réglages du poste et ne s'écrivent que depuis le poste. Les tâches et le contexte ne proposent que les dépôts git affichés, les plus récents d'abord. Écarté : un dépôt figé à la lecture du transcript, qu'un changement de réglage obligerait à relire.

**DT-28 · Secrets des tâches du worker.** Choix du porteur du projet (08/11/2026). Chaque tâche reçoit, dans son dossier personnel temporaire, une copie de l'accès à l'abonnement Claude du profil choisi dans E11b (parmi les profils surveillés qui ont un accès ; la configuration en donne un par défaut, DT-09) et une copie en lecture seule du fichier .npmrc choisi (`~/.npmrc` par défaut), supprimées à la fin. Les domaines des registres de ce fichier sont autorisés d'office ; ses jetons ne sont jamais affichés ni journalisés, mais l'agent peut les lire : le registre doit donner un jeton en lecture seule et de courte durée. Écartés : un relais de registre sur le réseau de la tâche, qui aurait caché le jeton mais demandait de réécrire le protocole des registres ; un jeton Bosco propre à la tâche, l'agent recevant son contexte au lancement et proposant ses décisions par fichier.

**DT-29 · Comptes par dépôt.** Choix du porteur du projet (08/11/2026). Un dépôt peut avoir son abonnement Claude et son compte GitHub (E8a), sinon il prend ceux par défaut (E11b). Bosco agit avec le compte GitHub choisi en passant son jeton à la commande (`GH_TOKEN`, lu par `gh auth token --user`), le temps de la commande : le compte actif de GitHub CLI ne change pas et aucun jeton n'est gardé. La branche part alors en HTTPS, avec l'aide aux identifiants de GitHub CLI, car la clé SSH du poste désignerait un autre compte. Sans compte choisi, rien ne change : le compte actif et le dépôt distant tels quels. Écarté : `gh auth switch`, qui changerait le compte actif pour les sessions du poste.

**DT-30 · Notifications.** Choix du porteur du projet (08/11/2026). Chaque événement (autorisation demandée par le hook, question AskUserQuestion lue dans le transcript, fin de tour du hook Stop avec la durée depuis la dernière demande, fin de session, tâche du worker à relire ou en échec) passe par une règle du domaine qui dit, selon les réglages (E15b), s'il devient une notification et de quel type. La notification est gardée 7 jours dans sa table (centre de notifications, E15a), poussée sur le flux en direct, puis montrée par `notify-send` (icône de Bosco, priorité haute pour une question, remplacement par session, action « Ouvrir » qui lance `xdg-open` vers Bosco), ou en message bref quand l'onglet du poste se dit au premier plan (signal toutes les 15 s, valable 30 s, refusé depuis le téléphone). Une fin de tour qui finit par une question se repère à son point d'interrogation final : une heuristique assumée. Écartés : une notification par l'API Notification du navigateur (rien sans onglet ouvert) ; un nouveau hook pour AskUserQuestion, qui aurait demandé de réinstaller le suivi en direct.

**DT-31 · Sessions pilotées par Bosco.** Choix du porteur du projet (08/11/2026). Bosco lance un tour par processus : `claude -p` en flux JSON en entrée et en sortie, dans le dossier du dépôt, avec le dossier de configuration du profil, `--resume` pour une session existante (même identifiant, même conversation) et `--permission-prompt-tool stdio`, si bien que les autorisations et les questions de l'agent (AskUserQuestion) arrivent à Bosco par le protocole de contrôle et y repartent avec la réponse ; « Arrêter » envoie une interruption. Le mode d'autorisations, le modèle et l'effort se passent à chaque tour. Entre deux tours, aucun processus ne tourne : la session est close et se reprend dans un terminal comme dans Bosco ; une session ouverte dans un terminal (registre des sessions de Claude Code) ne reçoit rien. Les hooks du suivi en direct se déclenchent aussi pour ces tours : pendant un tour piloté, celui des autorisations ne répond rien, Bosco répondant par le protocole de contrôle. L'éditeur de message est un éditeur riche avec mentions (Tiptap), qui produit du texte simple : un fichier mentionné devient `@chemin`, une commande `/nom`. Vérifié sur Claude Code 2.1.319. Écartés : injecter des messages dans une session ouverte dans un terminal (aucune voie documentée ; le canal de Bosco, en aperçu de recherche, fera l'objet d'un lot suivant) ; garder un processus vivant entre deux tours (processus orphelins, reprise impossible dans un terminal).

**DT-32 · Canal de Bosco.** Choix du porteur du projet (08/11/2026). Bosco fournit un serveur de canal de Claude Code (« channels », aperçu de recherche) : la commande `bosco channel`, un serveur MCP sur l'entrée et la sortie standard qui déclare la capacité `claude/channel`. Il s'installe par profil avec `claude mcp add-json --scope user bosco-channel` (le nom `bosco` est celui du serveur MCP de Ma session), et une session lancée avec `--dangerously-load-development-channels server:bosco-channel` le démarre. Le serveur lit l'identifiant de sa session (`CLAUDE_CODE_SESSION_ID`) et suit chez Bosco un flux SSE réservé au poste et protégé par le secret de l'installation ; chaque message écrit dans Bosco devient une notification `notifications/claude/channel`, que Claude Code injecte dans la session et écrit dans le transcript comme une demande venue du canal (Bosco l'affiche « depuis Bosco »). Texte seulement ; les autorisations restent au suivi en direct (pas de relais des autorisations par le canal). Limites assumées : avertissement à confirmer à chaque lancement, canaux désactivables par une organisation Team ou Enterprise, protocole à revérifier à chaque version (vérifié sur 2.1.319). Écartés : un serveur MCP HTTP (le canal passe par l'entrée standard) ; écrire dans le terminal par une autre voie (aucune documentée).

**DT-33 · Applications du poste et Android.** Choix du porteur du projet (08/11/2026). Deux coquilles fines autour de l'interface existante, sans écran propre : une application du poste (Electron, Linux), facultative, lancée depuis le dépôt comme le service ou installée par un paquet .deb, qui lance le service Bosco comme processus enfant (Node du poste) ou se relie à un service qui tourne déjà, affiche l'interface dans sa fenêtre, tient l'icône de la barre système (compte des sessions qui t'attendent, lu sur le flux en direct) et montre les notifications en natif (le service n'envoie alors plus `notify-send`) ; une application Android (Expo, React Native) qui montre l'interface téléphone dans une vue web, ne fait confiance qu'au certificat dont le QR code d'appairage porte l'empreinte, garde l'accès de l'appareil dans le trousseau, et notifie localement tant qu'elle est ouverte ou, en option, connectée en arrière-plan par un service au premier plan. Rien ne quitte le réseau local : pas de service de push. Bosco se lance toujours comme avant (service et navigateur), macOS compris. Le paquet .deb (electron-builder, `make desktop-package`, 09/11/2026) installe l'application dans `/opt/Bosco` avec le service construit, ses dépendances de production, l'interface et le Node 26 qui l'a construit (le moteur SQLite lui correspond) : rien d'autre à installer ; son installation configure le bac à sable d'Electron (profil AppArmor sur Ubuntu 24.04 et suivants) ; le service garde ses données dans `~/.local/share/bosco`, comme lancé depuis le dépôt, et ses chemins ne changent pas d'une version à l'autre (la commande du canal de Bosco enregistrée dans Claude Code reste valable). Mises à jour (09/11/2026) : chaque paquet porte la version de l'application suivie de la date et du commit (`0.1.0+git20261109073302.3118cb5`, `.dev…` si le dépôt a des changements), toujours plus récente pour apt ; `make desktop-update` récupère le dépôt, reconstruit le paquet et l'installe ; l'application compare toutes les 30 s la version installée sur le disque à celle qui tourne, et propose « Relancer Bosco », qui arrête son service avant de tout relancer ; le service refuse de démarrer sur une base où sont passées des migrations qu'il ne connaît pas (données d'un Bosco plus récent), et l'application montre la raison d'un arrêt au démarrage. Pas de mise à jour automatique : elle demanderait de publier les paquets hors du dépôt, qui est privé. Build Android local (JDK 17 et outils Android dans le dossier personnel, `make android`) ; la vue web n'accepte le certificat du poste que par un correctif de react-native-webview (empreinte gardée par un module natif local), et l'option d'arrière-plan est un service Android au premier plan. Écartés : une application React Native complète (chaque écran en double), un service de push (règle 7), un build dans le cloud d'Expo (le code quitterait le poste), un paquet AppImage (son chemin change à chaque lancement, ce qui casserait la commande du canal enregistrée dans Claude Code, et son bac à sable ne se configure pas), le Node d'Electron pour le service (Node 24, quand Bosco demande Node 26).

**DT-34 · Enchaînement dessiné.** Choix du porteur du projet (09/11/2026). L'enchaînement des tâches actives (E5b, E5c) se dessine avec `@xyflow/react` : une tâche par nœud (composant de l'application, classes de daisyUI), une arête par préalable, avec flèche, et « même branche » en étiquette d'arête. Le placement est calculé par `@dagrejs/dagre` (de haut en bas, rangs séparés, sans chevauchement), recalculé quand les tâches ou leurs liens changent ; les nœuds ne se déplacent pas à la main (`nodesDraggable` à faux), le dessin se déplace et se zoome, « Recentrer » appelle l'ajustement à la vue, qui s'applique aussi à l'ouverture. Un clic sur un nœud ouvre le détail ; le survol d'une ligne de la liste met sa chaîne en évidence (état d'interface partagé). Le dessin n'est pas monté sur mobile. Écartés : dessin maison en SVG (placement et flèches croisées à écrire), `elkjs` (plus lourd, inutile pour un graphe de quelques tâches).

**DT-35 · Mesure des conteneurs.** Choix du porteur du projet (09/11/2026). Le service lit toutes les 5 s, par la commande `docker` comme le reste du worker, les conteneurs étiquetés `bosco.task` (`docker ps`), reconnus à leur nom (agent `bosco-t<n>`, proxy, service `bosco-t<n>-svc-<nom>`), puis leur consommation par une lecture ponctuelle de `docker stats`. Processeur : écart d'utilisation du conteneur sur l'écart du système, multiplié par le nombre de cœurs ; mémoire : utilisation moins le cache de fichiers inactif, comme `docker stats`. Une session pilotée se mesure sur son arbre de processus, dans `/proc`. Les mesures restent en mémoire (dernière valeur, pic par conteneur, noté au journal de la tâche à sa fin) et passent par le flux en direct ([E19a](#e19a), E13d). Docker injoignable : la dernière mesure reste, avec son heure, et la connexion se retente toutes les 30 s ou à la demande ([E19c](#e19c)). Un conteneur étiqueté dont la tâche est finie est supprimé au démarrage puis toutes les heures (E19d). Un service redémarre par `restart`, puis Bosco attend sa vérification d'état, 180 s au plus (E19b).

**DT-36 · Lecture de Jira et Confluence par les agents.** Choix du porteur du projet (16/11/2026), après essai. Quand la lecture est activée (E11b), l'agent du worker garde les connecteurs claude.ai de son compte (Bosco ne pose plus `ENABLE_CLAUDEAI_MCP_SERVERS=false`), mais `--allowedTools`, en mode `dontAsk`, ne lui permet que les outils de lecture du connecteur Atlassian : `getJiraIssue`, `getJiraIssueRemoteIssueLinks`, `searchJiraIssuesUsingJql`, `getConfluencePage`, `getConfluencePageDescendants`, `searchConfluenceUsingCql` et `getAccessibleAtlassianResources` (préfixe `mcp__claude_ai_Atlassian__`) ; tout autre outil est refusé par Claude Code. La connexion OAuth reste chez claude.ai : rien n'est copié dans le conteneur, au-delà de l'accès à l'abonnement déjà transmis. Le proxy de la tâche laisse passer `mcp-proxy.anthropic.com`. Les connecteurs se branchent en arrière-plan : Bosco fait attendre leur connexion (`CLAUDE_CODE_MCP_CONNECTOR_PREWAIT_MS`, réglage non documenté, vérifié par `make claude-compat`), lit leur état dans le premier message du flux et note au journal un connecteur absent ; chaque appel d'un outil de lecture, lu dans le flux, devient une ligne du journal. Conséquence : Bosco ne lit plus Jira ni Confluence et ne garde plus leur jeton ; leurs liens sont reconnus à leur adresse. Écartés : le serveur MCP d'Atlassian joint avec un jeton d'API (refusé par l'organisation tant qu'un administrateur ne l'autorise pas, et ses outils d'écriture restent listés avec un jeton en lecture) ; un relais par Bosco qui garderait son propre accès OAuth et ne laisserait passer que la lecture (plus étanche, plus long à construire : à reprendre si la liste des outils permis ne suffit plus).

**DT-37 · Sessions en bac à sable.** Proposé le 16/11/2026, à valider par le porteur du projet. Une session pilotée peut tourner dans un bac à sable ([E16b](#e16b), [E2j](#e2j)) : même tour que DT-31 (`claude -p` en flux JSON, `--resume`, `--permission-prompt-tool stdio`), exécuté par `docker exec -i` dans un conteneur propre à la session. Le service des sessions pilotées ne connaît qu'un port « bac à sable » (préparer, exécuter un tour, arrêter, rapatrier la branche, supprimer) ; l'adaptateur Docker du poste vient d'abord, un adaptateur hors du poste pourra suivre sans toucher au service. **Volume de la session** : `~/.local/share/bosco/sandboxes/<session>/`, avec `repo/`, un clone autonome du dépôt (`git clone --no-hardlinks`, comme les tâches, pour qu'aucun objet ne soit partagé avec le dépôt du poste) sur la branche `bosco/s-<sujet>`, et `home/`, le dossier personnel de l'agent (conversation de Claude Code, caches, outils installés). Ce dossier survit au conteneur : c'est l'état de la session, l'équivalent du disque persistant d'une machine hors du poste. **Cycle de vie** : le conteneur est créé au premier tour, reste démarré entre les tours (un processus d'attente seulement ; exception assumée à « aucun processus entre deux tours » de DT-31, puisqu'il est isolé et inactif), arrêté par `docker stop` après 30 min sans message, relancé par `docker start` au message suivant, recréé seulement pour reprendre une session terminée, après un changement d'image du dépôt ou s'il a disparu. **Isolation** : celle des agents du worker (utilisateur sans droits, plafonds d'E11a, réseau interne et proxy de la liste du dépôt ; accès à l'abonnement copié depuis le profil comme en DT-28, dans le dossier de la session hors du dépôt, retiré avec le bac à sable ; aucun serveur ni connecteur du profil, connecteurs claude.ai désactivés comme pour le worker ; les instructions, skills et commandes du dépôt viennent avec le clone), étiquette `bosco.session` pour la mesure des conteneurs (DT-35) ; les refus du proxy sont rattachés au tour en cours et lus dans le fil. **Suppression** : à la main, ou 7 jours après le dernier message (vérifié au démarrage de Bosco puis toutes les heures, comme le nettoyage des conteneurs) ; la veille, une notification prévient si la branche a des commits ou des modifications que le dépôt du poste n'a pas. Un accès dédié à l'abonnement, révocable sans toucher au poste, viendra avec un bac à sable hors du poste. **Récupération** : Bosco commite le travail en cours dans le clone, puis lance `git fetch` depuis le dépôt du poste vers `refs/heads/bosco/s-<sujet>` ; un fetch n'exécute ni les hooks ni la configuration du clone. Bosco ne lance aucune autre commande git dans le clone sans neutraliser ses hooks (`-c core.hooksPath=/dev/null`, `core.fsmonitor` vidé), puisque l'agent a pu y écrire. Écartés : un worktree du dépôt du poste (son `.git` renvoie au dépôt du poste, qu'il faudrait monter en écriture : l'agent pourrait y poser un hook ou une configuration exécutés sur le poste, ou réécrire les autres branches) ; le dépôt du poste monté directement (ni isolé, ni transposable hors du poste) ; un conteneur recréé à chaque tour (lent, et perd ce que l'agent lance en arrière-plan) ; l'état gardé dans le conteneur arrêté (perdu au premier nettoyage de Docker). **Direction** (choix du porteur du projet, 16/11/2026) : à terme, une tâche du worker tourne elle aussi dans un bac à sable de session, lancé par la file avec une consigne, un budget et une revue (même conteneur, même copie du dépôt gardée, même récupération de branche) ; le worker garde son conteneur jetable par tâche jusqu'au lot qui fera ce rapprochement.

**DT-38 · Une tâche se lit comme une session.** Choix du porteur du projet (16/11/2026). L'écran d'une tâche (E13, E7) reprend les composants du détail d'une session : le fil est celui de la session de l'agent, lu dans son transcript comme pour E2 (même lecteur, mêmes rendus), avec en tête la consigne transmise, gardée telle quelle au départ (texte de l'aperçu d'E9f), et la ligne d'arrêt d'une tâche en échec ; les cartes de la tâche (préalables, garde-fous, consommation, ressources, suites, PR, journal) remplacent celles de la session dans la colonne de droite. Une seule route par tâche, dont l'état choisit le contenu ; la session d'une tâche, ouverte depuis la vue d'ensemble ou l'historique, y mène. À la revue, un message relance l'agent sur la même branche avec `--resume` de la session de la tâche, dans le budget et les tours restants : la tâche repasse En cours puis À relire, et la relance par le rejet disparaît. Pendant le travail, aucun message n'est envoyé à l'agent du worker, qui tourne en mode `dontAsk`.

**DT-39 · Quota de l'abonnement au lieu d'un budget.** Choix du porteur du projet (16/11/2026). Le budget en dollars des tâches disparaît : sous abonnement, c'est l'usage de l'abonnement qui compte, et un coût au tarif public n'en dit rien. Chaque tour de `claude -p` en flux JSON émet un `rate_limit_event` dont `rate_limit_info.unifiedWindows` donne, pour `five_hour` et `seven_day`, l'`utilization` (de 0 à 1) et `resetsAt` (constaté sur Claude Code 2.1.325 : non documenté, vérifié par `make claude-compat` à chaque version). Bosco garde, par profil Claude, la dernière valeur de chaque fenêtre, lue dans le flux des agents du worker et des tours pilotés ; une fenêtre dont `resetsAt` est passé repart de 0, un profil jamais lu est libre. Le worker ne lance une tâche que si l'abonnement de la tâche est sous ses seuils d'attente (50 % de 5 h, 70 % de la semaine par défaut), et arrête un agent dont un tour signale un seuil d'arrêt (80 %, 90 %) ; ces quatre seuils sont des réglages de l'isolation du worker. Le coût estimé reste calculé et affiché. Les tours deviennent un plafond de sécurité global (200 par défaut, droits généraux, baissé par dépôt), passé en `--max-turns`. Écartés : le budget en dollars relevé (une estimation sans rapport avec l'abonnement), un quota journalier (l'abonnement compte en 5 h et en semaine), une lecture de l'usage par une API (aucune n'est documentée pour un abonnement). **Depuis DT-40** (17/11/2026) : les seuils retiennent les sessions pilotées ([E11c](#e11c), RF-SESS-13) ; au-delà de l'attente, un tour ne part pas (refus `quotaHeld`), au-delà de l'arrêt, le tour en cours est interrompu comme par « Arrêter » ; une portée choisit les sessions en bac à sable seulement (par défaut) ou aussi celles pilotées sur le poste, jamais celles d'un terminal.

**DT-40 · Les sessions d'abord, les tâches mises de côté.** Choix du porteur du projet (17/11/2026) : une tâche n'est en fin de compte qu'une session avec une consigne et un contexte ; l'outil se stabilise d'abord autour des sessions pilotées et de leur bac à sable. La file, le worker, la revue, les droits des agents, les tâches « Ma session », les liens d'une tâche, les services de test et les réglages du worker sont retirés du code (fpasquet/bosco#47) ; leur retour à l'identique est préparé dans une PR brouillon (fpasquet/bosco#48), à reprendre sur la direction de DT-37 (une tâche tourne dans un bac à sable de session). Restent : l'isolation des bacs à sable, devenue un contexte à part (image, plafonds, proxy de sortie et liste des domaines autorisés, [E11a](#e11a)) ; le contexte (décisions, socles), lu par le serveur MCP de Bosco, réduit à `bosco_context` et `bosco_propose_decision` ; le quota de l'abonnement (DT-39), appliqué aux sessions pilotées ; un abonnement Claude par défaut, réglé dans [E11c](#e11c), sans réglage par dépôt ; le panneau des conteneurs ([E19a](#e19a)), recentré sur les bacs à sable et les tours pilotés. Les tables `task`, `link` et `egress_refusal` restent dans la base, sans migration, pour un retour sans perte. Écartés : garder les tâches à côté des sessions (deux façons de faire la même chose à stabiliser), les supprimer sans PR de retour.

**DT-41 · Projets choisis et groupes, à la place des dépôts découverts et des socles.** Choix du porteur du projet (17/11/2026), selon la recommandation. Le dépôt découvert à partir du dossier de travail des sessions devient un **projet** que la personne ajoute ([E20a](#e20a)) : une table `project` (chemin absolu, nom affiché, git ou non, branche de départ, domaines propres, dernier choix « où elle tourne ») remplace les réglages de découverte (dossiers de dépôts, exclus, masqués, « dépôts git seulement ») ; la correspondance d'une session à son projet reste calculée à l'affichage (DT-27), par le plus long chemin de projet qui contient sa racine git, worktree rattaché à son projet d'origine, sinon « Hors projet ». Le navigateur de dossiers ([E20b](#e20b)) passe par une route de l'API qui liste les sous-dossiers d'un dossier sous le dossier personnel (noms seulement, dossiers cachés masqués, présence d'un `.git`), refusée depuis l'accès du téléphone (NF-13) : un navigateur ne donne pas le chemin d'un dossier choisi. Un **groupe** (`project_group`, liaison n‑n `group_project` avec un rang, le premier étant le projet principal) porte un abonnement par défaut, l'affichage dans la barre latérale et des instructions en texte libre ; « Tous les projets » est un groupe système. Les groupes remplacent les **socles** ([E14a](#e14a) retiré) : plus d'héritage ni de « fait exception à » ; le texte transmis ([E9f](#e9f)) empile les instructions de « Tous les projets », celles des groupes du projet, puis les décisions acceptées du projet, déclarées prioritaires. Une **session pilotée à plusieurs projets** ([E16c](#e16c), [E2k](#e2k)) tourne dans le projet principal (`cwd`) et reçoit les autres par `--add-dir`, rejoués à chaque tour ; la liste est gardée dans l'enregistrement de la session pilotée. En bac à sable ([E16d](#e16d)), un clone par projet git, monté à son chemin du poste, la même branche de session dans chacun, la sortie réseau réunissant les domaines des projets ; la récupération se fait projet par projet. À vérifier sur la version installée de Claude Code avant développement : lecture des instructions (`CLAUDE.md`) des dossiers ajoutés, qui peut demander `CLAUDE_CODE_ADDITIONAL_DIRECTORIES_CLAUDE_MD=1`, et reprise avec `--resume` et `--add-dir` (point ouvert du lot projets). Migration : chaque dépôt découvert affiché devient un projet, les masqués des suggestions ignorées ; le socle commun devient les instructions de « Tous les projets », chaque socle partagé un groupe (ses décisions acceptées concaténées en instructions, les projets d'un socle héritier ajoutés au groupe parent), une exception une décision ordinaire. Dans le code, `repository` est renommé `project` dans un changement à part, avant la fonctionnalité. Usage constaté au moment du choix : aucun socle, une décision. Écartés : garder la découverte automatique (contraire au choix des projets), un dossier de groupe fait de liens symboliques comme dossier de travail (ni dépôt git, ni rangé, ni repris dans un terminal), garder les socles à côté des groupes (deux ensembles de projets à tenir).

**DT-42 · Navigation par lieux et lots par zone.** Choix du porteur du projet (17/11/2026), selon la recommandation, après relecture de DT-41 (« on ne sait pas comment on atterrit sur les pages »). Le web a des routes par lieu : `/` (vue d'ensemble), `/history`, `/projects` (tous les projets, [E20a](#e20a)), `/projects/:id` avec les onglets `sessions` (défaut, [E21c](#e21c)), `context` ([E9a](#e9a)) et `settings` ([E21a](#e21a)), `/groups/:id` avec `sessions`, `instructions`, `settings` ([E22d](#e22d), [E22b](#e22b), [E22a](#e22a)), `/settings/:tab` (sources, phone, notifications, subscription, sandbox) ; l'onglet est dans l'adresse, pour qu'un lien ou un retour arrière retombe au même endroit. Une session garde sa route ; son fil d'Ariane vient de son projet principal. Le filtre de la vue d'ensemble par projet ([E1c](#e1c)) disparaît au profit de la page du projet. La barre latérale lit les projets épinglés (champ `pinned` du projet) et ceux qui ont une session ouverte ; le menu d'actions ([E20d](#e20d)) est un composant partagé par la barre latérale, la page d'un projet et l'onglet Projets du téléphone. Les lots des specs sont regroupés par zone (1 Sessions, 3 Projets, groupes et contexte, 5 Réglages) : les règles RF gardent leur lot d'origine, car le code cite RF-SESS et RF-CONT ; les critères CA gardent leur identifiant en changeant de lot. Écartés : garder le filtre de la vue d'ensemble comme clic principal (deux sens pour un même clic), laisser « Sources » à part des réglages.

**DT-43 · Les tâches sortent des specs.** Choix du porteur du projet (17/11/2026) : après DT-40, les tâches restaient décrites et mêlées aux écrans des sessions (session du worker « À relire », source « worker », liens d'une tâche, services de test), ce qui rendait les specs incohérentes avec le code. Le lot 2 des specs, ses critères (CA-TACH), les écrans E2c, E2d, E10b, E11b, E12a, E19b, E19d et toute mention du worker sortent des specs et de ce cahier des charges ; leurs identifiants restent réservés. Une PR brouillon du dépôt de specs (branche `docs/tasks-return`) les rétablit, à reprendre avec le retour du code (fpasquet/bosco#48) sur un bac à sable de session (DT-37). Deux tests du quota citent encore critère 99 des tâches et critère 100 des tâches : la règle qu'ils vérifient vit désormais dans RF-SESS-13 (CA-SESS-116, CA-SESS-117). La source « worker » d'[E4a](#e4a) laisse la place à la source « Bacs à sable » (`sandboxes/profile`), tenue par Bosco, qui doit s'afficher sous ce nom (le nom tiré du dossier donne « profile »).

**DT-44 · Valeurs par défaut des sessions et modes d'autorisation.** Choix du porteur du projet (17/11/2026). Profil, mode d'autorisation, modèle et effort d'une session pilotée se résolvent au démarrage par une fonction pure du domaine, dans cet ordre : choix de la session, groupe choisi, projet principal, réglages du profil gardés par Bosco ([E4g](#e4g)), puis ce que dit le profil Claude Code lui-même (`permissions.defaultMode`, `model`, `effortLevel` de son `settings.json`, lus sans être modifiés) ; le profil se résout de même jusqu'au profil par défaut ([E11c](#e11c)) ; l'origine de chaque valeur est renvoyée à l'interface. Bosco passe ces valeurs à chaque tour par `--permission-mode`, `--model` et `--effort` : un tour est un lancement, le mode change donc d'un tour à l'autre sans réglage en cours de session. Modes : `default` (Demander), `acceptEdits`, `plan`, `auto` (Approuver pour moi : classifieur de Claude Code, seulement avec un modèle qui le permet ; suspendu par Claude Code après 3 blocages de suite ou 20 au total, ce que le fil doit dire) et `bypassPermissions` (Accès complet : permis partout, confirmation à chaque session sur le poste, [E16e](#e16e) ; refusé par Claude Code en super-utilisateur hors d'un bac à sable reconnu). `dontAsk` n'est pas proposé. En bac à sable, sans valeur réglée, `acceptEdits`. Écartés : écrire ces valeurs dans le `settings.json` du profil (Bosco ne modifie que ses hooks), un mode global unique sans héritage. Risques RQ-15 et RQ-16.

**DT-45 · Page Usage.** Choix du porteur du projet (17/11/2026). Une page « Usage » ([E23a](#e23a)) remplace l'onglet Coûts de l'historique (E3b, retiré). Elle se calcule à partir de ce que Bosco garde déjà de chaque session : tokens d'entrée, de sortie, de lecture et d'écriture du cache par tour (champ `usage` des messages du transcript), modèle, durée, profil, projet ; agrégats par jour, projet, groupe, modèle et profil, calculés en base à chaque demande (la mise en cache par période est écartée tant que la page reste rapide, 18/11/2026). L'usage de chaque tour est gardé par Bosco à la lecture du transcript ; le temps de travail des agents et les PR créées comptent toutes les sessions, pas seulement les pilotées ; seule la dernière récupération d'une branche compte. Taux de réutilisation du cache = lecture / (entrée + lecture). Le coût reste estimé au tarif public (NF et règle 5 du lot 1) ; un modèle sans tarif connu est exclu du coût et signalé. Le quota vient des lectures de DT-39, par abonnement, non filtré. L'activité de Bosco vient de ses propres enregistrements (sessions pilotées, bacs à sable, récupérations de branche) ; une PR créée est repérée dans le fil d'une session : appel d'outil qui lance la création d'une PR (`gh pr create`) et adresse de PR GitHub dans son résultat ; aucune lecture de GitHub. Une session à plusieurs projets compte pour chacun de ses projets dans la répartition par projet, une seule fois dans les totaux. Le graphique quotidien est un composant du web (barres empilées, un seul axe, légende, info-bulle, vue en tableau) sur les tokens `--color-series-1` à `-4`. Écartés : lire l'usage dans la console de l'API (non disponible pour un abonnement), une page par fournisseur (Claude Code seulement).

**DT-46 · Le moteur reste `claude -p` ; l'AI SDK entre par les paquets d'ai-sdk-harness.** Choix du porteur du projet (18/11/2026), selon la recommandation, après une étude d'AI SDK et d'ai-sdk-harness (fpasquet/ai-sdk-harness). Les sessions pilotées tournent sur l'abonnement Claude des profils (DT-09) et dépendent des cinq modes dont `auto` et sa suspension (DT-44), de `--add-dir` et des instructions des projets ajoutés (DT-41), des transcripts du profil, du quota lu à chaque tour (DT-39) et de la vérification de NF-09. Les conditions d'Anthropic réservent la connexion de l'abonnement à Claude Code et aux applications d'Anthropic, demandent une clé d'API pour un produit bâti sur le Claude Agent SDK et interdisent de servir d'intermédiaire pour les identifiants ; l'adaptateur `@ai-sdk/harness-claude-code` ne connaît que trois modes, ignore `--add-dir`, installe sa propre CLI et rafraîchit lui-même le jeton de l'abonnement. Décision : les tours restent des `claude -p` lancés avec la connexion du profil, protocole inchangé ; Bosco utilise `ai-sdk-harness-network` pour les domaines des bacs à sable (forme d'un domaine, correspondance, domaines verrouillés de Claude Code) et `ai-sdk-harness-approval` pour décrire les autorisations (résumé d'un appel d'outil, segments d'une commande), avec `ai` et `@ai-sdk/harness` en dépendances paires, versions exactes, derrière les ports existants. Les manques de Bosco deviennent des PR brouillon d'ai-sdk-harness : domaines par couche avec leur provenance (liste générale et liste de chaque projet), quota de l'abonnement lu pendant le tour, autorisations décidées depuis une interface distante avec abandon, provider de bac à sable sur Docker Engine tiré de l'isolation de Bosco, dépôts montés à leur chemin du poste avec un projet principal et la récupération d'une branche. Bosco les adopte une fois publiés, sans changer ses écrans (PR brouillon fpasquet/ai-sdk-harness#150 à #155 ; première étape dans fpasquet/bosco#62, pas encore fusionnée au 19/11/2026 : Bosco garde d'ici là ses propres règles de domaines et de description des autorisations). Écartés : `ai-sdk-provider-claude-code` (Agent SDK sur abonnement, instructions du profil ignorées par défaut, `--add-dir` non documenté) ; le Claude Agent SDK seul, sans gain fonctionnel pour un risque plus grand, gardé comme option derrière le port `TurnRunner` si Anthropic clarifie ; `HarnessAgent` avec `@ai-sdk/harness-claude-code` comme moteur (modes, `--add-dir`, transcripts et NF-09 perdus, identifiants intermédiés). Risque RQ-17.

**DT-47 · Les dépôts des sessions deviennent des projets d'eux-mêmes.** Choix du porteur du projet (18/11/2026), selon la recommandation, après une réinitialisation qui ne laissait qu'un projet ajouté à la main : la page Usage rangeait 99,9 % du coût sous un seul « Hors projet ». Amende DT-41 : la personne ajoute toujours des dossiers, mais chaque dépôt git où une session a tourné devient aussi un projet sans qu'elle le demande (RF-CONT-25). L'adoption a lieu au démarrage (sessions déjà lues), après une réinitialisation et à la lecture de chaque session, une à la fois pour qu'un dépôt ne devienne pas deux projets ; elle reprend le rangement de DT-27 (racine git, dépôt d'origine pour un worktree) et les dossiers jamais proposés (dossier personnel, dossiers temporaires, données de Bosco), et laisse de côté les dossiers ignorés et ceux qui n'existent plus. Un dossier sans git reste une suggestion : en faire un projet rangerait sous lui tout ce qu'il contient, dépôts futurs compris. Retirer un projet met son dossier parmi les ignorés, sinon la session suivante le ferait revenir. La barre latérale ne change pas (DT-42) ; « Tous les projets », les listes de choix et la page Usage montrent tous les projets. Dans l'Usage, la répartition par projet n'a plus de ligne « autres » (les lignes au-delà de dix se déplient) et une session hors projet compte pour son dossier, un dossier temporaire ou de Bosco comptant pour un. Écartés : un bouton « Tout ajouter » sur les suggestions (une action à refaire après chaque réinitialisation ou nouveau dépôt), adopter aussi les dossiers sans git (un dossier comme ~/www avalerait les dépôts qu'il contient), montrer tous les projets dans la barre latérale (longue liste, choix de la personne).

**DT-48 · Services de données des bacs à sable, et mode d'autorisations d'un tour en cours.** Choix du porteur du projet (18/11/2026), selon la recommandation, après un essai réel sur un projet à base Postgres (fpasquet/bosco#67) : la base ne démarrait pas, l'agent n'avait ni make, ni pnpm, ni curl, fetch de Node ne passait pas par le proxy, et passer à Accès complet pendant un tour ne changeait rien. (1) Le bac à sable lit le fichier Compose de la copie de la session (`docker compose config`) et démarre ses services de données : ceux d'une image toute faite, sans construction, sans montage d'un dossier du poste ni droit du poste (privileged, cap_add, devices, réseau ou processus du poste). Ils tournent sous le projet Compose `bosco-s-<clé>`, sur le réseau privé du bac à sable, joints par leur nom de service, sans port publié, avec des volumes propres à la session effacés avec le bac à sable, 1 cœur, 1 Go, 256 processus et sans nouveaux privilèges chacun. Le démarrage attend leur contrôle de santé (5 min au plus, téléchargement compris) ; un échec se dit dans la session sans bloquer le tour. Seul le fichier Compose du projet principal compte. L'agent apprend par son contexte de lancement qu'il n'a pas Docker et où sont les services, qu'il joint sans proxy. (2) L'image de l'agent passe à `bosco-agent:2` : make, curl et Corepack (pnpm, Yarn ; Node 26 ne l'embarque plus) ; `NODE_USE_ENV_PROXY=1` pour que fetch de Node passe par le proxy ; télémétrie des outils coupée. (3) Un mode d'autorisations choisi pendant un tour vaut pour ce tour (`set_permission_mode` du protocole de contrôle ; chaque tour est lancé avec `--allow-dangerously-skip-permissions`, sans quoi Claude Code refuse l'accès complet en cours de tour, vérifié sur Claude Code 2.1.327) ; la demande en attente passe si le nouveau mode la couvre, et Bosco autorise lui-même une demande qui arrive encore en Accès complet. Le modèle et l'effort attendent le tour suivant. Écartés : démarrer tout le fichier Compose (il construirait et monterait le dépôt du poste) ; donner Docker à l'agent (un accès au démon vaut un accès au poste) ; reprendre les volumes du poste (l'agent modifierait les données de la personne) ; lire les fichiers Compose des autres projets de la session (noms de services en conflit).

**DT-49 · Versions publiées par un workflow Release, mises à jour signalées, AppImage qui se met à jour seule.** Choix du porteur du projet (18/11/2026), selon la recommandation, sur le modèle des releases d'Insomnia : la PR des artefacts (fpasquet/bosco#50) devient un système de versions. (1) Un workflow GitHub « Release » lancé à la main prend un canal (stable, ou bêta en pre-release `X.Y.Z-beta.N`), une version facultative et un essai à blanc. La version se calcule depuis les Conventional Commits de `main` avec git-cliff (avant la 1.0, une nouveauté monte la mineure, une rupture aussi) ; elle s'écrit dans `package.json` (source unique, lue par le service et l'application du poste) et dans `app.json` avec un `versionCode` Android toujours croissant (majeure × 10⁶ + mineure × 10⁴ + correctif × 100 + numéro de beta, 99 pour la stable). (2) Le journal des versions, `CHANGELOG.md`, est versionné dans le dépôt et régénéré à chaque release (sections par type en français, lien vers chaque PR, comparatif complet ; les betas sont ignorées, la dernière décrit tout depuis la stable) ; la release reprend la section de sa version. (3) Le commit de release, le paquet .deb, l'AppImage, `latest-linux.yml` et `beta-linux.yml` (electron-updater) et l'APK sont construits avant que rien ne parte ; ensuite seulement le commit et l'étiquette sont poussés ensemble sur `main` et la release est créée avec `SHA256SUMS`. L'APK est signé avec la clé de release rangée dans les secrets du dépôt (un essai à blanc signe en debug), par un plugin de configuration d'Expo puisque `expo prebuild` régénère le projet Android. (4) Le service cherche une version plus récente une fois par jour au plus dans les releases publiques de GitHub, sans identifiant (NF-20), sur le canal choisi dans l'onglet À propos (E4k), désactivable ; il annonce une fois la version installée depuis le lancement précédent. (5) L'AppImage se met à jour avec electron-updater et propose « Relancer pour mettre à jour » ; le .deb et l'APK se téléchargent depuis l'avis. Écartés : une PR de release tenue à jour (release-please), qui rend les betas malaisées ; les seules notes générées par GitHub, sans fichier dans le dépôt ni regroupement par type ; la mise à jour automatique du .deb (apt demande les droits d'administration) ; un dépôt apt ou un store, hors de portée d'un poste personnel ; les formats .rpm et .tar.gz, invérifiables sur le poste.

**DT-50 · Branche ou worktree d'une session, choisis au démarrage.** Choix du porteur du projet (19/11/2026), selon la recommandation. Chaque session, sur le poste ou en bac à sable, choisit la branche ou le worktree de chaque projet git ; par défaut, la branche active du dossier du projet (RF-SESS-19). L'API lit les branches et les worktrees à la demande (`GET /api/pilot/checkouts`, `git worktree list` et `git for-each-ref`) et reçoit le choix par racine au démarrage. Sur le poste, la branche active garde le dossier du projet ; un worktree donne le dossier de travail de la session (et de `--add-dir` pour un autre projet) ; une branche ouverte nulle part reçoit un worktree créé dans `.claude/worktrees/<branche>` du projet, où `claude --worktree` range les siens, avec `/.claude/worktrees/` ajouté à `.git/info/exclude` pour ne toucher ni au statut ni au .gitignore du dépôt. Changer la branche du dossier du projet (`git switch`) a été écarté : la personne y travaille, son éditeur y est ouvert, et des fichiers modifiés le bloqueraient. En bac à sable, le choix donne le point de départ de la copie (une branche, celle d'un worktree, ou le commit d'un worktree détaché) et remplace le champ « Partir de » saisi. Les sessions d'un worktree se rangent avec son projet (DT-27), comme celles du terminal.

## <a id="7-stack-technique"></a>7. Stack technique

### <a id="71-choix"></a>7.1 Choix

| Couche | Choix | Justification | Alternatives écartées |
|---|---|---|---|
| Langage | TypeScript 6.0 (dernière version de la branche 6), Node 26 LTS (fixé par `engines` et `.nvmrc`), tout en ESM | Choix du porteur du projet ; un seul langage, SDK Claude disponible ; passage à TypeScript 7 prévu (DT-20) | Python, CommonJS |
| Back | NestJS, adaptateur Fastify | Framework déjà maîtrisé, modules, injection, DT-12 | Fastify seul, Express |
| API | REST + SSE | DT-06 | GraphQL, WebSocket |
| Base | SQLite (WAL, FTS5) via `better-sqlite3` | DT-04 | PostgreSQL |
| Accès données | MikroORM, pilote SQLite | Choix du porteur du projet ; unité de travail, migrations, entités séparées du domaine (DT-14) | Drizzle, Prisma, TypeORM |
| Front | Next.js (App Router), React | Framework déjà maîtrisé, DT-13 | React + Vite |
| Styles | Tailwind CSS 4, tokens des specs, classes de daisyUI 5.7 avec un thème pointé sur les tokens (DT-25) | Parité avec les maquettes, qui emploient les mêmes classes (imposé) | CSS modules, classes maison |
| Composants | shadcn/ui sur Radix, dont les variantes (CVA) posent les classes de daisyUI ; Storybook (pages Tokens et Classes, accessibilité bloquante) ; conventions du skill `design-system` (DT-25) | Comportements accessibles de Radix, rendu des classes de daisyUI, un seul catalogue | Composants de daisyUI seuls (sans comportements clavier), bibliothèque de composants complète |
| Données serveur | TanStack Query, dernière version | Choix du porteur du projet ; cache, invalidation et synchronisation avec les flux SSE | SWR, Redux |
| État client | Zustand, dernière version | Choix du porteur du projet ; état propre à l'interface : regroupement, filtres, panneaux ouverts, sélection (DT-17) | Redux, Context React |
| Formulaires | React Hook Form, dernière version, avec son résolveur zod | Choix du porteur du projet ; valeurs, erreurs par champ et soumission gérées par la bibliothèque, schémas zod partagés avec l'API ; les erreurs renvoyées par l'API se posent sur leur champ | État local à la main, Formik |
| Application du poste | Electron et electron-builder, dernières versions (DT-33) | Choix du porteur du projet ; coquille autour du service et de l'interface, barre système, notifications natives, lancée depuis le dépôt ou installée par un paquet .deb qui embarque le service et Node 26 | Tauri (pas de Node pour le service), application native |
| Application Android | Expo (React Native), react-native-webview, expo-camera, expo-secure-store, expo-notifications, react-native-safe-area-context, dernières versions (DT-33) ; correctif de react-native-webview (pnpm patch) et module natif local `bosco-trust` | Choix du porteur du projet ; coquille autour de l'interface téléphone, appairage par QR code, trousseau, notifications locales | React Native complet, application web installable |
| Zone de message | Tiptap, dernière version, avec son extension de mentions (DT-31) | Choix du porteur du projet ; puces non modifiables pour un fichier (« @ ») ou une commande (« / »), suggestions au clavier, texte simple en sortie | Zone de texte simple, Lexical |
| Fil d'un agent | Patterns d'AI Elements (composants shadcn/ui `trace`, `code-block`, `message`, `bubble`), Streamdown pour le Markdown, Shiki pour le code (DT-26) | Choix du porteur du projet ; réflexions, outils, sorties et réponses rendus comme dans les outils d'agents, sur les classes du projet | Rendu Markdown maison, react-markdown |
| Graphes | `@xyflow/react` 12.12, placement par `@dagrejs/dagre` 3.1 (DT-34) | Choix du porteur du projet ; nœuds en composants React, déplacement, zoom et ajustement à la vue fournis ; placement de haut en bas sans chevauchement | Dessin maison en SVG, `elkjs` |
| Icônes | `lucide-react` | Mêmes icônes que les maquettes | Autres jeux |
| MCP | SDK MCP officiel | Serveur HTTP | Implémentation maison |
| Agents | Claude Agent SDK | DT-09 | Lancer la CLI |
| Conteneurs | Docker via `dockerode` | DT-08 | CLI docker |
| Surveillance de fichiers | `chokidar` | Fiable sous Linux | `fs.watch` |
| Compilation | TypeScript 6 (`tsc -b`) pour l'application serveur (service, worker, commande `bosco`) et les paquets ; Next.js pour le web | Choix du porteur du projet ; un seul compilateur, décorateurs et métadonnées vérifiés (DT-18) | Compilateur tiers en plus de `tsc` |
| Tests | Vitest pour le domaine, les cas d'usage et les adaptateurs ; playwright-bdd sur Playwright pour les scénarios Gherkin de l'API (anglais) et du web (français), avec axe ; enregistrements rejoués par un module du dépôt sur undici (DT-21) | Choix du porteur du projet ; un seul exécuteur Gherkin, tests rapides et sans réseau, navigateur déjà installé | Jest, Cypress, Cucumber seul |
| Qualité | Configurations partagées dans `packages/configs` (§7.3, DT-23) ; ESLint 10 (configuration plate) avec typescript-eslint en règles typées, sonarjs, perfectionist, check-file, `eslint-plugin-boundaries` pour les frontières et `@next/eslint-plugin-next` ; Prettier 3 avec `eslint-config-prettier` et `prettier-plugin-gherkin` ; contrôle des `.feature` (DT-21) ; TypeScript strict ; husky, lint-staged et commitlint | Choix du porteur du projet, dernières versions (DT-19) | oxlint, Biome |
| Architecture du back | Hexagonale (ports et adaptateurs) | Choix du porteur du projet ; domaine testable sans NestJS ni base (DT-15) | Couches NestJS classiques |
| Organisation | Monorepo pnpm 12 et Turborepo 2.11 (DT-22) | `apps/api` (service, worker et commande `bosco`, DT-15), `apps/web`, `packages/domain` (contrats partagés avec le web), `packages/configs` ; Turborepo ordonne les tâches et les met en cache | Multi-dépôts, Nx, scripts pnpm seuls |

Versions : les versions stables de NestJS, Next.js, TanStack Query, Zustand, React Hook Form, ESLint et Prettier au démarrage du lot 0, figées dans le fichier de verrouillage. Le worker est un second point d'entrée de l'application serveur, sans serveur HTTP, lancé dans son propre processus (DT-02). L'application web reste presque entièrement côté client : elle reçoit ses données par l'API et les flux SSE.

### <a id="72-structure-du-code"></a>7.2 Structure du code

**Structure hexagonale** (DT-15, conception en §6.7) :

| Couche | Contenu | Dépend de |
|---|---|---|
| `apps/api/src/<contexte>/domain` | Agrégats, objets valeur, événements et erreurs d'un contexte (`sessions`, `devices`, `tasks`, `policies`, `knowledge`), sans décorateur | son domaine, `src/shared/domain` |
| `apps/api/src/<contexte>/application` | Un service par agrégat (découvrir une session, autoriser, lancer une tâche, valider, accepter une décision) et `ports.ts` | son domaine, `src/shared` |
| `apps/api/src/<contexte>/infrastructure` | Adaptateurs des ports : dépôts MikroORM, lecture des transcripts, Docker, GitHub, `git` et `gh`, notifications | ports |
| `apps/api/src/<contexte>/interface/http` | Contrôleurs REST, flux SSE, entrée des hooks, serveur MCP, schémas zod | application |
| `apps/api/src/<contexte>/<contexte>.module.ts` | Module NestJS du contexte : chaque port relié à son adaptateur (jetons de `tokens.ts`) | tout le contexte |
| `apps/api/src/shared` | Noyau partagé : erreur de base, horloge, persistance commune (MikroORM, migrations), hébergement de Next.js | rien |
| `apps/api/src/app.module.ts`, `main.ts`, `main-worker.ts`, `cli/main.ts` | Point de composition et points d'entrée : service, worker, commande `bosco` (démarrer, installer le service systemd, reprendre une session) | tout |
| `packages/domain` | Contrats partagés avec le web : types des vues, `APP_NAME` | rien |

Le domaine et l'application ne connaissent ni NestJS, ni MikroORM, ni Docker : ils se testent avec des adaptateurs en mémoire. Le mapping MikroORM vit dans les adaptateurs (schémas d'entités), pas sur les classes du domaine. Le worker réutilise les mêmes cas d'usage que l'API.

**ESM partout** : `"type": "module"` dans chaque paquet, imports avec extension, pas de `require`. NestJS, MikroORM, Next.js et Vitest tournent en ESM ; l'ensemble a été vérifié avec TypeScript 6 le 07/11/2026 (DT-18).

### <a id="73-qualite-du-code"></a>7.3 Qualité du code

Toutes les configurations vivent dans `packages/configs` (DT-23) ; chaque paquet les étend en une ou deux lignes. Versions exactes dans les `package.json` (pas de `^`), dernières versions stables au lot 0.

| Export | Contenu |
|---|---|
| `tsconfig/base.json` | `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch`, `isolatedModules`, `forceConsistentCasingInFileNames`, ES2024 |
| `tsconfig/node.json` | base + `NodeNext` (imports avec extension), types Node : `packages/*`, CLI, scénarios |
| `tsconfig/nest.json` | node + `experimentalDecorators` et `emitDecoratorMetadata` : API et worker (DT-18) |
| `tsconfig/next.json` | base + DOM, `Bundler`, JSX, greffon Next.js : web |
| `eslint/base` | `@eslint/js`, typescript-eslint `recommendedTypeChecked` (`projectService`), sonarjs (qualité et sécurité), perfectionist (tri des imports et des membres), check-file (fichiers et dossiers en kebab-case), imports et exports de types explicites, `eslint-config-prettier` en dernier |
| `eslint/nest` | base + frontières de l'architecture (`eslint-plugin-boundaries` : couches d'un contexte, contextes entre eux) et frameworks interdits au domaine et à l'application (`no-restricted-imports`) + résultat d'un `await` nommé avant usage : application serveur |
| `eslint/next` | base + `@next/eslint-plugin-next` (Core Web Vitals), `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y` strict, lint des classes (ni valeur arbitraire, ni couleur de la palette Tailwind, seulement les tokens et les classes de daisyUI) : web |
| `vitest` | `base` (fichiers `*.test.ts`, `restoreMocks`, pas de suite vide) et `nest` (base + décorateurs `oxc.decorator`, DT-18), étendus par `mergeConfig` |
| `prettier` | Largeur 120, guillemets simples, virgules finales, greffon Gherkin ; référencé par `"prettier"` dans le `package.json` racine, avec un `.prettierignore` pour les fichiers générés et les enregistrements |

Règles d'usage :

- une erreur de lint se corrige ; une règle ne se désactive que dans `packages/configs`, avec un commentaire qui dit pourquoi ; pas de `eslint-disable` dans le code ;
- chaque paquet expose `lint`, `typecheck` (`tsc --noEmit`), `test` et, s'il y a lieu, `build`, lancés par Turborepo (DT-22) ;
- un hook `pre-commit` (husky et lint-staged) formate les fichiers indexés avec Prettier, et un hook `commit-msg` vérifie les Conventional Commits avec commitlint ; la CI refait les deux contrôles ;
- un test Vitest cite le critère qu'il vérifie dans son nom (« CA-SESS-04 · … »), un scénario Gherkin par un tag (`@CA-SESS-04`) (NF-19) ; aucune autre référence aux specs dans le code (ni écran, ni règle, ni décision) ;
- le nom de l'application ne s'écrit jamais en dur : une constante `APP_NAME` côté serveur, une variable dans les textes de l'interface ;
- commits au format Conventional Commits, en anglais, atomiques : un changement cohérent qui compile et passe ses tests.

### <a id="74-regles-pour-les-agents"></a>7.4 Règles pour les agents

Claude Code écrit le code (DT-24) : les conventions sont des fichiers du dépôt, livrés au lot 0 et tenus à jour avec le code.

| Fichier | Contenu attendu |
|---|---|
| `AGENTS.md` (et le lien `CLAUDE.md`) | Langue des échanges et du code ; specs comme référence, avec la mémoire à lire en premier (`specs/ui/CONTEXTE.md`, `specs/requirements/REQUIREMENTS.md`) et ce qu'il ne faut jamais lire en entier ; écart entre le code et les specs tranché avec le développeur, puis reporté dans les specs dans le même changement ; identifiants stables ; git (branches, commits atomiques, aucune écriture distante sans confirmation) ; table des règles ci-dessous |
| `.claude/rules/general.md` | Tout le dépôt : nommage, TypeScript, dépendances et versions exactes, variables d'environnement validées au démarrage, secrets jamais journalisés, lint sans désactivation, contrôles avant de rendre la main |
| `.claude/rules/nestjs.md` (`paths: apps/api/**`) | Modules par contexte et leurs quatre couches, agrégats, objets valeur, événements, ports, nommage des cas d'usage, erreurs du domaine (§6.7), anti-patterns (§6.8), adaptateurs, assemblage, traduction des erreurs, validation des entrées, MikroORM (schémas d'entités, migrations relues, jamais modifiées une fois commitées), flux SSE, hooks |
| `.claude/rules/nextjs.md` (`paths: apps/web/**`) | Organisation par fonctionnalité, TanStack Query, Zustand et React Hook Form (DT-17), accessibilité, textes |
| `.claude/rules/design-system.md` (`paths: apps/web/**`) | Posé par le skill `design-system` (`scaffold.mjs --specs`) : tokens en source unique, classes de daisyUI posées par les variantes des composants, un dossier par composant, Storybook, lint des classes |
| `.claude/rules/tests.md` (`paths:` tests, `e2e/**`, `**/*.feature`) | Ce que teste chaque niveau, les deux suites et leurs langues, phrases génériques, enregistrements et leurs modes, tags permis (DT-21) |
| `.claude/agents/specs-gap-reviewer.md` | Sous-agent en lecture seule, lancé en fin de lot : confronte le code aux règles RF et critères CA du lot, propose le statut de chaque écran et les écarts à trancher |

**Avant de rendre la main** (repris dans `general.md`) : `pnpm format:check`, puis `turbo run lint typecheck test build`, puis `turbo run e2e:api` ou `e2e:web` dès qu'une route ou un écran change ; `trace.mjs` pour les critères couverts en fin de lot.

## <a id="8-infrastructure-et-exploitation"></a>8. Infrastructure et exploitation

### <a id="81-hebergement"></a>8.1 Hébergement

Aucun hébergement : Bosco tourne sur le poste de l'utilisateur, Ubuntu 24.04, Docker natif. Les données restent sur le poste (NF-16).

### <a id="82-environnements"></a>8.2 Environnements

| Environnement | Usage | Données | Déploiement |
|---|---|---|---|
| Développement | Écrire et tester | Fixtures, sessions de test | `pnpm dev` |
| Poste | Usage réel | Sessions réelles, `~/.local/share/bosco` | Service utilisateur systemd, ou application du poste installée par son paquet .deb (DT-33) |

### <a id="83-topologie-et-reseau"></a>8.3 Topologie et réseau

```mermaid
flowchart LR
  B[Navigateur] -- 127.0.0.1 --> S[Service Bosco]
  P[Téléphone] -. HTTPS réseau local si activé .-> S
  H[Hooks Claude Code] -- 127.0.0.1 --> S
  subgraph Réseau interne Docker
    A[Agent]
    T[Services de test]
    E[Proxy de sortie]
    M[Passerelle MCP]
  end
  A --> T
  A --> E
  A --> M
  M --> S
  E --> I[Domaines autorisés]
```

Le service écoute sur `127.0.0.1`. Comme un conteneur ne joint pas la boucle locale du poste, une passerelle sur le réseau interne relaie le MCP vers le service. L'écoute sur le réseau local n'existe que si l'accès téléphone est activé (NF-13).

Le service NestJS porte l'API, les flux SSE, Next.js et l'écoute HTTPS du téléphone, sur un seul port.

### <a id="84-conteneurs-et-execution"></a>8.4 Conteneurs et exécution

- **Image de l'agent** : `bosco-agent`, construite localement au premier usage : Claude Code, git, Node, Python, ripgrep. Une image par dépôt est possible (E12a).
- **Limites** : 4 Go de mémoire, 2 processeurs, 512 processus par agent ; 1 Go et 1 processeur par service.
- **Capacité** : 4 agents au plus, 4 Go de mémoire gardés libres.
- **Quota de l'abonnement** : un agent ne part que sous 50 % de la fenêtre de 5 h et 70 % de la semaine de son abonnement, et s'arrête au-delà de 80 % et 90 % (réglables, DT-39) ; plafond de 200 tours par défaut.
- **Nettoyage** : à la fin de chaque tâche, puis au démarrage du worker pour les restes (NF-12).
- **Bacs à sable des sessions** : même image et mêmes limites qu'un agent, un conteneur par session, démarré pendant la session et arrêté après 30 min sans message ; leur copie du dépôt et leur dossier personnel sont gardés dans `~/.local/share/bosco/sandboxes/` (DT-37). Ils ne comptent pas dans la capacité du worker.

### <a id="85-cicd"></a>8.5 CI/CD

GitHub Actions à chaque push, chaque étape par `turbo run` avec le cache de Turborepo conservé entre deux exécutions (DT-22) : ESLint, `prettier --check` (code et `.feature`), contrôle des `.feature`, typage par `tsc -b` (TypeScript 6), tests Vitest, build, les deux suites Gherkin (API, puis web) en mode `replay`, recherche de secrets dans les enregistrements. Aucun déploiement : l'installation se fait sur le poste, depuis le dépôt. Travail sur branches, relecture humaine avant fusion. Essai d'une branche avant sa fusion : `make beta BRANCH=<branche>` la construit dans un worktree à part (`~/.cache/bosco/beta`) et installe son paquet .deb à la place de l'application, sur les vraies données. Retour arrière : réinstaller la version précédente (`make beta BRANCH=main`), possible tant que la version essayée n'a pas migré la base ; les migrations de base sont additives.

### <a id="86-configuration-secrets-et-infrastructure-as-code"></a>8.6 Configuration, secrets et infrastructure as code

Configuration dans `~/.config/bosco/`, droits `600`. Aucun jeton d'intégration gardé : GitHub se lit avec GitHub CLI du poste, et Jira et Confluence ne sont lus que par les agents, par le connecteur Atlassian de leur compte claude.ai (DT-36). Pas d'IaC : un script d'installation crée le service utilisateur.

### <a id="87-observabilite"></a>8.7 Observabilité

Journaux structurés via journald (`journalctl --user -u bosco`). Page Sources : état de chaque source, dernier signal, version de Claude Code. Compteur de lignes de transcript ignorées (NF-08). Pas de métriques externes.

### <a id="88-sauvegardes-et-reprise"></a>8.8 Sauvegardes et reprise

La base contient la seule copie des sessions effacées par Claude Code (NF-17). Copie quotidienne de la base, 7 jours conservés, dans `~/.local/share/bosco/backups`, à inclure dans la sauvegarde du poste.

### <a id="89-securite-de-linfrastructure"></a>8.9 Sécurité de l'infrastructure

Exigences NF-11 à NF-16. Agents sans droits, `no-new-privileges`, capacités retirées. Dépendances analysées en CI (`pnpm audit`). Versions d'images figées.

### <a id="810-couts-estimes"></a>8.10 Coûts estimés

Aucun coût d'hébergement. Le worker consomme l'abonnement Claude existant, sans facturation supplémentaire, dans ses limites.

## <a id="9-evolutions"></a>9. Évolutions

<!-- Produit existant découpé par fonctionnalités, sans estimation (requirements.json → "estimates": false) : ce qui reste à livrer, regroupé en évolutions. Chaque écran à livrer est cité par une évolution (check.mjs). Partie supprimée quand tous les écrans sont livrés. -->

### <a id="91-retour-des-taches-et-du-worker"></a>9.1 Retour des tâches et du worker

- **Objectif** : rendre les tâches et le worker, mis de côté le 17/11/2026 (DT-40, DT-43), en les faisant tourner sur le bac à sable d'une session (DT-37).
- **Fonctionnalités** : Tâches, et les états qui en dépendent dans Sessions, Projets, groupes et contexte et Réglages.
- **États à livrer** : Tâches : [E5a](#e5a), [E5b](#e5b), [E5c](#e5c), [E6a](#e6a), [E6b](#e6b), [E7a](#e7a), [E7b](#e7b), [E7c](#e7c), [E8a](#e8a), [E13a](#e13a), [E13b](#e13b), [E13c](#e13c), [E13d](#e13d) ; Sessions : [E2c](#e2c), [E2d](#e2d) ; Projets, groupes et contexte : [E10b](#e10b) ; Réglages : [E11b](#e11b), [E12a](#e12a), [E19b](#e19b), [E19d](#e19d).
- **Règles touchées** : celles de la fonctionnalité Tâches (RF-TACH), et RF-CONT-05, RF-CONT-08, RF-CONT-12 et RF-CONT-14, mises de côté avec elles.
- **Où elle en est** : specs rétablies en brouillon (reprises de la PR brouillon fpasquet/specs#21, dépôt supprimé), à retravailler : la session S4, l'état « À relire » et la source « worker » restent à reprendre sur un bac à sable de session. Code : PR brouillon fpasquet/bosco#48.
- **Critères de fin** : les états ci-dessus livrés ou retirés, leurs critères CA couverts par des tests, et la partie « mis de côté » vide.

## <a id="10-risques-et-points-ouverts"></a>10. Risques et points ouverts

### <a id="101-risques"></a>10.1 Risques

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

### <a id="102-points-ouverts-des-specs"></a>10.2 Points ouverts des specs

| Fonctionnalité | Question | Recommandé | À trancher par | Écrans |
|---|---|---|---|---|
| Sessions | Comment relire les modifications d'une session (diff des fichiers, branche d'un bac à sable) ? L'écran qui les montrait (E2c) est parti avec les tâches, et « Voir le diff » avec lui. | Un onglet « Modifications » sur le détail d'une session, à côté du fil, comme pour une tâche : fichiers modifiés et diff, projet par projet pour une session à plusieurs projets ; à maquetter dans une prochaine itération. | Toi | [E2j](#e2j), [E2k](#e2k) |
| Tâches | Le formulaire dit deux fois ce qui retient une tâche : « Partira quand T-12 sera validée » dans le récapitulatif, puis « Départ dès que les préalables sont validées, s'il y a de la place » dans la ligne du bas. Faut-il fusionner les deux ? | Garder « Partira quand… » dans le récapitulatif, et ne laisser à la ligne du bas que la place dans le worker : « S'il y a de la place · maintenant : 0 / 4 agents, 28 Go disponibles ». | Toi | [E6a](#e6a) |

## <a id="11-annexes"></a>11. Annexes

### <a id="111-inventaire-des-ecrans"></a>11.1 Inventaire des écrans

| Fonctionnalité | Écran | Titre | États | Implémentation | Specs |
|---|---|---|---|---|---|
| Sessions | E1 | Vue d'ensemble | [E1a](#e1a), [E1b](#e1b), [E1c](#e1c), [E1d](#e1d), [E1e](#e1e), [E1f](#e1f), [E1g](#e1g) | Livré (E1a : choix de la période importée, développé dans feat/data-management (fpasquet/bosco#63). Développé (feat/navigation-by-place, feat/multi-project-sessions) : barre latérale par lieu, clic sur un projet ou un groupe qui ouvre sa page, E1c retiré, vue d'ensemble par groupe (E1g), sessions à plusieurs projets rangées sous leur projet principal. Accepté (feat/session-defaults) : dans la vue par groupe, « api-tarifs +2 » suit le titre de la session, sur sa ligne. « À propos de Bosco » depuis le logo (règle 11), ajouté dans feat/finish-sandbox-and-sources.) | [specs](https://specs.bosco.suitebase.dev/ui/sessions/e1.html) · `sessions/e1.html` |
| Sessions | E2 | Détail d'une session | [E2c](#e2c), [E2d](#e2d), [E2a](#e2a), [E2b](#e2b), [E2e](#e2e), [E2f](#e2f), [E2g](#e2g), [E2h](#e2h), [E2i](#e2i), [E2j](#e2j), [E2k](#e2k) | Livré (Développé (jusqu'à feat/finish-sandbox-and-sources) : fil d'Ariane, cinq modes, sessions à plusieurs projets, suivi en direct proposé depuis le détail, choix recommandé coché d'office, session effacée refusée, marque « Bac à sable », refus réseau à leur heure (une ligne par domaine et par tour, avec le nombre de tentatives), consommation du conteneur, onglet « Bac à sable » et aide sous la zone de message sur le téléphone. Acceptés : « Arrêter » en bouton contour ; serveur du canal `bosco-channel` ; sur le téléphone, fichiers dans l'onglet Usage, carte d'autorisation sans feuille du bas, pas de barre de branche au-dessus de la zone de message (« Récupérer » est dans l'onglet Bac à sable) ; la carte du bac à sable ne montre ni disque ni réseau.) | [specs](https://specs.bosco.suitebase.dev/ui/sessions/e2.html) · `sessions/e2.html` |
| Sessions | E3 | Historique | [E3a](#e3a), [E3b](#e3b) | Livré (Développé (feat/usage-page) : onglet « Coûts » retiré, l'usage a sa page (E23) ; filtre par groupe. Écart : « Tout afficher » d'un jour chargé n'existe pas, toutes ses sessions sont montrées. CA-SESS-50 sans objet tant qu'une session n'a pas d'état « En échec » (parti avec E2d).) | [specs](https://specs.bosco.suitebase.dev/ui/sessions/e3.html) · `sessions/e3.html` |
| Sessions | E15 | Notifications | [E15a](#e15a), [E15b](#e15b), [E15c](#e15c) | Livré (Développé : onglet Notifications, fil « Réglages › Notifications », lecture seule sur le téléphone. Accepté : le titre d'une session sans titre est sa première demande, coupée à la fin d'un mot.) | [specs](https://specs.bosco.suitebase.dev/ui/sessions/e15.html) · `sessions/e15.html` |
| Sessions | E16 | Nouvelle session | [E16a](#e16a), [E16b](#e16b), [E16c](#e16c), [E16d](#e16d), [E16e](#e16e) | Livré (Développé (feat/multi-project-sessions, feat/session-defaults) : champ « Projets », valeurs par défaut avec leur origine, cinq modes, confirmation de l'accès complet sur le poste. Haiku 4.5, seul modèle sans « Approuver pour moi », figure au menu des modèles ; la confirmation de l'accès complet est demandée par l'interface, l'API ne la vérifie pas. Branche ou worktree de chaque projet (règle 19, fpasquet/bosco#72) : liste à la place du champ « Partir de » saisi, sur le poste comme en bac à sable. Sans choix, le modèle et l'effort affichent « Défaut : … », leur menu cochant cette option avec l'origine dessous (fpasquet/bosco#74).) | [specs](https://specs.bosco.suitebase.dev/ui/sessions/e16.html) · `sessions/e16.html` |
| Sessions | E23 | Usage | [E23a](#e23a), [E23b](#e23b) | Livré (Développé (feat/usage-page) : filtres dans l'adresse, graphique quotidien en SVG (jours au clavier, vue en tableau), quota, répartition (cinq lignes puis « N autres »), PR créées ; sur le téléphone, le graphique montre les 7 derniers jours de la période. Sous-agents comptés (fix/subagent-usage) : leurs transcripts sont lus pour l'usage, « dont … de sous-agents » sous le coût, colonne « Sessions et sous-agents » dans la répartition, et « dont sous-agents » dans le détail d'une session. Tous les projets et hors projet par dossier (feat/auto-projects, fpasquet/bosco#66) : « Par projet » sans « autres », repliée au-delà de dix lignes, une session hors projet comptée pour son dossier (dossiers temporaires et de Bosco réunis).) | [specs](https://specs.bosco.suitebase.dev/ui/sessions/e23.html) · `sessions/e23.html` |
| Tâches | E5 | File de tâches | [E5a](#e5a), [E5b](#e5b), [E5c](#e5c) | Écart (Mis de côté le 17/11/2026 avec les tâches (DT-40) : retiré dans fpasquet/bosco#47, retour préparé dans fpasquet/bosco#48.) | [specs](https://specs.bosco.suitebase.dev/ui/taches/e5.html) · `taches/e5.html` |
| Tâches | E6 | Nouvelle tâche | [E6a](#e6a), [E6b](#e6b) | Écart (Mis de côté le 17/11/2026 avec les tâches (DT-40) : retiré dans fpasquet/bosco#47, retour préparé dans fpasquet/bosco#48. Écart à reprendre au retour : modèle et effort ne se choisissent pas encore.) | [specs](https://specs.bosco.suitebase.dev/ui/taches/e6.html) · `taches/e6.html` |
| Tâches | E7 | Revue d'une tâche | [E7a](#e7a), [E7b](#e7b), [E7c](#e7c) | Écart (Mis de côté le 17/11/2026 avec les tâches (DT-40) : retiré dans fpasquet/bosco#47, retour préparé dans fpasquet/bosco#48. Écarts à reprendre au retour : « Voir le texte transmis » déplie le texte dans le fil au lieu d'ouvrir E9f ; pas de puces de contexte sur la consigne ; sur le téléphone, la revue se lit en une colonne, sans onglets ; le lien de la PR ne rejoint pas encore la session.) | [specs](https://specs.bosco.suitebase.dev/ui/taches/e7.html) · `taches/e7.html` |
| Tâches | E8 | Droits des agents | [E8a](#e8a) | Écart (Mis de côté le 17/11/2026 avec les tâches (DT-40) : retiré dans fpasquet/bosco#47, retour préparé dans fpasquet/bosco#48. Écart à reprendre au retour : l'effort n'est pas réglable.) | [specs](https://specs.bosco.suitebase.dev/ui/taches/e8.html) · `taches/e8.html` |
| Tâches | E13 | Détail d'une tâche | [E13a](#e13a), [E13b](#e13b), [E13c](#e13c), [E13d](#e13d) | Écart (Mis de côté le 17/11/2026 avec les tâches (DT-40) : retiré dans fpasquet/bosco#47, retour préparé dans fpasquet/bosco#48.) | [specs](https://specs.bosco.suitebase.dev/ui/taches/e13.html) · `taches/e13.html` |
| Projets, groupes et contexte | E20 | Projets | [E20a](#e20a), [E20b](#e20b), [E20c](#e20c), [E20d](#e20d) | Livré (Développé (jusqu'à feat/close-remaining-gaps) : E20a à E20d, puce « monodépôt » (pnpm-workspace.yaml, workspaces, turbo.json ou nx.json), choix du groupe dans le navigateur de dossiers, menu ⋯ avec Usage. Projets adoptés (feat/auto-projects, fpasquet/bosco#66) : chaque dépôt git d'une session devient un projet au démarrage, après une réinitialisation et à la lecture de chaque session ; les suggestions ne gardent que les dossiers sans git encore présents.) | [specs](https://specs.bosco.suitebase.dev/ui/contexte/e20.html) · `contexte/e20.html` |
| Projets, groupes et contexte | E10 | Liens d'une tâche | [E10b](#e10b) | Écart (Mis de côté avec les tâches (DT-40, DT-43) : à reprendre sur un bac à sable de session (DT-37).) | [specs](https://specs.bosco.suitebase.dev/ui/contexte/e10.html) · `contexte/e10.html` |
| Projets, groupes et contexte | E21 | Page d'un projet | [E21c](#e21c), [E21a](#e21a), [E21b](#e21b) | Livré (Développé (feat/navigation-by-place, feat/multi-project-sessions, feat/session-defaults) : page d'un projet (Sessions, Contexte, Réglages), « Aussi dans ce projet », domaines du projet, valeurs par défaut des sessions. Accepté : les menus des valeurs par défaut n'ont pas d'icône, les modes en ont dans la zone de message et E4g. Retirer un projet ignore son dossier, et la confirmation le dit (feat/auto-projects, fpasquet/bosco#66).) | [specs](https://specs.bosco.suitebase.dev/ui/contexte/e21.html) · `contexte/e21.html` |
| Projets, groupes et contexte | E22 | Page d'un groupe | [E22d](#e22d), [E22a](#e22a), [E22b](#e22b), [E22c](#e22c) | Livré (Développé (jusqu'à feat/close-remaining-gaps) : instructions, réglages avec valeurs par défaut des sessions, nouveau groupe, aperçu, « Parcourir les dossiers… » qui ajoute au groupe.) | [specs](https://specs.bosco.suitebase.dev/ui/contexte/e22.html) · `contexte/e22.html` |
| Projets, groupes et contexte | E9 | Contexte d'un projet | [E9a](#e9a), [E9b](#e9b), [E9c](#e9c), [E9d](#e9d), [E9e](#e9e), [E9f](#e9f) | Livré (Développé (jusqu'à feat/close-remaining-gaps) : instructions des groupes à la place des socles ; contexte transmis au lancement d'une session pilotée, sur le poste comme en bac à sable, celui de chaque projet, le principal d'abord ; auteur d'une décision proposée nommé avec un lien vers sa session, retrouvée comme la plus récemment active dans le dossier de l'appel ; notification « Décision proposée », sans réglage par type ; partie changée surlignée sous le champ. Accepté : sur le téléphone, les blocs ne se replient pas.) | [specs](https://specs.bosco.suitebase.dev/ui/contexte/e9.html) · `contexte/e9.html` |
| Projets, groupes et contexte | E14 | Socles (retiré) | [E14a](#e14a) | Livré (Retiré du code (feat/project-groups).) | [specs](https://specs.bosco.suitebase.dev/ui/contexte/e14.html) · `contexte/e14.html` |
| Applications | E17 | Application desktop | [E17a](#e17a), [E17b](#e17b), [E17c](#e17c), [E17d](#e17d) | Livré (Écarts : E17b est une boîte de dialogue native ; lancée depuis le dépôt sans chrome-sandbox configuré (sudo), l'application se lance sans bac à sable. Versions et releases (règles 5 et 6, DT-49) développées dans ci/build-desktop-and-android (fpasquet/bosco#50) : workflow Release, AppImage qui se met à jour seule avec « Relancer pour mettre à jour » dans le menu de la barre système, APK signé avec la clé de release, version de l'application Android dans ses réglages et donnée à la page.) | [specs](https://specs.bosco.suitebase.dev/ui/apps/e17.html) · `apps/e17.html` |
| Applications | E18 | Application Android | [E18a](#e18a), [E18b](#e18b), [E18c](#e18c), [E18d](#e18d) | Livré (Écarts : « Oublier ce poste » ne retire pas le téléphone côté poste (à faire dans Sources) ; la notification n'a pas encore le bouton « Autoriser » ; en arrière-plan sans l'option, Android gèle l'application et les notifications attendent son retour.) | [specs](https://specs.bosco.suitebase.dev/ui/apps/e18.html) · `apps/e18.html` |
| Réglages | E4 | Sources, téléphone et données | [E4a](#e4a), [E4b](#e4b), [E4c](#e4c), [E4d](#e4d), [E4f](#e4f), [E4g](#e4g), [E4h](#e4h), [E4i](#e4i), [E4j](#e4j), [E4k](#e4k) | Livré (Développé (feat/data-management, fpasquet/bosco#63) : menu ⋯ « Retirer la source » (E4h), sixième onglet Données (E4i) avec période importée, taille du dossier de données et réinitialisation (E4j), lecture seule sur le téléphone.) | [specs](https://specs.bosco.suitebase.dev/ui/reglages/e4.html) · `reglages/e4.html` |
| Réglages | E11 | Bac à sable et abonnement | [E11b](#e11b), [E11a](#e11a), [E11c](#e11c) | Livré (Développé (feat/navigation-by-place, feat/multi-project-sessions, feat/session-defaults) : barre à cinq onglets, domaines propres à chaque projet, lien de l'abonnement par défaut vers les réglages du profil (E4g).) | [specs](https://specs.bosco.suitebase.dev/ui/reglages/e11.html) · `reglages/e11.html` |
| Réglages | E19 | Conteneurs en cours | [E19b](#e19b), [E19d](#e19d), [E19a](#e19a), [E19c](#e19c) | Livré | [specs](https://specs.bosco.suitebase.dev/ui/reglages/e19.html) · `reglages/e19.html` |
| Réglages | E12 | Environnement de test | [E12a](#e12a) | Écart (Mis de côté avec les tâches (DT-40, DT-43) : à reprendre sur un bac à sable de session (DT-37).) | [specs](https://specs.bosco.suitebase.dev/ui/reglages/e12.html) · `reglages/e12.html` |

### <a id="112-decisions-produit"></a>11.2 Décisions produit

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
