# Goalkeeper OS — Elouan

Application de suivi sportif pour gardien de but, hébergée sur GitHub Pages. Le planning et le suivi sont conservés sur l’appareil.

## Utiliser

Ouvrir https://elouanprg.github.io/goalkeeper-os/ après activation GitHub Pages (Settings → Pages → Deploy from a branch → main → root).

Sur mobile, ajouter le site à l'écran d'accueil. Le suivi se sauvegarde localement dans le navigateur de cet appareil. Exporter des sauvegardes régulièrement.

## Données d'emploi du temps

Le calendrier Satellys est **privé** et n'est pas inclus dans ce dépôt public. Importer le fichier iCalendar dans l'interface (Réglages / Planning). Le fichier exporté depuis le tableur de l'utilisateur est fourni séparément dans la conversation.

Jours de football : mardi et jeudi ; match dimanche. Alternance de 8h30 à 17h ; retour des cours vers 17h30.

## Notifications

Les rappels Web Push sont programmés à 18 h 40 (heure de Paris) les lundis, mercredis, vendredis et samedis. Sur iPhone, ouvre Goalkeeper OS depuis l’écran d’accueil, puis choisis **Activer les rappels** dans les réglages et termine le jumelage sur la page privée. Le service d’envoi mémorise uniquement l’abonnement Web Push de l’appareil.

L’export .ics reste disponible dans les réglages et comprend une alerte 30 minutes avant les activités exportées.

## Confidentialité

Application et code publics, mais **pas** les emplois du temps individuels, bilans, données de santé, fichiers personnels, clés secrètes. Les données utilisateur sont stockées côté navigateur.

## Références

ACSM : https://pubmed.ncbi.nlm.nih.gov/41843416/
MDN Web Push : https://developer.mozilla.org/en-US/docs/Web/API/Push_API
