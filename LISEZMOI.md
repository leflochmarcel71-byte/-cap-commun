# Site de Cap Commun : mode d'emploi

Site en HTML, CSS et JavaScript simples : pas de framework, pas d'installation.
Pour modifier les fichiers, un éditeur de texte suffit. Le plus pratique est **Visual Studio Code** (gratuit : code.visualstudio.com).

## Ce que contient le dossier

```
cap-commun/
├── index.html              Accueil
├── programme.html          Programme (rempli automatiquement par js/programme.js)
├── equipe.html             Équipe
├── rejoindre.html          Nous rejoindre + formulaire « Tenez-moi informé »
├── mentions-legales.html
├── confidentialite.html
├── css/style.css           Couleurs, polices, mise en page, animations
├── js/programme.js         ← LE PROGRAMME : c'est ici qu'on ajoute des mesures
├── js/main.js              Affichage du programme, animations 3D, formulaire
├── img/                    Logo, favicon, boussole, image de partage, photos (img/equipe/)
├── fonts/                  Police Newsreader (titres) et sa licence
└── LISEZMOI.md             Ce fichier
```

## Voir le site sur son ordinateur

- **Le plus simple :** double-cliquez sur `index.html`. Le site s'ouvre dans votre navigateur.
- **Comme en vrai** (conseillé avant de mettre en ligne) : ouvrez un terminal dans le dossier `cap-commun` et tapez :
  ```
  python -m http.server 8000
  ```
  puis ouvrez http://localhost:8000 dans le navigateur. `Ctrl + C` dans le terminal arrête le serveur.
- Après une modification, rechargez la page avec `Ctrl + F5`.

## Modifier le programme

Tout se passe dans **`js/programme.js`**. Les explications sont en haut du fichier.

- **Ajouter une mesure :** copiez une ligne `{ titre: "…" },` et modifiez le texte.
- **Ajouter une explication :** `{ titre: "…", detail: "…" },`
- **Afficher une mesure sur l'accueil (mesure phare) :** ajoutez `phare: true`, par exemple `{ titre: "…", phare: true },`
- **Ajouter un thème :** copiez un bloc `{ id: …, titre: …, mesures: [ … ] },` entier. L'`id` doit être un mot court, sans espace ni accent (`sante`, `justice`…).
- Les numéros (1.1, 1.2…), le sommaire et les mesures phares de l'accueil se mettent à jour tout seuls.

Si le programme disparaît après une modification, la page affiche un message d'aide : c'est presque toujours une virgule ou un guillemet oublié. Appuyez sur `F12`, puis ouvrez l'onglet « Console » : la ligne fautive y est indiquée.

Une fois santé, justice, logement et Europe ajoutés, pensez à modifier la phrase « Le programme s'enrichit… » à la fin de `programme.html`.

## Modifier un texte

Ouvrez la page concernée et modifiez le texte entre les balises. Le texte de l'accueil est dans `index.html`.
Attention : **l'en-tête et le pied de page sont recopiés dans chacune des 6 pages**. Pour y changer un lien, faites la même modification dans toutes les pages (dans VS Code : `Ctrl + Maj + H` remplace dans tous les fichiers d'un coup).

## Ajouter une page

1. Copiez `equipe.html` et renommez la copie, par exemple `actualites.html` : minuscules, sans espace ni accent.
2. Dans la copie, modifiez :
   - `<title>` et `<meta name="description">` ;
   - les adresses des lignes `canonical` et `og:url` (remplacez `equipe.html` par `actualites.html`) ;
   - le contenu entre `<main id="contenu">` et `</main>`.
3. Dans la navigation de la copie, déplacez `aria-current="page"` sur le lien de la nouvelle page (il indique la page en cours).
4. Ajoutez le lien dans le menu de **toutes** les pages : une ligne `<li><a href="actualites.html">Actualités</a></li>` dans `<nav class="nav">`, et si vous le souhaitez dans le pied de page.

## Ajouter les photos et biographies de l'équipe

Dans `equipe.html`, des commentaires `<!-- PHOTO … -->` et `<!-- BIOGRAPHIE … -->` indiquent exactement quoi remplacer. Mettez les photos (format portrait, environ 800 × 1000 pixels, en .jpg) dans `img/equipe/`.

## Activer le formulaire « Tenez-moi informé » (Formspree)

Tant que ce n'est pas fait, le formulaire affiche honnêtement « Le formulaire n'est pas encore activé : aucune donnée n'a été envoyée ».

