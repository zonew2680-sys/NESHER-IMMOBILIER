git push -u origin main# Nesher Immobilier — version améliorée

## Ce qui a été renforcé
- Refonte visuelle de finition : hiérarchie typographique, palette, boutons, cartes, formulaires, espaces et états interactifs.
- Responsive design dédié (mobile, tablette, ordinateur) dans `responsive.css`. Ce fichier manquait alors que toutes les pages le chargeaient.
- Menu mobile accessible : vrai bouton, état `aria-expanded`, fermeture avec Échap et après navigation.
- Services utilisables au clavier avec un état ARIA cohérent.
- Page d’accueil : vrai titre principal, proposition de valeur et description plutôt qu’un écran d’accueil presque vide.
- Formulaire de contact : champs identifiés, validation HTML et préparation d’un e-mail. Le site n’enregistre pas les demandes côté serveur.
- Réduction de l’attente du préchargement et conservation du pointeur natif.
- Métadonnées SEO/sociales de base, favicon SVG autonome et styles de respect des préférences de réduction des animations.

## Configuration obligatoire
1. Ouvrir `site-config.js`.
2. Remplacer `225XXXXXXXXXX` par le vrai numéro WhatsApp, au format international sans `+`.
3. Vérifier `contactEmail`.
4. Dans `newsletter.js`, renseigner `ENDPOINT` avec un service réel (Formspree, Brevo, etc.) si vous souhaitez une inscription réellement enregistrée. Sans endpoint, le site ouvre le logiciel de messagerie : il ne crée pas une liste d'abonnés.
5. Le formulaire de contact ouvre lui aussi la messagerie de l'utilisateur. Pour recevoir les demandes directement sans dépendre du logiciel de messagerie du visiteur, connecter un endpoint serveur sécurisé.
6. Compléter toutes les zones `[ ... ]` dans `mentions-legales.html` et `confidentialite.html` avec les informations réelles de l'entreprise. Ne pas publier les placeholders.
7. Vérifier les chiffres (316+, 740+, 215+), les avis, les noms de l'équipe, les projets et les localisations : ils doivent correspondre à des données réelles et autorisées.
8. Remplacer les images d'illustration Unsplash par les photos réelles des réalisations, avec autorisation d'utilisation. Les visuels actuels ne prouvent pas que Nesher a réalisé ces projets.
9. Ajouter les fichiers de marque d'origine dans `img/` si vous souhaitez conserver le logo graphique. En l'absence du logo, un wordmark NESHER s'affiche automatiquement.

## Fichiers
- Pages : `index.html`, `apropos.html`, `projet.html`, `galerie.html`, `discuter-projet.html`, `mentions-legales.html`, `confidentialite.html`
- Styles : `mod.css`, `pages.css`, `questionnaire.css`, `responsive.css`
- Scripts : `moder.js`, `pages.js`, `questionnaire.js`, `newsletter.js`, `site-config.js`, `site-enhancements.js`

## Tests à effectuer avant publication
- Ouvrir `index.html` et toutes les pages secondaires sur ordinateur et téléphone.
- Tester le menu, les filtres, la visionneuse photo, les accordéons, le questionnaire, la copie du récapitulatif et les liens e-mail/WhatsApp.
- Tester les formulaires sur un appareil qui possède une application de messagerie configurée.
- Vérifier les liens, les images distantes, le contraste, et les informations légales.
- Publier en HTTPS et connecter un nom de domaine.
