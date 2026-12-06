# Sécurité

Bosco tourne sur le poste de la personne : il lit les transcripts de ses sessions Claude Code, lance des agents sur son code et, si elle l'active, s'ouvre à son téléphone. Une faille se traite avant le reste.

## Signaler une faille

- **Faille grave** (exploitable depuis le réseau ou par un téléphone non appairé, transcripts ou identifiants exposés, ou déjà exploitée) : la signaler **en privé**, par le [signalement de vulnérabilité de GitHub](https://github.com/fpasquet/bosco/security/advisories/new), jamais dans une issue publique. Le ticket suit, une fois la faille corrigée et publiée.
- **Autre faille, ou accès plus large que nécessaire** : une issue avec le modèle **Sécurité** (label `security`).
- Dans tous les cas, **aucun secret** dans un ticket, un commentaire ou une PR, ni transcript copié : au plus les 4 derniers caractères d'un jeton ou d'une clé. Décrire le risque sans mode d'emploi pour l'exploiter.

Seule la dernière version publiée reçoit les corrections de sécurité.

## Ce que Bosco garantit

Exigences du cahier des charges (`specs/requirements/sources/50-exigences-non-fonctionnelles.md`) :

- **NF-13** : sans accès du téléphone activé, Bosco n'écoute que sur la boucle locale (`127.0.0.1`) et le pont des conteneurs.
- **NF-14** : un téléphone n'accède à rien avant l'appairage ; le code vaut 5 minutes, pour un seul usage et 5 essais.
- **NF-15** : aucun accès d'intégration ni identifiant du poste n'apparaît dans un journal ou chez un agent.
