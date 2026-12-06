<!-- Généré par extract.mjs depuis les specs (taches) : ne pas modifier, relancer l'extraction. -->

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

