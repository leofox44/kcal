# NutriSnap

Carnet nutritionnel mobile en français : HTML/CSS/JavaScript natif, sans dépendances, sans build et utilisable en local hors ligne (hors analyse IA et synchronisation cloud).

## Fichiers

- `index.html` : shell, navigation et chargement des scripts.
- `css/style.css` : thème adaptatif iPhone/Safari, mise en page et composants.
- `js/core.js` : modèle `ns_v2`, calculs, navigation, modal, appel Mammouth.ai.
- `js/journal.js` : repas, recherche aliments, saisie manuelle et IA photo/texte.
- `js/sport.js` : séances MET, édition et suppression.
- `js/agenda.js` : calendrier mensuel, détail quotidien et bilans.
- `js/portion.js` : portions et ajout direct au journal.
- `js/profil.js` : profil, imports/exports JSON et CSV, réglages.
- `js/sync.js` : authentification et synchronisation Supabase par REST.
- `SUPABASE_SETUP.md` : installation SQL et configuration cloud.

Données locales enregistrées dans `localStorage` sous la clé `ns_v2`. Le stockage navigateur peut être effacé par l’utilisateur : faites des sauvegardes régulières.

## Lancer / publier sur GitHub Pages

Aucun serveur applicatif ni compilation n’est requis. Ouvrez `index.html` pour un usage hors ligne. Pour GitHub Pages, placez tous les fichiers à la racine du dépôt ou dans le dossier publié, poussez les changements puis activez **Settings → Pages → Deploy from a branch** et choisissez la branche et le dossier (souvent `main / (root)`). L’IA/Supabase nécessitent HTTPS et une connexion internet; les fonctions locales continuent sans ces services. Testez d’abord l’URL Pages sur iPhone Safari.

## IA

Dans Profil, sélectionnez un modèle Mammouth.ai et entrez votre clé personnelle. La clé est conservée uniquement dans le localStorage de ce navigateur et utilisée pour appeler `https://api.mammouth.ai/v1/chat/completions`. Ne partagez pas un appareil non fiable. L’identification nutritionnelle d’une photo est une estimation, à vérifier.

## Données & limites

La dépense sportive MET est approximative. La cible énergétique est indicative et ne remplace pas un avis médical ou diététique. Le compte Supabase est facultatif. Sans configuration/connexion, aucune donnée n’est envoyée. Pour les réglages Supabase, voir le guide associé.
