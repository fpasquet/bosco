<!-- Généré par extract.mjs depuis les specs (reglages) : ne pas modifier, relancer l'extraction. -->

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

