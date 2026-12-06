## 9. Évolutions

<!-- Produit existant découpé par fonctionnalités, sans estimation (requirements.json → "estimates": false) : ce qui reste à livrer, regroupé en évolutions. Chaque écran à livrer est cité par une évolution (check.mjs). Partie supprimée quand tous les écrans sont livrés. -->

### 9.1 Retour des tâches et du worker

- **Objectif** : rendre les tâches et le worker, mis de côté le 17/11/2026 (DT-40, DT-43), en les faisant tourner sur le bac à sable d'une session (DT-37).
- **Fonctionnalités** : Tâches, et les états qui en dépendent dans Sessions, Projets, groupes et contexte et Réglages.
- **États à livrer** : Tâches : [E5a](#e5a), [E5b](#e5b), [E5c](#e5c), [E6a](#e6a), [E6b](#e6b), [E7a](#e7a), [E7b](#e7b), [E7c](#e7c), [E8a](#e8a), [E13a](#e13a), [E13b](#e13b), [E13c](#e13c), [E13d](#e13d) ; Sessions : [E2c](#e2c), [E2d](#e2d) ; Projets, groupes et contexte : [E10b](#e10b) ; Réglages : [E11b](#e11b), [E12a](#e12a), [E19b](#e19b), [E19d](#e19d).
- **Règles touchées** : celles de la fonctionnalité Tâches (RF-TACH), et RF-CONT-05, RF-CONT-08, RF-CONT-12 et RF-CONT-14, mises de côté avec elles.
- **Où elle en est** : specs rétablies en brouillon (reprises de la PR brouillon fpasquet/specs#21, dépôt supprimé), à retravailler : la session S4, l'état « À relire » et la source « worker » restent à reprendre sur un bac à sable de session. Code : PR brouillon fpasquet/bosco#48.
- **Critères de fin** : les états ci-dessus livrés ou retirés, leurs critères CA couverts par des tests, et la partie « mis de côté » vide.
