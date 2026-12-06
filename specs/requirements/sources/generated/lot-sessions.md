<!-- Généré par extract.mjs depuis les specs (sessions) : ne pas modifier, relancer l'extraction. -->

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