1. Créez un compte gratuit sur **formspree.io**, de préférence avec l'adresse e-mail de l'association.
2. Créez un formulaire (« New Form »), par exemple « Tenez-moi informé », et indiquez l'adresse qui recevra les inscriptions.
3. Formspree vous donne une adresse du type `https://formspree.io/f/abcdwxyz`. Ce qui suit `/f/` (ici `abcdwxyz`) est votre identifiant.
4. Dans `rejoindre.html`, cherchez `VOTRE_ID` (une seule occurrence) et remplacez-le par votre identifiant.
5. Mettez le site en ligne, puis faites une inscription d'essai. Au premier envoi, Formspree vous demande de confirmer votre adresse e-mail.
6. Si l'essai affiche une erreur, vérifiez dans les réglages du formulaire sur Formspree (« Settings ») que la protection reCAPTCHA est désactivée.

À savoir :
- **Limite gratuite :** l'offre gratuite de Formspree a un nombre d'envois mensuels limité. Vérifiez la limite actuelle sur leur page de tarifs.
- **Données aux États-Unis :** Formspree est une entreprise américaine qui n'est pas certifiée au titre du cadre de protection des données UE–États-Unis (Data Privacy Framework). La politique de confidentialité et la case à cocher le disent clairement. Pour un fichier de sympathisants qui grossit, passez plutôt à un service hébergé en Europe (par exemple Brevo, une entreprise française, qui sert aussi à envoyer les lettres d'information). Il faudra alors changer l'adresse du formulaire et le paragraphe « Transfert hors de l'Union européenne » de `confidentialite.html`.
- **Ne jamais mettre en copie visible** les adresses des inscrits quand vous leur écrivez : utilisez « Cci », ou mieux, un outil de lettre d'information.

## Avant la mise en ligne : les « À COMPLÉTER »

Ils apparaissent surlignés en jaune dans `mentions-legales.html` (siège, RNA, téléphone, e-mail) et `confidentialite.html` (e-mail de contact, service de messagerie). Vérifiez aussi dans `confidentialite.html` la durée de conservation (proposée : 3 ans après le dernier échange) et l'usage du code postal : ce sont des propositions, à adapter.

## Mettre le site en ligne sur GitHub Pages (gratuit)

Le dossier est **déjà un dépôt Git** (le dossier caché `.git`), avec une première version enregistrée.

### Une seule fois : préparer l'ordinateur

1. Installez **Git pour Windows** : git-scm.com → « Download for Windows ». Gardez les options proposées par défaut.
2. Dans l'Explorateur Windows, ouvrez le dossier `cap-commun`, faites un clic droit dans un espace vide, puis « Ouvrir dans le terminal » (ou « Open Git Bash here »).
3. Présentez-vous à Git (remplacez par vos informations) :
   ```
   git config --global user.name "Marcel Le Floc'h"
   git config --global user.email "votre-adresse@exemple.fr"
   ```

### Une seule fois : créer le dépôt sur GitHub et publier

1. Sur github.com (connecté avec le compte `leflochmarcel71-byte`), cliquez sur « + » puis « New repository ».
   - Repository name : `cap-commun`
   - Public (obligatoire pour GitHub Pages gratuit)
   - Ne cochez **rien** d'autre (pas de README, pas de .gitignore), puis « Create repository ».
2. Dans le terminal, reliez le dossier à ce dépôt :
   ```
   git remote add origin https://github.com/leflochmarcel71-byte/cap-commun.git
   ```
3. Envoyez le site :
   ```
   git push -u origin main
   ```
   La première fois, une fenêtre s'ouvre pour vous connecter à GitHub : acceptez.
4. Sur la page du dépôt : « Settings » → « Pages » → « Source : Deploy from a branch » → Branch : `main`, dossier `/ (root)` → « Save ».
5. Après une ou deux minutes, le site est en ligne : **https://leflochmarcel71-byte.github.io/cap-commun/**

### À chaque modification

```
git add .
git commit -m "Décrire ici ce qui a changé"
git push
```
- `git add .` prépare tous les fichiers modifiés.
- `git commit` enregistre une version avec un message.
- `git push` l'envoie sur GitHub, qui met le site à jour en une ou deux minutes.

`git status` indique à tout moment ce qui a changé depuis la dernière version.

## Nom de domaine (plus tard, facultatif)

Une adresse comme `capcommun.fr` (environ 10 € par an chez un registraire) fait plus officiel. GitHub Pages l'accepte : « Settings » → « Pages » → « Custom domain ». Il faudra alors remplacer `https://leflochmarcel71-byte.github.io/cap-commun/` par la nouvelle adresse dans toutes les pages (lignes `canonical`, `og:url` et `og:image` : `Ctrl + Maj + H` dans VS Code).

## Changer les couleurs

Tout est en haut de `css/style.css`, dans le bloc `:root`. Gardez un contraste suffisant entre texte et fond (vérifiable sur webaim.org/resources/contrastchecker).

## Animations

La boussole 3D de l'accueil et les cartes animées sont faites en CSS (partie 4 et 5 de `style.css`) et en JavaScript (partie 2 de `main.js`). Elles se coupent automatiquement pour les visiteurs qui ont activé « réduire les animations » sur leur appareil.
